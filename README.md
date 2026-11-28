# LearnSaathi

LearnSaathi is an inclusive learning platform for children with different learning abilities. This first milestone establishes the visual system, learner-facing activity flow, core data model, and a small authenticated API foundation.

The workspace was empty and package downloads were unavailable in this environment, so this first pass uses dependency-free browser JavaScript/CSS and native PHP/PDO instead of the brief’s React/Vite and CodeIgniter stack. The frontend and API are separated so the client can be moved to React and the controllers to CodeIgniter when the project is ready for that migration.

## Run locally

Requirements: PHP 8.1+ with PDO MySQL, Node.js 18+, and MySQL or MariaDB.

1. Create the database with `mysql -u root -p < database/schema.sql`.
2. Create a database user with access only to the `learnsaathi` database.
3. Copy `.env.example` to `.env`, then set `APP_KEY`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.
4. Start the app with `npm run dev` and open `http://127.0.0.1:8000`.
5. Run the available checks with `npm test`.

The learner dashboard can be explored without a database account. API calls require a configured database. The PHP development server is for local work only; deploy PHP behind a production web server with HTTPS and managed secrets.

## What works in this milestone

- Responsive child-facing home, learning library, progress view, and preference view.
- Three sample activity types: picture matching, counting, and emotion/choice making.
- Activity steps, retry, pause, completion, help choices, and replayable spoken instructions.
- Keyboard focus handling for dialogs, visible focus states, large touch controls, and reduced-motion settings.
- Gentle scroll reveal, small illustration motion, and a motion preference that disables decorative movement.
- Visual system: warm paper `#F5F2EA`, forest `#234B3B`, and your selected accent `#D8A35D`; supporting text uses darker neutrals for readability.
- Local demo progress, saved in the browser only.
- PHP API routes for account registration, login/logout/current user, guardian-linked child profiles, educator assignment, learning goals, activity assignments/attempts/events, progress reviews, consent revocation, and child-data deletion.
- MySQL schema and sample learning content in [database/schema.sql](database/schema.sql).

The client dashboard is currently a frontend demonstration. It does not yet sign in, load assigned activities from the API, or persist its learner progress to MySQL. The sample name and activity progress are not an account record.

## API overview

All mutation requests require a session CSRF token obtained from `GET /api/csrf` and sent in the `X-CSRF-Token` header.

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/csrf` | Start a session and return a CSRF token |
| POST | `/api/auth/register` | Create a caregiver or teacher account |
| POST | `/api/auth/login` | Sign in with email and password |
| POST | `/api/auth/logout` | End the current session |
| GET | `/api/auth/me` | Return the current account |
| GET, POST | `/api/children` | List authorized children or create a child profile with guardian consent |
| POST | `/api/children/{id}/teachers` | Create a one-time educator invitation (share the returned token directly with that educator) |
| POST | `/api/invitations/accept` | Verify the educator invitation against the signed-in teacher’s email and assign access |
| POST | `/api/children/{id}/goals` | Add a learning goal |
| POST | `/api/children/{id}/reviews` | Save a teacher-reviewed observation |
| GET | `/api/activities` | List published activities |
| POST | `/api/assignments` | Assign a published activity |
| POST | `/api/assignments/{id}/attempts` | Start an activity attempt |
| POST | `/api/attempts/{id}/events` | Record a bounded activity event |
| PATCH | `/api/attempts/{id}` | Pause, exit, or complete an attempt |
| GET | `/api/children/{id}/progress` | Read a child’s summary and teacher reviews |
| DELETE | `/api/children/{id}/consent` | Revoke guardian consent and archive the profile |
| DELETE | `/api/children/{id}` | Delete a guardian-owned child profile and dependent records |

## Project status

The workspace was empty at the start. The brief’s first milestone is complete: the project shape, visual direction, first learner flow, baseline schema, API outline, and local test path are in place.

Next milestones:

1. Connect the learner UI to authenticated API sessions and child-specific assignments.
2. Build parent/caregiver and teacher dashboards, child-profile editing, goal management, and attempt review.
3. Build the admin activity and media builder with validated activity-content schemas.
4. Add API, database, authorization-isolation, and complete workflow integration tests.
5. Complete privacy, consent, retention, deletion, deployment, and production-hardening reviews; then test with educators and intended learners.

## Security and privacy notes

- Passwords use PHP’s `password_hash`; database access uses prepared PDO statements.
- Sessions are HTTP-only, same-site, strict-mode cookies. Mutation routes check CSRF tokens and login failures are rate limited by a keyed hash.
- Child access is checked on the server for guardian and assigned-educator relationships. Child profiles ask for guardian consent and avoid collecting a date of birth.
- Teacher access is granted only after a one-time invitation is accepted by an account with the invited email. The API returns the invitation token to the caregiver; this milestone does not send email itself.
- Guardian identity and consent are self-attested in this milestone. Production must add verified guardian onboarding and a reviewed consent flow before storing real child records.
- The static development router serves only the app shell and frontend assets. Production hosting needs HTTPS, separate secrets, database backups, and a full security review.
- The API is not yet wired into the learner client. Do not treat the demo dashboard or its local progress counter as a production learning record.
