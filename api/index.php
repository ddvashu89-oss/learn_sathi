<?php
declare(strict_types=1);

require_once __DIR__ . '/http.php';

load_environment_file();
configure_session();
session_start();

try {
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    $path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
    $body = request_json();

    if ($method === 'GET' && $path === '/api/csrf') {
        if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
        respond(['csrfToken' => $_SESSION['csrf']]);
    }

    if ($method === 'POST' && in_array($path, ['/api/auth/register', '/api/auth/login'], true)) {
        require_csrf();
        if ($path === '/api/auth/register') {
            $name = clean_text($body['name'] ?? '', 120);
            $email = filter_var(strtolower(trim((string)($body['email'] ?? ''))), FILTER_VALIDATE_EMAIL);
            $password = (string)($body['password'] ?? '');
            $role = (string)($body['role'] ?? '');
            if ($name === '' || !$email || strlen($password) < 12 || !in_array($role, ['caregiver', 'teacher'], true)) {
                respond(['error' => 'Check your name, email, role, and password. Passwords need at least 12 characters.'], 422);
            }
            $statement = db()->prepare('INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)');
            try { $statement->execute([$name, $email, password_hash($password, PASSWORD_DEFAULT), $role]); }
            catch (PDOException $error) {
                if ($error->getCode() === '23000') respond(['error' => 'An account with that email already exists.'], 409);
                throw $error;
            }
            login_user((int)db()->lastInsertId());
            respond(['user' => current_user()], 201);
        }
        $email = strtolower(trim((string)($body['email'] ?? '')));
        $password = (string)($body['password'] ?? '');
        $rateKey = login_rate_key($email);
        $rate = db()->prepare('SELECT failures,updated_at FROM login_rate_limits WHERE key_hash=?');
        $rate->execute([$rateKey]); $limit = $rate->fetch();
        if ($limit && (int)$limit['failures'] >= 10 && strtotime($limit['updated_at']) > time() - 900) respond(['error' => 'Please wait 15 minutes before trying again.'], 429);
        $statement = db()->prepare("SELECT id,password_hash,status FROM users WHERE email=? LIMIT 1");
        $statement->execute([$email]);
        $user = $statement->fetch();
        if (!$user || $user['status'] !== 'active' || !password_verify($password, $user['password_hash'])) {
            db()->prepare("INSERT INTO login_rate_limits(key_hash,failures,updated_at) VALUES(?,1,CURRENT_TIMESTAMP) ON DUPLICATE KEY UPDATE failures=IF(updated_at < CURRENT_TIMESTAMP - INTERVAL 15 MINUTE,1,failures+1),updated_at=CURRENT_TIMESTAMP")->execute([$rateKey]);
            respond(['error' => 'The email or password was not recognised.'], 401);
        }
        db()->prepare('DELETE FROM login_rate_limits WHERE key_hash=?')->execute([$rateKey]);
        login_user((int)$user['id']);
        respond(['user' => current_user()]);
    }

    if ($method === 'GET' && $path === '/api/auth/me') {
        $user = current_user();
        if (!$user) respond(['error' => 'Sign in to continue.'], 401);
        respond(['user' => $user]);
    }

    if ($method === 'POST' && $path === '/api/auth/logout') {
        require_csrf(); require_auth();
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', ['expires' => time() - 42000, 'path' => $params['path'], 'domain' => $params['domain'], 'secure' => $params['secure'], 'httponly' => true, 'samesite' => 'Lax']);
        }
        session_destroy();
        respond(['ok' => true]);
    }

    if ($method === 'GET' && $path === '/api/children') {
        $user = require_auth();
        $sql = $user['role'] === 'admin'
            ? 'SELECT c.id,c.preferred_name,c.age_band,c.preferred_language,c.instruction_format,c.created_at FROM children c WHERE c.status="active" ORDER BY c.created_at DESC'
            : ($user['role'] === 'teacher'
                ? 'SELECT c.id,c.preferred_name,c.age_band,c.preferred_language,c.instruction_format,c.created_at FROM children c JOIN child_teachers ct ON ct.child_id=c.id WHERE ct.teacher_user_id=? AND c.status="active" ORDER BY c.created_at DESC'
                : 'SELECT c.id,c.preferred_name,c.age_band,c.preferred_language,c.instruction_format,c.created_at FROM children c JOIN child_guardians cg ON cg.child_id=c.id WHERE cg.guardian_user_id=? AND c.status="active" ORDER BY c.created_at DESC');
        $query = db()->prepare($sql);
        $user['role'] === 'admin' ? $query->execute() : $query->execute([$user['id']]);
        respond(['children' => $query->fetchAll()]);
    }

    if ($method === 'POST' && $path === '/api/children') {
        require_csrf(); $user = require_role(['caregiver']);
        $name = clean_text($body['preferredName'] ?? '', 80);
        $ageBand = $body['ageBand'] ?? null;
        $language = clean_text($body['preferredLanguage'] ?? 'en', 12);
        $format = $body['instructionFormat'] ?? 'both';
        if ($name === '' || ($ageBand !== null && !in_array($ageBand, ['5-8','9-12','13-15','16-18'], true)) || !in_array($format, ['text','audio','both'], true) || empty($body['guardianConsent'])) {
            respond(['error' => 'A preferred name, valid preferences, and guardian consent are required.'], 422);
        }
        $pdo = db(); $pdo->beginTransaction();
        try {
            $insert = $pdo->prepare('INSERT INTO children(preferred_name,age_band,preferred_language,instruction_format,learning_preferences,interests,support_requirements) VALUES(?,?,?,?,?,?,?)');
            $insert->execute([$name, $ageBand, $language, $format, json_encode($body['learningPreferences'] ?? []), json_encode($body['interests'] ?? []), json_encode($body['supportRequirements'] ?? [])]);
            $childId = (int)$pdo->lastInsertId();
            $link = $pdo->prepare('INSERT INTO child_guardians(child_id,guardian_user_id) VALUES(?,?)');
            $link->execute([$childId, $user['id']]);
            $consent = $pdo->prepare('INSERT INTO consents(child_id,guardian_user_id,purpose,policy_version) VALUES(?,?,?,?)');
            $consent->execute([$childId, $user['id'], 'learning_profile_and_progress', 'v1']);
            $pdo->commit();
        } catch (Throwable $error) { $pdo->rollBack(); throw $error; }
        respond(['child' => ['id' => $childId, 'preferredName' => $name]], 201);
    }

    if ($method === 'GET' && $path === '/api/activities') {
        require_auth();
        $query = db()->query("SELECT a.id,a.title,a.description,a.activity_type,a.difficulty,a.language,a.instructions,a.estimated_minutes,s.title AS subject FROM activities a JOIN skills k ON k.id=a.skill_id JOIN subjects s ON s.id=k.subject_id WHERE a.status='published' AND s.is_published=1 ORDER BY s.sort_order,a.id");
        respond(['activities' => $query->fetchAll()]);
    }

    if ($method === 'POST' && $path === '/api/assignments') {
        require_csrf(); $user = require_role(['caregiver','teacher']);
        $childId = filter_var($body['childId'] ?? null, FILTER_VALIDATE_INT);
        $activityId = filter_var($body['activityId'] ?? null, FILTER_VALIDATE_INT);
        if (!$childId || !$activityId || !can_access_child($user, (int)$childId)) respond(['error' => 'The child or activity could not be assigned.'], 404);
        $activity = db()->prepare("SELECT id FROM activities WHERE id=? AND status='published'");
        $activity->execute([$activityId]);
        if (!$activity->fetch()) respond(['error' => 'Activity not found.'], 404);
        $insert = db()->prepare('INSERT INTO assignments(child_id,activity_id,assigned_by) VALUES(?,?,?)');
        $insert->execute([$childId, $activityId, $user['id']]);
        respond(['assignmentId' => (int)db()->lastInsertId()], 201);
    }

    if (preg_match('#^/api/children/(\d+)/teachers$#', $path, $match) && $method === 'POST') {
        require_csrf(); $user = require_role(['caregiver']); $childId = (int)$match[1];
        if (!can_access_child($user, $childId)) respond(['error' => 'Child not found.'], 404);
        $email = filter_var(strtolower(trim((string)($body['email'] ?? ''))), FILTER_VALIDATE_EMAIL);
        if (!$email) respond(['error' => 'Enter a valid teacher email.'], 422);
        $token = bin2hex(random_bytes(32));
        $hash = hash('sha256', $token);
        db()->prepare('INSERT INTO teacher_invitations(child_id,invited_email,invited_by,token_hash,expires_at) VALUES(?,?,?,?,CURRENT_TIMESTAMP + INTERVAL 7 DAY)')->execute([$childId,$email,$user['id'],$hash]);
        respond(['invitationToken' => $token, 'expiresInDays' => 7], 201);
    }

    if ($method === 'POST' && $path === '/api/invitations/accept') {
        require_csrf(); $teacher = require_role(['teacher']);
        $token = (string)($body['invitationToken'] ?? '');
        if (!preg_match('/^[a-f0-9]{64}$/', $token)) respond(['error' => 'Invitation not found or expired.'], 404);
        $pdo = db(); $pdo->beginTransaction();
        $query = $pdo->prepare('SELECT id,child_id FROM teacher_invitations WHERE token_hash=? AND invited_email=? AND accepted_at IS NULL AND expires_at>CURRENT_TIMESTAMP FOR UPDATE');
        $query->execute([hash('sha256', $token),$teacher['email']]); $invite = $query->fetch();
        if (!$invite) { $pdo->rollBack(); respond(['error' => 'Invitation not found or expired.'], 404); }
        $pdo->prepare('UPDATE users SET email_verified_at=CURRENT_TIMESTAMP WHERE id=?')->execute([$teacher['id']]);
        $pdo->prepare('INSERT IGNORE INTO child_teachers(child_id,teacher_user_id,assigned_by) SELECT child_id,?,invited_by FROM teacher_invitations WHERE id=?')->execute([$teacher['id'],$invite['id']]);
        $pdo->prepare('UPDATE teacher_invitations SET accepted_at=CURRENT_TIMESTAMP WHERE id=?')->execute([$invite['id']]);
        $pdo->commit();
        respond(['ok' => true, 'childId' => (int)$invite['child_id']]);
    }

    if (preg_match('#^/api/children/(\d+)/goals$#', $path, $match) && $method === 'POST') {
        require_csrf(); $user = require_role(['caregiver','teacher']); $childId = (int)$match[1];
        if (!can_access_child($user, $childId)) respond(['error' => 'Child not found.'], 404);
        $skillId = filter_var($body['skillId'] ?? null, FILTER_VALIDATE_INT);
        $goal = clean_text($body['goal'] ?? '', 500); $target = clean_text($body['targetOutcome'] ?? '', 500); $criteria = clean_text($body['successCriteria'] ?? '', 500);
        if (!$skillId || $goal === '' || $target === '' || $criteria === '') respond(['error' => 'Add a skill, goal, target outcome, and success criteria.'], 422);
        $insert = db()->prepare('INSERT INTO learning_goals(child_id,skill_id,created_by,goal_text,target_outcome,success_criteria,baseline_level,review_date) VALUES(?,?,?,?,?,?,?,?)');
        $baseline = isset($body['baselineLevel']) ? max(1, min(3, (int)$body['baselineLevel'])) : null;
        $review = !empty($body['reviewDate']) && preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)$body['reviewDate']) ? $body['reviewDate'] : null;
        $insert->execute([$childId,$skillId,$user['id'],$goal,$target,$criteria,$baseline,$review]);
        respond(['goalId' => (int)db()->lastInsertId()], 201);
    }

    if (preg_match('#^/api/children/(\d+)/reviews$#', $path, $match) && $method === 'POST') {
        require_csrf(); $user = require_role(['teacher']); $childId = (int)$match[1];
        if (!can_access_child($user, $childId)) respond(['error' => 'Child not found.'], 404);
        $observation = clean_text($body['observation'] ?? '', 2000);
        $status = $body['status'] ?? 'practising';
        if ($observation === '' || !in_array($status, ['practising','developing','ready_to_review','achieved'], true)) respond(['error' => 'Add an observation and a valid review status.'], 422);
        $goalId = !empty($body['goalId']) ? filter_var($body['goalId'], FILTER_VALIDATE_INT) : null;
        db()->prepare('INSERT INTO progress_reviews(child_id,goal_id,reviewed_by,observation,status) VALUES(?,?,?,?,?)')->execute([$childId,$goalId,$user['id'],$observation,$status]);
        respond(['ok' => true], 201);
    }

    if (preg_match('#^/api/children/(\d+)/consent$#', $path, $match) && $method === 'DELETE') {
        require_csrf(); $user = require_role(['caregiver']); $childId = (int)$match[1];
        if (!can_access_child($user, $childId)) respond(['error' => 'Child not found.'], 404);
        db()->prepare('UPDATE consents SET revoked_at=CURRENT_TIMESTAMP WHERE child_id=? AND guardian_user_id=? AND revoked_at IS NULL')->execute([$childId,$user['id']]);
        db()->prepare("UPDATE children SET status='archived' WHERE id=?")->execute([$childId]);
        respond(['ok' => true]);
    }

    if (preg_match('#^/api/children/(\d+)$#', $path, $match) && $method === 'DELETE') {
        require_csrf(); $user = require_role(['caregiver']); $childId = (int)$match[1];
        $owner = db()->prepare('SELECT 1 FROM child_guardians WHERE child_id=? AND guardian_user_id=? LIMIT 1');
        $owner->execute([$childId,$user['id']]);
        if (!$owner->fetchColumn()) respond(['error' => 'Child not found.'], 404);
        db()->prepare('DELETE FROM children WHERE id=?')->execute([$childId]);
        respond(['ok' => true]);
    }

    if (preg_match('#^/api/assignments/(\d+)/attempts$#', $path, $match) && $method === 'POST') {
        require_csrf(); $user = require_auth(); $assignmentId = (int)$match[1];
        $query = db()->prepare("SELECT id,child_id FROM assignments WHERE id=? AND status IN ('assigned','in_progress')");
        $query->execute([$assignmentId]); $assignment = $query->fetch();
        if (!$assignment || !can_access_child($user, (int)$assignment['child_id'])) respond(['error' => 'Assignment not found.'], 404);
        $pdo = db(); $pdo->beginTransaction();
        $pdo->prepare("UPDATE assignments SET status='in_progress' WHERE id=?")->execute([$assignmentId]);
        $pdo->prepare('INSERT INTO activity_attempts(assignment_id,child_id) VALUES(?,?)')->execute([$assignmentId,$assignment['child_id']]);
        $attemptId = (int)$pdo->lastInsertId(); $pdo->commit();
        respond(['attemptId' => $attemptId, 'status' => 'in_progress'], 201);
    }

    if (preg_match('#^/api/attempts/(\d+)$#', $path, $match) && $method === 'PATCH') {
        require_csrf(); $user = require_auth(); $attemptId = (int)$match[1];
        $query = db()->prepare("SELECT id,assignment_id,child_id FROM activity_attempts WHERE id=? AND completion_status='in_progress'");
        $query->execute([$attemptId]); $attempt = $query->fetch();
        if (!$attempt || !can_access_child($user, (int)$attempt['child_id'])) respond(['error' => 'Attempt not found.'], 404);
        $status = $body['status'] ?? '';
        if (!in_array($status, ['completed','paused','exited'], true)) respond(['error' => 'Unsupported attempt status.'], 422);
        $assistance = $body['assistanceLevel'] ?? 'not_recorded';
        if (!in_array($assistance, ['independent','verbal_prompt','visual_prompt','physical_support','not_recorded'], true)) respond(['error' => 'Unsupported assistance level.'], 422);
        $hints = max(0, min(100, (int)($body['hintsUsed'] ?? 0)));
        $breaks = max(0, min(100, (int)($body['breaksRequested'] ?? 0)));
        $pdo = db(); $pdo->beginTransaction();
        $pdo->prepare("UPDATE activity_attempts SET completion_status=?,completed_at=CASE WHEN ?='completed' THEN CURRENT_TIMESTAMP ELSE completed_at END,assistance_level=?,hints_used=?,child_requested_breaks=? WHERE id=?")
            ->execute([$status,$status,$assistance,$hints,$breaks,$attemptId]);
        if ($status === 'completed') $pdo->prepare("UPDATE assignments SET status='completed' WHERE id=?")->execute([$attempt['assignment_id']]);
        $pdo->commit();
        respond(['attemptId' => $attemptId, 'status' => $status]);
    }

    if (preg_match('#^/api/attempts/(\d+)/events$#', $path, $match) && $method === 'POST') {
        require_csrf(); $user = require_auth(); $attemptId = (int)$match[1];
        $eventType = $body['eventType'] ?? '';
        $allowed = ['answer_selected','hint_used','audio_replayed','help_requested','break_requested','resumed'];
        if (!in_array($eventType, $allowed, true)) respond(['error' => 'Unsupported activity event.'], 422);
        $query = db()->prepare('SELECT child_id,completion_status FROM activity_attempts WHERE id=?');
        $query->execute([$attemptId]); $attempt = $query->fetch();
        if (!$attempt || $attempt['completion_status'] !== 'in_progress' || !can_access_child($user, (int)$attempt['child_id'])) respond(['error' => 'Attempt not found.'], 404);
        $item = isset($body['itemIndex']) ? max(0, min(1000, (int)$body['itemIndex'])) : null;
        db()->prepare('INSERT INTO attempt_events(attempt_id,event_type,item_index) VALUES(?,?,?)')->execute([$attemptId,$eventType,$item]);
        respond(['ok' => true], 201);
    }

    if (preg_match('#^/api/children/(\d+)/progress$#', $path, $match) && $method === 'GET') {
        $user = require_auth(); $childId = (int)$match[1];
        if (!can_access_child($user, $childId)) respond(['error' => 'Child not found.'], 404);
        $summary = db()->prepare("SELECT COUNT(*) AS attempts, SUM(completion_status='completed') AS completed, COUNT(DISTINCT a.skill_id) AS skills FROM activity_attempts t JOIN assignments x ON x.id=t.assignment_id JOIN activities a ON a.id=x.activity_id WHERE t.child_id=?");
        $summary->execute([$childId]);
        $reviews = db()->prepare('SELECT observation,status,reviewed_at FROM progress_reviews WHERE child_id=? ORDER BY reviewed_at DESC LIMIT 20');
        $reviews->execute([$childId]);
        respond(['summary' => $summary->fetch(), 'reviews' => $reviews->fetchAll()]);
    }

    respond(['error' => 'Endpoint not found.'], 404);
} catch (Throwable $error) {
    error_log('LearnSaathi API error: ' . get_class($error));
    respond(['error' => 'The request could not be completed. Please try again.'], 500);
}
