CREATE DATABASE IF NOT EXISTS learnsaathi CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE learnsaathi;

CREATE TABLE users (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('caregiver','teacher','admin') NOT NULL,
  email_verified_at TIMESTAMP NULL,
  preferred_language VARCHAR(12) NOT NULL DEFAULT 'en',
  status ENUM('active','disabled') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE login_rate_limits (
  key_hash CHAR(64) PRIMARY KEY,
  failures SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE children (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  preferred_name VARCHAR(80) NOT NULL,
  age_band ENUM('5-8','9-12','13-15','16-18') NULL,
  preferred_language VARCHAR(12) NOT NULL DEFAULT 'en',
  instruction_format ENUM('text','audio','both') NOT NULL DEFAULT 'both',
  learning_preferences JSON NULL,
  interests JSON NULL,
  support_requirements JSON NULL,
  status ENUM('active','archived') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE child_guardians (
  child_id BIGINT UNSIGNED NOT NULL,
  guardian_user_id BIGINT UNSIGNED NOT NULL,
  relationship_label VARCHAR(40) NULL,
  can_manage_profile BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(child_id, guardian_user_id),
  FOREIGN KEY(child_id) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY(guardian_user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE child_teachers (
  child_id BIGINT UNSIGNED NOT NULL,
  teacher_user_id BIGINT UNSIGNED NOT NULL,
  assigned_by BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(child_id, teacher_user_id),
  FOREIGN KEY(child_id) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY(teacher_user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY(assigned_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE teacher_invitations (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  child_id BIGINT UNSIGNED NOT NULL,
  invited_email VARCHAR(190) NOT NULL,
  invited_by BIGINT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at TIMESTAMP NOT NULL,
  accepted_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_teacher_invite_email(invited_email, accepted_at, expires_at),
  FOREIGN KEY(child_id) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY(invited_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE subjects (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  slug VARCHAR(60) NOT NULL UNIQUE,
  title VARCHAR(120) NOT NULL,
  sort_order SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE skills (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  subject_id BIGINT UNSIGNED NOT NULL,
  slug VARCHAR(80) NOT NULL,
  title VARCHAR(120) NOT NULL,
  description VARCHAR(500) NULL,
  UNIQUE(subject_id, slug),
  FOREIGN KEY(subject_id) REFERENCES subjects(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE learning_modules (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  subject_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(160) NOT NULL,
  description VARCHAR(500) NULL,
  sort_order SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  FOREIGN KEY(subject_id) REFERENCES subjects(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE media_assets (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  storage_key VARCHAR(255) NOT NULL UNIQUE,
  mime_type VARCHAR(100) NOT NULL,
  file_size_bytes INT UNSIGNED NOT NULL,
  alt_text VARCHAR(240) NOT NULL,
  access_level ENUM('public_learning_content','restricted') NOT NULL DEFAULT 'public_learning_content',
  created_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE activities (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  module_id BIGINT UNSIGNED NULL,
  skill_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(160) NOT NULL,
  description VARCHAR(500) NOT NULL,
  activity_type ENUM('picture_matching','multiple_choice','counting','sorting','sequencing','audio_recognition','picture_word_matching','choice_making') NOT NULL,
  difficulty TINYINT UNSIGNED NOT NULL CHECK (difficulty BETWEEN 1 AND 3),
  language VARCHAR(12) NOT NULL DEFAULT 'en',
  instructions TEXT NOT NULL,
  audio_instructions_asset_id BIGINT UNSIGNED NULL,
  estimated_minutes TINYINT UNSIGNED NOT NULL DEFAULT 5,
  content_json JSON NOT NULL,
  feedback_json JSON NULL,
  accessibility_json JSON NULL,
  status ENUM('draft','published','archived') NOT NULL DEFAULT 'draft',
  created_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_activity_status_skill(status, skill_id, difficulty),
  FOREIGN KEY(module_id) REFERENCES learning_modules(id) ON DELETE SET NULL,
  FOREIGN KEY(skill_id) REFERENCES skills(id),
  FOREIGN KEY(audio_instructions_asset_id) REFERENCES media_assets(id) ON DELETE SET NULL,
  FOREIGN KEY(created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE learning_goals (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  child_id BIGINT UNSIGNED NOT NULL,
  skill_id BIGINT UNSIGNED NOT NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  goal_text VARCHAR(500) NOT NULL,
  baseline_level TINYINT UNSIGNED NULL,
  target_outcome VARCHAR(500) NOT NULL,
  success_criteria VARCHAR(500) NOT NULL,
  review_date DATE NULL,
  status ENUM('active','review','achieved','paused') NOT NULL DEFAULT 'active',
  teacher_observations TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_goal_child_status(child_id, status),
  FOREIGN KEY(child_id) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY(skill_id) REFERENCES skills(id),
  FOREIGN KEY(created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE assignments (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  child_id BIGINT UNSIGNED NOT NULL,
  activity_id BIGINT UNSIGNED NOT NULL,
  assigned_by BIGINT UNSIGNED NOT NULL,
  goal_id BIGINT UNSIGNED NULL,
  status ENUM('assigned','in_progress','completed','paused','removed') NOT NULL DEFAULT 'assigned',
  due_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_assignment_child_status(child_id, status, created_at),
  FOREIGN KEY(child_id) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY(activity_id) REFERENCES activities(id),
  FOREIGN KEY(assigned_by) REFERENCES users(id),
  FOREIGN KEY(goal_id) REFERENCES learning_goals(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE activity_attempts (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  assignment_id BIGINT UNSIGNED NOT NULL,
  child_id BIGINT UNSIGNED NOT NULL,
  started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL,
  completion_status ENUM('in_progress','completed','paused','exited') NOT NULL DEFAULT 'in_progress',
  hints_used SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  assistance_level ENUM('independent','verbal_prompt','visual_prompt','physical_support','not_recorded') NOT NULL DEFAULT 'not_recorded',
  child_requested_breaks SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  response_summary JSON NULL,
  INDEX idx_attempt_child_date(child_id, started_at),
  FOREIGN KEY(assignment_id) REFERENCES assignments(id) ON DELETE CASCADE,
  FOREIGN KEY(child_id) REFERENCES children(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE attempt_events (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  attempt_id BIGINT UNSIGNED NOT NULL,
  event_type ENUM('answer_selected','hint_used','audio_replayed','help_requested','break_requested','resumed') NOT NULL,
  item_index SMALLINT UNSIGNED NULL,
  event_data JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_attempt_event_time(attempt_id, created_at),
  FOREIGN KEY(attempt_id) REFERENCES activity_attempts(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE progress_reviews (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  child_id BIGINT UNSIGNED NOT NULL,
  goal_id BIGINT UNSIGNED NULL,
  reviewed_by BIGINT UNSIGNED NOT NULL,
  observation TEXT NOT NULL,
  status ENUM('practising','developing','ready_to_review','achieved') NOT NULL DEFAULT 'practising',
  reviewed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_progress_child_date(child_id, reviewed_at),
  FOREIGN KEY(child_id) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY(goal_id) REFERENCES learning_goals(id) ON DELETE SET NULL,
  FOREIGN KEY(reviewed_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE consents (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  child_id BIGINT UNSIGNED NOT NULL,
  guardian_user_id BIGINT UNSIGNED NOT NULL,
  purpose VARCHAR(100) NOT NULL,
  policy_version VARCHAR(40) NOT NULL,
  granted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  revoked_at TIMESTAMP NULL,
  INDEX idx_consent_child_guardian(child_id, guardian_user_id, purpose),
  FOREIGN KEY(child_id) REFERENCES children(id) ON DELETE CASCADE,
  FOREIGN KEY(guardian_user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

INSERT INTO subjects (slug, title, sort_order, is_published) VALUES
('language-communication','Language & communication',1,TRUE),
('numbers-maths','Numbers & maths',2,TRUE),
('daily-living','Daily living',3,TRUE),
('social-emotional','Social & emotional',4,TRUE),
('visual-cognitive','Visual & cognitive',5,TRUE);

INSERT INTO skills (subject_id,slug,title)
SELECT id,'picture-recognition','Picture recognition' FROM subjects WHERE slug='language-communication';
INSERT INTO skills (subject_id,slug,title)
SELECT id,'counting-objects','Counting objects' FROM subjects WHERE slug='numbers-maths';
INSERT INTO skills (subject_id,slug,title)
SELECT id,'choice-making','Choice making' FROM subjects WHERE slug='social-emotional';

INSERT INTO activities (skill_id,title,description,activity_type,difficulty,language,instructions,estimated_minutes,content_json,feedback_json,accessibility_json,status)
SELECT id,'Find the same picture','Choose the picture that matches.','picture_matching',1,'en','Look at the picture. Choose the one that matches.',5,
JSON_OBJECT('items',JSON_ARRAY(JSON_OBJECT('prompt','Sun','choices',JSON_ARRAY('Sun','Tree'),'answerIndex',0))),
JSON_OBJECT('correct','You matched the pictures.','retry','Let’s look once more.'),JSON_OBJECT('largeTargets',TRUE,'audioReplay',TRUE,'noTimer',TRUE),'published'
FROM skills WHERE slug='picture-recognition';

INSERT INTO activities (skill_id,title,description,activity_type,difficulty,language,instructions,estimated_minutes,content_json,feedback_json,accessibility_json,status)
SELECT id,'Count the apples','Count a small group of objects.','counting',1,'en','Count each apple. You can touch each one as you count.',4,
JSON_OBJECT('items',JSON_ARRAY(JSON_OBJECT('objects',3,'choices',JSON_ARRAY(2,3,4),'answerIndex',1))),
JSON_OBJECT('correct','You counted the apples.','retry','Try counting together.'),JSON_OBJECT('largeTargets',TRUE,'audioReplay',TRUE,'noTimer',TRUE),'published'
FROM skills WHERE slug='counting-objects';

INSERT INTO activities (skill_id,title,description,activity_type,difficulty,language,instructions,estimated_minutes,content_json,feedback_json,accessibility_json,status)
SELECT id,'Choose how you feel','Choose a feeling or ask for a break.','choice_making',1,'en','Choose the feeling that fits you. There is no wrong answer.',3,
JSON_OBJECT('choices',JSON_ARRAY('Happy','Okay','I need a break'),'noCorrectAnswer',TRUE),
JSON_OBJECT('selected','Thank you for sharing how you feel.'),JSON_OBJECT('largeTargets',TRUE,'audioReplay',TRUE,'noTimer',TRUE,'noNegativeFeedback',TRUE),'published'
FROM skills WHERE slug='choice-making';
