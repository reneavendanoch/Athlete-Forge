-- 1. Earnings Table (Required for "Load Demo Data")
create table if not exists earnings (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  amount numeric not null,
  category text not null check (category in ('salary', 'sponsorship', 'content', 'prize', 'other')),
  date date not null default CURRENT_DATE,
  description text,
  source text, -- Added source column for "Apex FC", etc.
  status text default 'paid',
  currency text default 'EUR',
  tax_amount numeric default 0,
  created_at timestamptz default now()
);

-- RLS for Earnings
alter table earnings enable row level security;

drop policy if exists "Users can view own earnings" on earnings;
create policy "Users can view own earnings" on earnings for select using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own earnings" on earnings;
create policy "Users can insert own earnings" on earnings for insert with check (auth.uid() = athlete_id);

drop policy if exists "Users can update own earnings" on earnings;
create policy "Users can update own earnings" on earnings for update using (auth.uid() = athlete_id);

drop policy if exists "Users can delete own earnings" on earnings;
create policy "Users can delete own earnings" on earnings for delete using (auth.uid() = athlete_id);


-- 2. Schedule Events Table (Required for "Load Demo Data")
create table if not exists schedule_events (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  title text not null,
  type text not null check (type in ('match', 'training', 'appearance', 'other')),
  start_time timestamptz not null,
  end_time timestamptz,
  location text,
  notes text,
  is_public boolean default false,
  created_at timestamptz default now()
);

-- RLS for Events
alter table schedule_events enable row level security;

drop policy if exists "Users can view own events" on schedule_events;
create policy "Users can view own events" on schedule_events for select using (auth.uid() = athlete_id);

drop policy if exists "Users can insert own events" on schedule_events;
create policy "Users can insert own events" on schedule_events for insert with check (auth.uid() = athlete_id);

drop policy if exists "Users can update own events" on schedule_events;
create policy "Users can update own events" on schedule_events for update using (auth.uid() = athlete_id);

drop policy if exists "Users can delete own events" on schedule_events;
create policy "Users can delete own events" on schedule_events for delete using (auth.uid() = athlete_id);
