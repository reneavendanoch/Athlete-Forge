-- Create scout_targets table
create table if not exists scout_targets (
  id uuid default gen_random_uuid() primary key,
  scout_id uuid references auth.users(id) not null,
  athlete_id uuid references auth.users(id) not null,
  status text not null default 'contacted' check (status in ('contacted', 'interested', 'negotiating', 'contract_sent', 'archived')),
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(scout_id, athlete_id)
);

-- RLS
alter table scout_targets enable row level security;

drop policy if exists "Scouts can view their own targets" on scout_targets;
create policy "Scouts can view their own targets"
  on scout_targets for select
  using (auth.uid() = scout_id);

drop policy if exists "Scouts can insert their own targets" on scout_targets;
create policy "Scouts can insert their own targets"
  on scout_targets for insert
  with check (auth.uid() = scout_id);

drop policy if exists "Scouts can update their own targets" on scout_targets;
create policy "Scouts can update their own targets"
  on scout_targets for update
  using (auth.uid() = scout_id);

drop policy if exists "Scouts can delete their own targets" on scout_targets;
create policy "Scouts can delete their own targets"
  on scout_targets for delete
  using (auth.uid() = scout_id);
