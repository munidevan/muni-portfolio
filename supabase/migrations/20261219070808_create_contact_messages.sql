/*
# Create contact_messages table for the portfolio contact form

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's name
  - `email` (text, not null) — visitor's reply-to email
  - `message` (text, not null) — the message body
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` only, on the three visitor-supplied
  columns (name, email, message) — visitors cannot read, update, or delete rows.
- INSERT policy validates data shape server-side: name 1-120 chars, valid-ish
  email 5-200 chars, message 1-5000 chars. No SELECT policy exists, so submitted
  messages are invisible to the public; the site owner reads them in the
  Supabase dashboard (service_role / dashboard access bypasses RLS).

3. Notes
- Single-tenant portfolio site: no sign-in exists, so policies target
  `anon, authenticated`. There is intentionally NO select/update/delete policy.
- uuid primary key needs no sequence grant.
- Add index on created_at for owner-side chronological review.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "public_can_submit_contact_message" ON contact_messages;
CREATE POLICY "public_can_submit_contact_message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(trim(name)) BETWEEN 1 AND 120
  AND length(trim(email)) BETWEEN 5 AND 200
  AND position('@' in trim(email)) > 1
  AND length(trim(message)) BETWEEN 1 AND 5000
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
ON contact_messages (created_at DESC);
