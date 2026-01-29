-- 1. Expenses Table
create table if not exists expenses (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  name text not null,
  amount numeric not null,
  currency text default 'USD',
  frequency text check (frequency in ('monthly', 'yearly', 'one_time')),
  category text not null check (category in ('software', 'training', 'consulting', 'travel', 'equipment', 'marketing', 'other')),
  date date,
  next_billing_date date,
  created_at timestamptz default now()
);

alter table expenses enable row level security;
drop policy if exists "Users can view own expenses" on expenses;
create policy "Users can view own expenses" on expenses for select using (auth.uid() = athlete_id);
drop policy if exists "Users can insert own expenses" on expenses;
create policy "Users can insert own expenses" on expenses for insert with check (auth.uid() = athlete_id);
drop policy if exists "Users can update own expenses" on expenses;
create policy "Users can update own expenses" on expenses for update using (auth.uid() = athlete_id);
drop policy if exists "Users can delete own expenses" on expenses;
create policy "Users can delete own expenses" on expenses for delete using (auth.uid() = athlete_id);

-- 2. Financial Settings (Fixes the Region Switcher/Tax Residence Logic)
create table if not exists financial_settings (
  athlete_id uuid references auth.users(id) primary key,
  tax_residence text default 'US', -- ISO Country Code
  currency text default 'USD',
  updated_at timestamptz default now()
);

alter table financial_settings enable row level security;
drop policy if exists "Users can view own financial settings" on financial_settings;
create policy "Users can view own financial settings" on financial_settings for select using (auth.uid() = athlete_id);
drop policy if exists "Users can update own financial settings" on financial_settings;
create policy "Users can update own financial settings" on financial_settings for update using (auth.uid() = athlete_id);
drop policy if exists "Users can insert own financial settings" on financial_settings;
create policy "Users can insert own financial settings" on financial_settings for insert with check (auth.uid() = athlete_id);

-- 3. Assets Table (Wealth/Investment Manager)
create table if not exists assets (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  name text not null,
  type text not null check (type in ('real_estate', 'equity', 'crypto', 'cash', 'private_equity', 'vehicle', 'other')),
  value numeric not null,
  cost_basis numeric,
  currency text default 'USD',
  apy numeric,
  liquidity text check (liquidity in ('high', 'medium', 'low')),
  updated_at timestamptz default now(),
  created_at timestamptz default now()
);

alter table assets enable row level security;
drop policy if exists "Users can view own assets" on assets;
create policy "Users can view own assets" on assets for select using (auth.uid() = athlete_id);
drop policy if exists "Users can insert own assets" on assets;
create policy "Users can insert own assets" on assets for insert with check (auth.uid() = athlete_id);
drop policy if exists "Users can update own assets" on assets;
create policy "Users can update own assets" on assets for update using (auth.uid() = athlete_id);
drop policy if exists "Users can delete own assets" on assets;
create policy "Users can delete own assets" on assets for delete using (auth.uid() = athlete_id);

-- 4. Liabilities Table (Debt Manager)
create table if not exists liabilities (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  name text not null,
  type text not null check (type in ('mortgage', 'car_loan', 'personal_loan', 'credit_card', 'business_loan', 'other')),
  amount numeric not null,
  interest_rate numeric,
  monthly_payment numeric,
  due_date date,
  currency text default 'USD',
  updated_at timestamptz default now(),
  created_at timestamptz default now()
);

alter table liabilities enable row level security;
drop policy if exists "Users can view own liabilities" on liabilities;
create policy "Users can view own liabilities" on liabilities for select using (auth.uid() = athlete_id);
drop policy if exists "Users can insert own liabilities" on liabilities;
create policy "Users can insert own liabilities" on liabilities for insert with check (auth.uid() = athlete_id);
drop policy if exists "Users can update own liabilities" on liabilities;
create policy "Users can update own liabilities" on liabilities for update using (auth.uid() = athlete_id);
drop policy if exists "Users can delete own liabilities" on liabilities;
create policy "Users can delete own liabilities" on liabilities for delete using (auth.uid() = athlete_id);
