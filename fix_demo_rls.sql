-- Fix RLS Policies for Demo Data Tables
-- Run this script in your Supabase SQL Editor to enable access to simulated data.

-- 1. Contracts Table
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own contracts" ON contracts;
CREATE POLICY "Users can view their own contracts" ON contracts
    FOR SELECT USING (auth.uid() = athlete_id);

DROP POLICY IF EXISTS "Users can insert their own contracts" ON contracts;
CREATE POLICY "Users can insert their own contracts" ON contracts
    FOR INSERT WITH CHECK (auth.uid() = athlete_id);

DROP POLICY IF EXISTS "Users can update their own contracts" ON contracts;
CREATE POLICY "Users can update their own contracts" ON contracts
    FOR UPDATE USING (auth.uid() = athlete_id);

DROP POLICY IF EXISTS "Users can delete their own contracts" ON contracts;
CREATE POLICY "Users can delete their own contracts" ON contracts
    FOR DELETE USING (auth.uid() = athlete_id);


-- 2. Earnings Table
ALTER TABLE earnings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own earnings" ON earnings;
CREATE POLICY "Users can view own earnings" ON earnings
    FOR SELECT USING (auth.uid() = athlete_id);

DROP POLICY IF EXISTS "Users can insert own earnings" ON earnings;
CREATE POLICY "Users can insert own earnings" ON earnings
    FOR INSERT WITH CHECK (auth.uid() = athlete_id);

DROP POLICY IF EXISTS "Users can update own earnings" ON earnings;
CREATE POLICY "Users can update own earnings" ON earnings
    FOR UPDATE USING (auth.uid() = athlete_id);

DROP POLICY IF EXISTS "Users can delete own earnings" ON earnings;
CREATE POLICY "Users can delete own earnings" ON earnings
    FOR DELETE USING (auth.uid() = athlete_id);


-- 3. Schedule Events Table
ALTER TABLE schedule_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own events" ON schedule_events;
CREATE POLICY "Users can view own events" ON schedule_events
    FOR SELECT USING (auth.uid() = athlete_id);

DROP POLICY IF EXISTS "Users can insert own events" ON schedule_events;
CREATE POLICY "Users can insert own events" ON schedule_events
    FOR INSERT WITH CHECK (auth.uid() = athlete_id);

DROP POLICY IF EXISTS "Users can update own events" ON schedule_events;
CREATE POLICY "Users can update own events" ON schedule_events
    FOR UPDATE USING (auth.uid() = athlete_id);

DROP POLICY IF EXISTS "Users can delete own events" ON schedule_events;
CREATE POLICY "Users can delete own events" ON schedule_events
    FOR DELETE USING (auth.uid() = athlete_id);
