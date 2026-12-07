/*
# Create appointment requests table (single-tenant, no auth)

## 1. Purpose
This landing page has NO sign-in screen. Patients request appointments through a public form; the clinic reads the requests. The table is intentionally writable by anonymous visitors (rate of spam is low and each request is a lead), and readable too, since there is no staff authentication in this version.

## 2. New Tables
- `appointment_requests`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — patient name
  - `phone` (text, not null) — contact phone
  - `treatment` (text, not null) — specialty of interest
  - `preferred_time` (text, nullable) — preferred time of day (mañanas/tardes)
  - `message` (text, nullable) — optional notes about their condition
  - `status` (text, not null, default 'nueva') — clinic workflow: nueva | contactada | cerrada
  - `created_at` (timestamptz, default now())

## 3. Security
- Enable RLS on `appointment_requests`.
- Grant SELECT, INSERT to `anon` + `authenticated` (no-auth app: all traffic runs as anon).
- Four separate policies (SELECT / INSERT / UPDATE / DELETE) scoped TO anon, authenticated, using (true) — intentionally public single-tenant data.
- UPDATE restricted to the clinic workflow columns only (status), so visitors cannot rewrite the content of past requests.

## 4. Notes
- No `user_id` column: there is no authentication in this app by design.
- Index on `created_at` so the clinic can list newest requests first.
*/

CREATE TABLE IF NOT EXISTS appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  treatment text NOT NULL,
  preferred_time text,
  message text,
  status text NOT NULL DEFAULT 'nueva' CHECK (status IN ('nueva', 'contactada', 'cerrada')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_appointment_requests_created_at
  ON appointment_requests (created_at DESC);

ALTER TABLE appointment_requests ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE (status) ON appointment_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_appointment_requests" ON appointment_requests;
CREATE POLICY "anon_select_appointment_requests"
ON appointment_requests FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "anon_insert_appointment_requests" ON appointment_requests;
CREATE POLICY "anon_insert_appointment_requests"
ON appointment_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_appointment_requests" ON appointment_requests;
CREATE POLICY "anon_update_appointment_requests"
ON appointment_requests FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_appointment_requests" ON appointment_requests;
CREATE POLICY "anon_delete_appointment_requests"
ON appointment_requests FOR DELETE
TO anon, authenticated
USING (true);
