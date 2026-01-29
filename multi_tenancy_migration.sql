-- 1. Create Organizations Table
create table if not exists organizations (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  type text not null check (type in ('club', 'agency')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table organizations enable row level security;

-- 2. Create Organization Members Table
create table if not exists organization_members (
  id uuid default gen_random_uuid() primary key,
  organization_id uuid references organizations(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  role text not null check (role in ('owner', 'head_scout', 'regional_scout', 'readonly')),
  joined_at timestamptz default now(),
  unique(organization_id, user_id)
);

-- Enable RLS
alter table organization_members enable row level security;

-- 3. Update Scout Targets (Add Organization Support)
-- We check if column exists to avoid errors in repeated runs
do $$ 
begin 
    if not exists (select 1 from information_schema.columns where table_name = 'scout_targets' and column_name = 'organization_id') then
        alter table scout_targets add column organization_id uuid references organizations(id) on delete set null;
    end if;
end $$;

-- 4. RLS Policies

-- A. Organizations
-- Members can view their own organization
drop policy if exists "Members can view their own organization" on organizations;
create policy "Members can view their own organization"
  on organizations for select
  using (
    exists (
      select 1 from organization_members
      where organization_members.organization_id = organizations.id
      and organization_members.user_id = auth.uid()
    )
  );

-- B. Organization Members
-- Members can view other members in their org
drop policy if exists "Members can view colleagues" on organization_members;
create policy "Members can view colleagues"
  on organization_members for select
  using (
    exists (
      select 1 from organization_members as om
      where om.organization_id = organization_members.organization_id
      and om.user_id = auth.uid()
    )
  );

-- C. Scout Targets (Updated for RBAC)
-- Logic:
-- 1. Owners & Head Scouts: View ALL targets in their organization.
-- 2. Regional Scouts: View ONLY targets they created (scout_id = uid) within the org.
-- 3. Read Only: View ALL targets (assuming 'readonly' implies 'observer' status, usually for analysts/directors who don't edit).
--    *Constraint*: For this mock, let's assume 'readonly' sees all too, just cant edit.
--    *Correction*: User said "Regional Scout (View Assigned)". We map 'Assigned' to 'Created by me' for now.

drop policy if exists "RBAC Policy for Scout Targets" on scout_targets;
create policy "RBAC Policy for Scout Targets"
  on scout_targets for select
  using (
    -- Case 1: Personal Targets (No Org)
    (organization_id is null and scout_id = auth.uid())
    OR
    -- Case 2: Org Membership Check
    (organization_id is not null and exists (
      select 1 from organization_members om
      where om.organization_id = scout_targets.organization_id
      and om.user_id = auth.uid()
      and (
        -- Head Scout / Owner / ReadOnly sees ALL
        om.role in ('owner', 'head_scout', 'readonly')
        OR
        -- Regional Scout sees ONLY THEIR OWN
        (om.role = 'regional_scout' and scout_targets.scout_id = auth.uid())
      )
    ))
  );

-- 5. Audit Logging
create table if not exists activity_logs (
  id uuid default gen_random_uuid() primary key,
  organization_id uuid references organizations(id) on delete cascade not null,
  actor_id uuid references auth.users(id) on delete set null not null,
  action text not null, -- e.g., 'target_moved', 'target_created'
  entity_type text not null, -- e.g., 'scout_target'
  entity_id uuid not null,
  metadata jsonb default '{}'::jsonb, -- e.g., { "from": "interested", "to": "negotiating" }
  created_at timestamptz default now()
);

-- Enable RLS
alter table activity_logs enable row level security;

-- Audit Policies
drop policy if exists "Org members can view logs" on activity_logs;
create policy "Org members can view logs"
  on activity_logs for select
  using (
    exists (
      select 1 from organization_members
      where organization_members.organization_id = activity_logs.organization_id
      and organization_members.user_id = auth.uid()
    )
  );

drop policy if exists "Members can insert logs" on activity_logs;
create policy "Members can insert logs"
  on activity_logs for insert
  with check (
    exists (
      select 1 from organization_members
      where organization_members.organization_id = activity_logs.organization_id
      and organization_members.user_id = auth.uid()
    )
  );
