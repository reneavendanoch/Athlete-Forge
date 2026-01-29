-- Run this in your Supabase SQL Editor to enable the Verification Queue

ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS verification_status text 
CHECK (verification_status IN ('unverified', 'pending', 'verified', 'rejected')) 
DEFAULT 'unverified';

-- Create an index for faster filtering
CREATE INDEX IF NOT EXISTS idx_profiles_verification_status ON profiles (verification_status);

-- Optional: Set some existing users to 'pending' so you have data to test
UPDATE profiles 
SET verification_status = 'pending' 
WHERE id IN (
  SELECT id FROM profiles 
  WHERE role = 'athlete' AND verification_status = 'unverified' 
  LIMIT 5
);
