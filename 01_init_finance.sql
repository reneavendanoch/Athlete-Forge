-- Financial Module Tables

-- 1. CONTRACTS (Sponsorships & Endorsements)
create table if not exists contracts (
  id uuid default uuid_generate_v4() primary key,
  athlete_id uuid references profiles(id) not null,
  title text not null, -- e.g. "Nike Annual Sponsorship"
  organization text, -- e.g. "Nike"
  value_amount numeric(12,2) not null, -- Total contract value
  value_currency text default 'USD',
  status text check (status in ('active', 'pending', 'expired', 'terminated')) default 'active',
  start_date date,
  end_date date,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. EARNINGS (Cash Flow In)
create table if not exists earnings (
  id uuid default uuid_generate_v4() primary key,
  athlete_id uuid references profiles(id) not null,
  source_type text check (source_type in ('contract', 'prize_money', 'merch', 'subscription', 'other')),
  source_id uuid, -- Optional reference to contract/subscription
  description text,
  amount numeric(12,2) not null,
  currency text default 'USD',
  received_date date default current_date,
  status text check (status in ('received', 'pending', 'failed')) default 'received',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 3. EXPENSES (Cash Flow Out)
create table if not exists expenses (
  id uuid default uuid_generate_v4() primary key,
  athlete_id uuid references profiles(id) not null,
  name text not null, -- e.g. "Whoop Membership"
  category text, -- e.g. "Training", "Travel", "Software"
  amount numeric(10,2) not null,
  currency text default 'USD',
  frequency text check (frequency in ('one_time', 'monthly', 'yearly')),
  next_billing_date date,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 4. EXTERNAL REVENUE (Synced Platforms)
create table if not exists external_revenue (
  id uuid default uuid_generate_v4() primary key,
  athlete_id uuid references profiles(id) not null,
  platform text not null, -- e.g. "patreon", "youtube"
  platform_name text,
  monthly_revenue numeric(10,2) default 0,
  subscriber_count integer default 0,
  status text default 'active',
  last_synced_at timestamp with time zone default timezone('utc'::text, now())
);

-- 5. MERCH PRODUCTS (Store Inventory)
create table if not exists merch_products (
  id uuid default uuid_generate_v4() primary key,
  athlete_id uuid references profiles(id) not null,
  name text not null,
  type text check (type in ('physical_product', 'digital_product', 'affiliate_link')),
  store_name text, -- e.g. "Shopify", "Whoop"
  url text,
  image_url text,
  monthly_revenue numeric(10,2) default 0,
  sales_count integer default 0,
  clicks integer default 0,
  commission_rate numeric(5,2), -- Percentage
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- RLS Policies
alter table contracts enable row level security;
alter table earnings enable row level security;
alter table expenses enable row level security;
alter table external_revenue enable row level security;
alter table merch_products enable row level security;

-- Drop existing policies to avoid conflicts
drop policy if exists "Users can view own contracts" on contracts;
drop policy if exists "Users can view own earnings" on earnings;
drop policy if exists "Users can view own expenses" on expenses;
drop policy if exists "Users can view own external revenue" on external_revenue;
drop policy if exists "Users can view own merch" on merch_products;

create policy "Users can view own contracts" on contracts for select using (auth.uid() = athlete_id);
create policy "Users can view own earnings" on earnings for select using (auth.uid() = athlete_id);
create policy "Users can view own expenses" on expenses for select using (auth.uid() = athlete_id);
create policy "Users can view own external revenue" on external_revenue for select using (auth.uid() = athlete_id);
create policy "Users can view own merch" on merch_products for select using (auth.uid() = athlete_id);

-- Insert Dummy Data for the Demo User (assuming you are logged in as one)
-- NOTE: In production, we'd trigger this on signup.
-- You might need to update 'athlete_id' manually if running this via copy-paste in SQL Editor
