-- Fan Hub Migration: Posts, Stories, and Interactions

-- 1. POSTS Table
create table if not exists posts (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references profiles(id) not null,
  content text,
  media_url text,
  media_type text check (media_type in ('image', 'video')),
  stats jsonb default '{"likes": "0", "comments": "0", "shares": "0"}'::jsonb,
  badges text[], -- e.g. ['Viral', 'Trending']
  is_sponsored boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- RLS for Posts
alter table posts enable row level security;

-- Everyone can view posts
create policy "Public posts are viewable by everyone" 
  on posts for select 
  using (true);

-- Athletes can create/update their own posts
create policy "Athletes can insert own posts" 
  on posts for insert 
  with check (auth.uid() = athlete_id);

create policy "Athletes can update own posts" 
  on posts for update 
  using (auth.uid() = athlete_id);

create policy "Athletes can delete own posts" 
  on posts for delete 
  using (auth.uid() = athlete_id);


-- 2. STORIES Table
create table if not exists stories (
  id uuid default gen_random_uuid() primary key,
  athlete_id uuid references profiles(id) not null,
  media_url text not null,
  media_type text check (media_type in ('image', 'video')) default 'image',
  platform text check (platform in ('instagram', 'tiktok', 'twitter', 'x', 'youtube', 'snapchat', 'twitch', 'discord', 'whatsapp', 'default')) default 'default',
  duration integer default 5, -- seconds
  expires_at timestamptz default (now() + interval '24 hours'),
  created_at timestamptz default now()
);

-- RLS for Stories
alter table stories enable row level security;

-- Everyone can view active stories
create policy "Public stories are viewable by everyone" 
  on stories for select 
  using (expires_at > now());

-- Athletes can manage their stories
create policy "Athletes can insert own stories" 
  on stories for insert 
  with check (auth.uid() = athlete_id);

create policy "Athletes can delete own stories" 
  on stories for delete 
  using (auth.uid() = athlete_id);
