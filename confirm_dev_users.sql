-- 🚨 ACTION REQUIRED 🚨
-- Run this query in your Supabase Dashboard > SQL Editor
-- This will manually "verify" the email addresses for the dev accounts so you can log in.

UPDATE auth.users
SET email_confirmed_at = now()
WHERE email IN ('demo@athleteforge.com', 'scout@athleteforge.com')
AND email_confirmed_at IS NULL;
