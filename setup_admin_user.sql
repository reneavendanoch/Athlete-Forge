-- 🚨 ACTION REQUIRED 🚨
-- Run this query in your Supabase Dashboard > SQL Editor
-- This creates the Admin User if it doesn't exist.
-- Default password: password123

-- Note: We rely on the `pgcrypto` extension for password hashing.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Insert "Admin" User
INSERT INTO auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    recovery_sent_at,
    last_sign_in_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    email_change,
    email_change_token_new,
    recovery_token
)
SELECT 
    '00000000-0000-0000-0000-000000000000',
    gen_random_uuid(),
    'authenticated',
    'authenticated',
    'admin@athleteforge.com',
    crypt('password123', gen_salt('bf')), -- Hash the password
    now(),
    now(),
    now(),
    '{"provider":"email","providers":["email"]}',
    '{"full_name":"System Admin", "role": "admin"}', -- Metadata role
    now(),
    now(),
    '',
    '',
    '',
    ''
WHERE NOT EXISTS (
    SELECT 1 FROM auth.users WHERE email = 'admin@athleteforge.com'
);

-- 2. Force Profile Role to Admin
-- (In case trigger didn't run or user existed without profile)
DO $$
DECLARE
    v_user_id uuid;
BEGIN
    SELECT id INTO v_user_id FROM auth.users WHERE email = 'admin@athleteforge.com';
    
    IF v_user_id IS NOT NULL THEN
        -- Upsert profile to ensure role is admin
        INSERT INTO public.profiles (id, username, full_name, role)
        VALUES (
            v_user_id, 
            'sysadmin', 
            'System Admin', 
            'admin'
        )
        ON CONFLICT (id) DO UPDATE
        SET role = 'admin';
    END IF;
END $$;
