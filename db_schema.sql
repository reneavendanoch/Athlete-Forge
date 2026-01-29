-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES (Public data for all users)
create table profiles (
  id uuid references auth.users not null primary key,
  username text unique not null,
  full_name text,
  role text check (role in ('athlete', 'agent', 'club', 'admin')) not null default 'athlete',
  avatar_url text,
  bio text,
  location text,
  sport text, -- Primary sport
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ATHLETE METRICS (Updated 7 Variables)
create table athlete_metrics (
  athlete_id uuid references profiles(id) primary key,
  ranking_score numeric(5,2) default 0, -- Global/Local Ranking
  match_improvement numeric(5,2) default 0, -- Delta in performance
  biometrics_score numeric(5,2) default 0, -- Garmin/Strava data
  injury_resilience numeric(5,2) default 0, -- Inverse of injury freq
  mental_health_index numeric(5,2) default 0, -- Self-reported + stability
  expenditure_efficiency numeric(5,2) default 0, -- Investment in career
  marketing_value numeric(5,2) default 0, -- Social reach + engagement
  total_score numeric(5,2) generated always as (
    (ranking_score + match_improvement + biometrics_score + injury_resilience + mental_health_index + expenditure_efficiency + marketing_value) / 7
  ) stored,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- DAILY LOGS (Input for algorithm)
create table daily_logs (
  id uuid default uuid_generate_v4() primary key,
  athlete_id uuid references profiles(id) not null,
  date date default current_date not null,
  training_load_rpe integer check (training_load_rpe between 1 and 10), -- Rate of Perceived Exertion
  sleep_hours numeric(3,1),
  mood_score integer check (mood_score between 1 and 10),
  nutrition_compliance boolean, -- Did they stick to diet?
  injuries_status text, -- 'healthy', 'minor', 'major'
  created_at timestamp with time zone default timezone('utc'::text, now()),
  unique(athlete_id, date)
);

-- ACHIEVEMENTS (Medals, Cups)
create table achievements (
  id uuid default uuid_generate_v4() primary key,
  athlete_id uuid references profiles(id) not null,
  title text not null,
  type text check (type in ('gold', 'silver', 'bronze', 'participation', 'record')),
  competition_name text,
  date date,
  proof_image_url text
);

-- MESSAGING SYSTEM (Inbox)
create table conversations (
    id uuid default uuid_generate_v4() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()),
    updated_at timestamp with time zone default timezone('utc'::text, now())
);

create table conversation_participants (
    conversation_id uuid references conversations(id) on delete cascade,
    user_id uuid references profiles(id) on delete cascade,
    primary key (conversation_id, user_id)
);

create table messages (
    id uuid default uuid_generate_v4() primary key,
    conversation_id uuid references conversations(id) on delete cascade not null,
    sender_id uuid references profiles(id) not null,
    content text not null,
    is_read boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now())
);

-- COLLABORATION & INQUIRIES
create table collaboration_inquiries (
    id uuid default uuid_generate_v4() primary key,
    athlete_id uuid references profiles(id) not null,
    brand_name text not null,
    contact_email text not null,
    offer_amount numeric(10,2),
    status text check (status in ('pending', 'accepted', 'declined', 'completed')) default 'pending',
    message text,
    created_at timestamp with time zone default timezone('utc'::text, now())
);

-- FAN SUBSCRIPTIONS
create table subscription_tiers (
    id uuid default uuid_generate_v4() primary key,
    athlete_id uuid references profiles(id) not null,
    name text not null, -- e.g. "Gold Fan"
    price_monthly numeric(5,2) not null,
    perks text[],
    stripe_price_id text
);

create table subscriptions (
    id uuid default uuid_generate_v4() primary key,
    fan_id uuid references profiles(id) not null,
    tier_id uuid references subscription_tiers(id) not null,
    status text check (status in ('active', 'canceled', 'past_due')),
    stripe_subscription_id text,
    current_period_end timestamp with time zone
);

-- CALENDAR EVENTS
create table events (
    id uuid default uuid_generate_v4() primary key,
    athlete_id uuid references profiles(id) not null,
    title text not null,
    start_time timestamp with time zone not null,
    end_time timestamp with time zone,
    location text,
    type text check (type in ('match', 'training', 'appearance', 'other')),
    created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
alter table profiles enable row level security;
alter table athlete_metrics enable row level security;
alter table daily_logs enable row level security;
alter table achievements enable row level security;
alter table conversations enable row level security;
alter table messages enable row level security;
alter table collaboration_inquiries enable row level security;

-- Policies (Simplified for initial design)
-- Profiles: Everyone can view, User can edit own
create policy "Public profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can insert their own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- TRIGGER: Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, full_name, role, avatar_url)
  values (
    new.id,
    lower(split_part(new.email, '@', 1)) || '-' || floor(random() * 1000)::text, -- Generate temp username
    new.raw_user_meta_data->>'full_name',
    coalesce(new.raw_user_meta_data->>'role', 'athlete'),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


