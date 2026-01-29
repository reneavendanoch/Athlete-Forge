-- Create contracts table
create table if not exists contracts (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references auth.users(id) not null,
  title text not null, -- e.g. "Pro Contract 2024-2025"
  type text not null check (type in ('professional', 'sponsorship', 'endorsement', 'collaboration', 'other')),
  organization text not null, -- e.g. "Real Madrid", "Nike"
  start_date date not null,
  end_date date, -- Nullable for open-ended
  value_amount numeric default 0,
  currency text default 'USD',
  status text default 'active' check (status in ('active', 'expired', 'pending', 'terminated', 'completed')),
  file_url text, -- Storage path
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table contracts enable row level security;

-- Policies
create policy "Users can view their own contracts"
  on contracts for select
  using (auth.uid() = athlete_id);

create policy "Users can insert their own contracts"
  on contracts for insert
  with check (auth.uid() = athlete_id);

create policy "Users can update their own contracts"
  on contracts for update
  using (auth.uid() = athlete_id);

create policy "Users can delete their own contracts"
  on contracts for delete
  using (auth.uid() = athlete_id);

-- Add index for performance
create index contracts_athlete_id_idx on contracts(athlete_id);
