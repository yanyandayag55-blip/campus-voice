# Database Schema

## `users`

| Column | Type | Purpose | Required | Retention |
|---|---|---|---:|---|
| `id` | SERIAL | Primary key | Yes | Until account deletion |
| `name` | TEXT | Display name | Yes | Until account deletion |
| `email` | TEXT UNIQUE | Login identity | Yes | Until account deletion |
| `password_hash` | TEXT | bcrypt hash | Yes | Until account deletion |
| `role` | TEXT | student, teacher, admin or guidance | Yes | Until account deletion |
| `is_active` | BOOLEAN | Account enabled state | Yes | Until account deletion |

## `feedback`

| Column | Type | Purpose | Required | Retention |
|---|---|---|---:|---|
| `id` | SERIAL | Primary key | Yes | Until record deletion |
| `tracking_code` | TEXT UNIQUE | Public lookup code | Yes | Until record deletion |
| `user_id` | INTEGER | Named sender; null for anonymous | No | Until record deletion |
| `type` | TEXT | Feedback or Suggestion | Yes | Until record deletion |
| `category` | TEXT | Feedback category | Yes | Until record deletion |
| `subject` | TEXT | Short subject | Yes | Until record deletion |
| `message` | TEXT | Full message | Yes | Until record deletion |
| `urgency` | TEXT | Low, Medium or High | Yes | Until record deletion |
| `status` | TEXT | Pending, In Review or Resolved | Yes | Until record deletion |
| `assigned_to` | TEXT | admin or guidance | Yes | Until record deletion |
| `response` | TEXT | Staff reply | No | Until record deletion |
| `responded_by` | INTEGER | Staff account | No | Until record deletion |
| `created_at` | TIMESTAMPTZ | Creation time/date | Yes | Until record deletion |
| `resolved_at` | TIMESTAMPTZ | Resolution time | No | Until record deletion |

## `audit_log`

| Column | Type | Purpose | Required | Retention |
|---|---|---|---:|---|
| `id` | SERIAL | Primary key | Yes | Until audit retention period |
| `user_id` | INTEGER | Acting account | No | Until audit retention period |
| `action` | TEXT | Recorded action | Yes | Until audit retention period |
| `feedback_id` | INTEGER | Related feedback | No | Until audit retention period |
| `at` | TIMESTAMPTZ | Action time | Yes | Until audit retention period |

## `session`

Created automatically by `connect-pg-simple`. It stores signed Express session
data and expires rows according to the session cookie lifetime.
