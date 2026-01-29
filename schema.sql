-- Enable UUID extension if not enabled
create extension if not exists "uuid-ossp";

-- 1. Earnings Table
create table if not exists earnings (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  amount numeric not null,
  category text not null check (category in ('salary', 'sponsorship', 'content', 'prize', 'other')),
  date date not null default CURRENT_DATE,
  description text,
  created_at timestamptz default now()
);

-- RLS for Earnings
alter table earnings enable row level security;

drop policy if exists "Users can view own earnings" on earnings;
create policy "Users can view own earnings"
  on earnings for select
  using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own earnings" on earnings;
create policy "Users can insert own earnings"
  on earnings for insert
  with check (auth.uid() = athlete_id);

drop policy if exists "Users can update own earnings" on earnings;
create policy "Users can update own earnings"
  on earnings for update
  using (auth.uid() = athlete_id);

drop policy if exists "Users can delete own earnings" on earnings;
create policy "Users can delete own earnings"
  on earnings for delete
  using (auth.uid() = athlete_id);


-- 2. Schedule Events Table
create table if not exists schedule_events (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  title text not null,
  type text not null check (type in ('match', 'training', 'appearance', 'other')),
  start_time timestamptz not null,
  end_time timestamptz,
  location text,
  notes text,
  is_public boolean default false, -- For public profile visibility later
  created_at timestamptz default now()
);

-- RLS for Events
alter table schedule_events enable row level security;

drop policy if exists "Users can view own events" on schedule_events;
create policy "Users can view own events"
  on schedule_events for select
  using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own events" on schedule_events;
create policy "Users can insert own events"
  on schedule_events for insert
  with check (auth.uid() = athlete_id);

drop policy if exists "Users can update own events" on schedule_events;
create policy "Users can update own events"
  on schedule_events for update
  using (auth.uid() = athlete_id);

drop policy if exists "Users can delete own events" on schedule_events;
create policy "Users can delete own events"
  on schedule_events for delete
  using (auth.uid() = athlete_id);


-- 3. Platform Updates Table
create table if not exists platform_updates (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  content text not null,
  type text not null check (type in ('feature', 'maintenance', 'announcement')),
  created_at timestamptz default now()
);

-- RLS for Platform Updates
alter table platform_updates enable row level security;

drop policy if exists "Everyone can view updates" on platform_updates;
create policy "Everyone can view updates"
  on platform_updates for select
  to authenticated
  using (true);

-- Only admins/service role can insert (handled by role check or backend logic)
-- For now, we assume inserts happen via SQL Editor or Admin Dashboard with service role.


-- 4. Inbox Tables (Conversations, Messages)

-- A. Create Tables
create table if not exists conversations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists conversation_participants (
  conversation_id uuid references conversations(id) on delete cascade not null,
  user_id uuid references auth.users(id) not null,
  created_at timestamptz default now(),
  primary key (conversation_id, user_id)
);

create table if not exists messages (
  id uuid default gen_random_uuid() primary key,
  conversation_id uuid references conversations(id) on delete cascade not null,
  sender_id uuid references auth.users(id) not null,
  content text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- B. Enable RLS
alter table conversations enable row level security;
alter table conversation_participants enable row level security;
alter table messages enable row level security;

-- C. Helper Function to Avoid Infinite Recursion
-- This function runs with "security definer" privileges (bypass RLS) 
-- to safely check if the current user is a participant.
create or replace function is_conversation_member(_conversation_id uuid)
returns boolean as $$
begin
  return exists (
    select 1 from conversation_participants
    where conversation_id = _conversation_id
    and user_id = auth.uid()
  );
end;
$$ language plpgsql security definer;

-- D. Define Policies

-- Conversations Policies
drop policy if exists "Users can view own conversations" on conversations;
create policy "Users can view own conversations"
  on conversations for select
  using (
    is_conversation_member(id)
  );

drop policy if exists "Users can insert conversations" on conversations;
create policy "Users can insert conversations"
  on conversations for insert
  to authenticated
  with check (true);

-- Participants Policies
drop policy if exists "Users can view participants of their conversations" on conversation_participants;
create policy "Users can view participants of their conversations"
  on conversation_participants for select
  using (
    is_conversation_member(conversation_id)
  );

drop policy if exists "Users can insert participants" on conversation_participants;
create policy "Users can insert participants"
  on conversation_participants for insert
  to authenticated
  with check (true);

-- Messages Policies
drop policy if exists "Users can view messages in their conversations" on messages;
create policy "Users can view messages in their conversations"
  on messages for select
  using (
    is_conversation_member(conversation_id)
  );

drop policy if exists "Users can insert messages" on messages;
create policy "Users can insert messages"
  on messages for insert
  to authenticated
  with check (
    auth.uid() = sender_id
    and
    is_conversation_member(conversation_id)
  );


-- 5. Athlete Metrics Table
create table if not exists athlete_metrics (
  athlete_id uuid references auth.users(id) primary key,
  total_score numeric,
  match_improvement numeric,
  ranking_score numeric,
  marketing_value numeric,
  updated_at timestamptz default now()
);

alter table athlete_metrics enable row level security;

drop policy if exists "Users can view own metrics" on athlete_metrics;
create policy "Users can view own metrics"
  on athlete_metrics for select
  using (auth.uid() = athlete_id);

drop policy if exists "Users can update own metrics" on athlete_metrics;
create policy "Users can update own metrics"
  on athlete_metrics for update
  using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own metrics" on athlete_metrics;
create policy "Users can insert own metrics"
  on athlete_metrics for insert
  with check (auth.uid() = athlete_id);


-- 6. Career Milestones Table
create table if not exists career_milestones (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  type text not null,
  level text not null,
  
  -- Timeline
  year integer not null,
  month text not null,
  date date,

  -- Content
  title text not null,
  event text,
  description text,
  location text,

  -- Metrics
  rank integer,
  points integer,
  stats jsonb default '{}'::jsonb,

  -- Media & Meta
  url text,
  organization text,
  is_top_ten boolean default false,
  verified boolean default false,

  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table career_milestones enable row level security;

drop policy if exists "Users can view own milestones" on career_milestones;
create policy "Users can view own milestones"
  on career_milestones for select
  using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own milestones" on career_milestones;
create policy "Users can insert own milestones"
  on career_milestones for insert
  with check (auth.uid() = athlete_id);

drop policy if exists "Users can update own milestones" on career_milestones;
create policy "Users can update own milestones"
  on career_milestones for update
  using (auth.uid() = athlete_id);

drop policy if exists "Users can delete own milestones" on career_milestones;
create policy "Users can delete own milestones"
  on career_milestones for delete
  using (auth.uid() = athlete_id);

-- 7. Expenses Table (Financial Command Center)
create table if not exists expenses (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  name text not null,
  amount numeric not null,
  currency text default 'USD',
  frequency text check (frequency in ('monthly', 'yearly', 'one_time')),
  category text not null check (category in ('software', 'training', 'consulting', 'travel', 'equipment', 'marketing', 'other')),
  date date, -- For one-time
  next_billing_date date, -- For recurring
  created_at timestamptz default now()
);

alter table expenses enable row level security;

drop policy if exists "Users can view own expenses" on expenses;
create policy "Users can view own expenses"
  on expenses for select
  using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own expenses" on expenses;
create policy "Users can insert own expenses"
  on expenses for insert
  with check (auth.uid() = athlete_id);

drop policy if exists "Users can update own expenses" on expenses;
create policy "Users can update own expenses"
  on expenses for update
  using (auth.uid() = athlete_id);

drop policy if exists "Users can delete own expenses" on expenses;
create policy "Users can delete own expenses"
  on expenses for delete
  using (auth.uid() = athlete_id);

-- 8. Financial Settings Table (Tax Residence)
create table if not exists financial_settings (
  athlete_id uuid references auth.users(id) primary key,
  tax_residence text default 'US', -- ISO Country Code
  currency text default 'USD',
  updated_at timestamptz default now()
);

alter table financial_settings enable row level security;

drop policy if exists "Users can view own financial settings" on financial_settings;
create policy "Users can view own financial settings"
  on financial_settings for select
  using (auth.uid() = athlete_id);

drop policy if exists "Users can update own financial settings" on financial_settings;
create policy "Users can update own financial settings"
  on financial_settings for update
  using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own financial settings" on financial_settings;
create policy "Users can insert own financial settings"
  on financial_settings for insert
  with check (auth.uid() = athlete_id);

-- 9. Tax Columns for Transactions via Alter (Safe for existing tables)
-- Note: In a real migration, we would use separate migration files.
-- For this playground environment, we verify if columns exist or add them.

do $$ 
begin 
    if not exists (select 1 from information_schema.columns where table_name = 'earnings' and column_name = 'tax_amount') then
        alter table earnings add column tax_amount numeric default 0;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'expenses' and column_name = 'tax_amount') then
        alter table expenses add column tax_amount numeric default 0;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'expenses' and column_name = 'tax_deductible') then
        alter table expenses add column tax_deductible boolean default false;
    end if;
end $$;

-- 10. Assets Table (Wealth Management)
create table if not exists assets (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  name text not null,
  type text not null check (type in ('real_estate', 'equity', 'crypto', 'cash', 'private_equity', 'vehicle', 'other')),
  value numeric not null, -- Current Market Value
  cost_basis numeric, -- Initial purchase price
  currency text default 'USD',
  apy numeric, -- Annual Percentage Yield (Interest/Growth)
  liquidity text check (liquidity in ('high', 'medium', 'low')), -- Access speed
  updated_at timestamptz default now(),
  created_at timestamptz default now()
);

alter table assets enable row level security;

drop policy if exists "Users can view own assets" on assets;
create policy "Users can view own assets"
  on assets for select
  using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own assets" on assets;
create policy "Users can insert own assets"
  on assets for insert
  with check (auth.uid() = athlete_id);

drop policy if exists "Users can update own assets" on assets;
create policy "Users can update own assets"
  on assets for update
  using (auth.uid() = athlete_id);

drop policy if exists "Users can delete own assets" on assets;
create policy "Users can delete own assets"
  on assets for delete
  using (auth.uid() = athlete_id);

-- 11. Liabilities Table (Debt Management)
create table if not exists liabilities (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  name text not null,
  type text not null check (type in ('mortgage', 'car_loan', 'personal_loan', 'credit_card', 'business_loan', 'other')),
  amount numeric not null, -- Outstanding Balance
  interest_rate numeric, -- APR
  monthly_payment numeric,
  due_date date,
  currency text default 'USD',
  updated_at timestamptz default now(),
  created_at timestamptz default now()
);

alter table liabilities enable row level security;

drop policy if exists "Users can view own liabilities" on liabilities;
create policy "Users can view own liabilities"
  on liabilities for select
  using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own liabilities" on liabilities;
create policy "Users can insert own liabilities"
  on liabilities for insert
  with check (auth.uid() = athlete_id);

drop policy if exists "Users can update own liabilities" on liabilities;
create policy "Users can update own liabilities"
  on liabilities for update
  using (auth.uid() = athlete_id);

drop policy if exists "Users can delete own liabilities" on liabilities;
create policy "Users can delete own liabilities"
  on liabilities for delete
  using (auth.uid() = athlete_id);
