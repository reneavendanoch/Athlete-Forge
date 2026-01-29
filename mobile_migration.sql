-- Mobile App Migration
-- Adds support for device tracking and push notifications

-- 1. Create User Devices Table
create table if not exists user_devices (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  push_token text, -- Expo Push Token (or APNS/FCM if native)
  platform text check (platform in ('ios', 'android', 'web')),
  device_name text, -- e.g. "iPhone 15 Pro"
  app_version text, -- e.g. "1.0.0"
  last_active_at timestamptz default now(),
  created_at timestamptz default now(),
  unique(user_id, push_token) -- Prevent duplicate tokens for same user
);

-- Enable RLS
alter table user_devices enable row level security;

-- 2. RLS Policies

-- Users can view their own devices
drop policy if exists "Users view own devices" on user_devices;
create policy "Users view own devices"
  on user_devices for select
  using (auth.uid() = user_id);

-- Users can insert their own devices
drop policy if exists "Users insert own devices" on user_devices;
create policy "Users insert own devices"
  on user_devices for insert
  with check (auth.uid() = user_id);

-- Users can update their own devices (e.g. updating last_active_at)
drop policy if exists "Users update own devices" on user_devices;
create policy "Users update own devices"
  on user_devices for update
  using (auth.uid() = user_id);

-- Users can delete their own devices (e.g. logout)
drop policy if exists "Users delete own devices" on user_devices;
create policy "Users delete own devices"
  on user_devices for delete
  using (auth.uid() = user_id);
