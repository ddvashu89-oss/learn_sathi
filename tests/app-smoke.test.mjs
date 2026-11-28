import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [html, app, css, manifest, router, api, http, schema] = await Promise.all([
  readFile('index.html', 'utf8'),
  readFile('src/app.js', 'utf8'),
  readFile('src/styles.css', 'utf8'),
  readFile('package.json', 'utf8'),
  readFile('php-router.php', 'utf8'),
  readFile('api/index.php', 'utf8'),
  readFile('api/http.php', 'utf8'),
  readFile('database/schema.sql', 'utf8'),
]);

test('serves only the public app files and routes API requests separately', () => {
  assert.match(router, /str_starts_with\(\$path, '\/api\/'\)/);
  assert.match(router, /\$public\s*=\s*\[/);
  assert.match(router, /in_array\(\$path, \$public, true\)/);
  assert.match(router, /Content-Security-Policy/);
});

test('launch page loads the self-contained client and selected brand color', () => {
  assert.match(html, /\.\/src\/app\.js/);
  assert.match(html, /\.\/src\/styles\.css/);
  assert.doesNotMatch(manifest, /"dependencies"\s*:\s*\{\s*"/);
  assert.match(css, /--gold:\s*#d8a35d/i);
});

test('child learning flow includes activities, retries, pauses and support choices', () => {
  for (const phrase of ['Find the same picture', 'Count the apples', 'Choose how you feel']) assert.ok(app.includes(phrase));
  for (const action of ['data-action="pause"', 'data-action="retry"', 'data-help="break"', 'data-help="ask"', 'data-action="next"']) assert.ok(app.includes(action));
  assert.match(app, /learnsaathi-completed/);
  assert.match(app, /speechSynthesis\.speak/);
});

test('responsive motion and keyboard support are present', () => {
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@media\s*\(max-width:\s*760px\)/);
  assert.match(app, /event\.key === 'Escape'/);
  assert.match(app, /event\.key === 'Tab'/);
});

test('API uses server-side roles, CSRF checks, prepared queries, and password hashing', () => {
  assert.match(api, /require_role\(\['caregiver'\]\)/);
  assert.match(api, /require_csrf\(\)/);
  assert.match(api, /password_hash\(/);
  assert.match(http, /PDO::ATTR_EMULATE_PREPARES\s*=>\s*false/);
  assert.match(http, /hash_equals\(/);
  assert.match(http, /revoked_at IS NULL/);
  assert.match(api, /hash\('sha256', \$token\)/);
  assert.match(api, /invited_email=\?/);
  assert.match(schema, /CREATE TABLE teacher_invitations/);
});
