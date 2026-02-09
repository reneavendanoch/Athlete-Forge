-- Seed Fan Hub Data
-- 1. Enable pgcrypto for password hashing
create extension if not exists pgcrypto;

-- 2. Function to seed an athlete safely
create or replace function seed_athlete(
  _name text, 
  _handle text, 
  _avatar text
) returns uuid as $$
declare
  _email text;
  _uid uuid;
begin
  _email := lower(replace(_handle, '@', '')) || '@athleteforge.com';
  
  -- Check if user exists
  select id into _uid from auth.users where email = _email;
  
  if _uid is null then
    _uid := gen_random_uuid();
    
    -- Insert into auth.users
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password, 
      email_confirmed_at, raw_user_meta_data, created_at, updated_at
    ) values (
      '00000000-0000-0000-0000-000000000000',
      _uid,
      'authenticated',
      'authenticated',
      _email,
      crypt('password123', gen_salt('bf')),
      now(),
      jsonb_build_object('full_name', _name, 'role', 'athlete', 'avatar_url', _avatar),
      now(),
      now()
    );
    
    -- Trigger likely created profile, but we ensure handle match and avatar
    update public.profiles 
    set username = replace(_handle, '@', ''),
        avatar_url = _avatar,
        full_name = _name,
        role = 'athlete'
    where id = _uid;
    
  else
    -- Update existing profile
    update public.profiles 
    set username = replace(_handle, '@', ''),
        avatar_url = _avatar,
        full_name = _name
    where id = _uid;
  end if;
  
  return _uid;
end;
$$ language plpgsql;

-- 3. Seed Athletes
do $$
declare
  _id uuid;
begin
  perform seed_athlete('Neymar Jr', '@neymarjr', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200');
  perform seed_athlete('LeBron James', '@kingjames', 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200');
  perform seed_athlete('Serena W.', '@serenawilliams', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200');
  perform seed_athlete('Lionel Messi', '@leomessi', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200');
  perform seed_athlete('Kylian Mbappé', '@k.mbappe', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200');
  perform seed_athlete('Lewis Hamilton', '@lewishamilton', 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=200');
  perform seed_athlete('Alex Morgan', '@alexmorgan13', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200');
  perform seed_athlete('Stephen Curry', '@stephencurry30', 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=200');
  perform seed_athlete('Simone Biles', '@simonebiles', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200');
  perform seed_athlete('Tom Brady', '@tombrady', 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=200');
  perform seed_athlete('Cristiano Ronaldo', '@cristiano', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200');
  perform seed_athlete('Naomi Osaka', '@naomiosaka', 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200');
  perform seed_athlete('Patrick Mahomes', '@patrickmahomes', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200');
  perform seed_athlete('Giannis Antetokounmpo', '@giannis_an34', 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=200');
  perform seed_athlete('Megan Rapinoe', '@mrapinoe', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200');
  perform seed_athlete('Kevin Durant', '@easymoneysniper', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200');
  perform seed_athlete('Shohei Ohtani', '@shoheiohtani', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200');
  perform seed_athlete('Coco Gauff', '@cocogauff', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200');
  perform seed_athlete('Max Verstappen', '@maxverstappen1', 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=200');
  perform seed_athlete('Chloe Kim', '@chloekim', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200');
  perform seed_athlete('Novak Djokovic', '@djokernole', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200');
end $$;


-- 4. Seed Posts
-- We'll link via username lookup
insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select 
  p.id,
  'Just touched down in Miami. Big week ahead. 🐬🌴 #PhinsUp #Speed',
  'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2000',
  'image',
  '{"likes": "45.2K", "comments": "1.2K", "shares": "5.4K"}',
  null,
  false,
  now() - interval '2 hours'
from profiles p where username = 'tyreekhill'; -- Note: Tyreek wasn't in list above but is in mock posts. We should add him or skip. Tyreek Hill @cheetah.

-- Let's add Tyreek Hill and others from Mock Posts who might be missing from Mock Athletes
do $$
begin
  perform seed_athlete('Tyreek Hill', '@cheetah', 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200');
  perform seed_athlete('Nike Football', '@nikefootball', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=200');
  perform seed_athlete('Lamine Yamal', '@lamine', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200');
  perform seed_athlete('Jude Bellingham', '@judebellingham', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200');
  perform seed_athlete('Red Bull', '@redbull', 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=200');
  perform seed_athlete('Adidas', '@adidas', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=200');
end $$;

-- NOW insert posts
insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'Just touched down in Miami. Big week ahead. 🐬🌴 #PhinsUp #Speed', 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2000', 'image', '{"likes": "45.2K", "comments": "1.2K", "shares": "5.4K"}', ARRAY['Viral'], false, now() - interval '2 hours' from profiles p where username = 'cheetah';

insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'Precision meets power. Introducing the new Phantom GX. ⚡️', 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2000', 'video', '{"likes": "128K", "comments": "3.4K", "shares": "12K"}', null, true, now() - interval '3 hours' from profiles p where username = 'nikefootball';

insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'Training camp vibes. ⚽️ working on the weak foot today.', 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2b?q=80&w=2000', 'image', '{"likes": "892K", "comments": "12K", "shares": "45K"}', ARRAY['Trending'], false, now() - interval '5 hours' from profiles p where username = 'lamine';

insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'Hala Madrid! 🏳️ What a night at the Bernabéu.', 'https://images.unsplash.com/photo-1504454138366-487bf2417b72?q=80&w=2000', 'image', '{"likes": "1.5M", "comments": "22K", "shares": "105K"}', null, false, now() - interval '8 hours' from profiles p where username = 'judebellingham';

insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'Max is unstoppable. 🏎️💨 Another pole position.', 'https://images.unsplash.com/photo-1535132015013-1b91334c919d?q=80&w=2000', 'video', '{"likes": "340K", "comments": "5K", "shares": "18K"}', null, true, now() - interval '9 hours' from profiles p where username = 'redbull';

insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'Year 22 loading... 👑⏳ The work never stops. #StriveForGreatness', 'https://images.unsplash.com/photo-1519766304800-c9519d009cf9?q=80&w=2000', 'image', '{"likes": "2.1M", "comments": "35K", "shares": "90K"}', ARRAY['Hype'], false, now() - interval '10 hours' from profiles p where username = 'kingjames';

insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'Investment mode 💼✨ Empowering the next generation.', 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000', 'image', '{"likes": "560K", "comments": "8K", "shares": "15K"}', null, false, now() - interval '12 hours' from profiles p where username = 'serenawilliams';

insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'Impossible is nothing. 🏃‍♀️💨 Introducing the Adizero Pro.', 'https://images.unsplash.com/photo-1556906781-9a412961e619?q=80&w=2000', 'video', '{"likes": "89K", "comments": "1.5K", "shares": "8K"}', null, true, now() - interval '13 hours' from profiles p where username = 'adidas';

insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'New chapter. Same ambition. Let''s go! 🐢🇫🇷', 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=2000', 'image', '{"likes": "3.2M", "comments": "55K", "shares": "210K"}', ARRAY['Viral'], false, now() - interval '1 day' from profiles p where username = 'k.mbappe';

insert into posts (athlete_id, content, media_url, media_type, stats, badges, is_sponsored, created_at)
select p.id, 'Still we rise. 💜 Track walk complete. ready for the weekend.', 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000', 'image', '{"likes": "720K", "comments": "14K", "shares": "22K"}', null, false, now() - interval '1 day' from profiles p where username = 'lewishamilton';


-- 5. Seed Stories
-- Inserting dummy story data for current athletes
insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1611095973763-414019e72400?auto=format&fit=crop&q=80&w=600&h=1000', 5, now() + interval '20 hours'
from profiles p where username = 'neymarjr';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'tiktok', 'video', 'https://images.unsplash.com/photo-1593786481097-cf281dd12e9e?auto=format&fit=crop&q=80&w=600&h=1000', 15, now() + interval '21 hours'
from profiles p where username = 'k.mbappe';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'twitter', 'image', 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&q=80&w=600&h=1000', 5, now() + interval '22 hours'
from profiles p where username = 'serenawilliams';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1579998625906-8c9df4d27195?auto=format&fit=crop&q=80&w=600&h=1000', 5, now() + interval '23 hours'
from profiles p where username = 'lewishamilton';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'whatsapp', 'image', 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&q=80&w=600&h=1000', 5, now() + interval '2 hours'
from profiles p where username = 'alexmorgan13';


insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&h=1000', 5, now() + interval '20 hours'
from profiles p where username = 'kingjames';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&h=1000', 5, now() + interval '18 hours'
from profiles p where username = 'leomessi';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'twitter', 'video', 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&h=1000', 10, now() + interval '15 hours'
from profiles p where username = 'stephencurry30';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2b?q=80&w=600&h=1000', 5, now() + interval '23 hours'
from profiles p where username = 'cristiano';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'tiktok', 'video', 'https://images.unsplash.com/photo-1504454138366-487bf2417b72?q=80&w=600&h=1000', 15, now() + interval '12 hours'
from profiles p where username = 'tombrady';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1519766304800-c9519d009cf9?q=80&w=600&h=1000', 5, now() + interval '22 hours'
from profiles p where username = 'patrickmahomes';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'twitter', 'image', 'https://images.unsplash.com/photo-1556906781-9a412961e619?q=80&w=600&h=1000', 5, now() + interval '10 hours'
from profiles p where username = 'naomiosaka';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1628891890467-b79f2c8ba9dc?q=80&w=600&h=1000', 5, now() + interval '21 hours'
from profiles p where username = 'giannis_an34';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=600&h=1000', 5, now() + interval '19 hours'
from profiles p where username = 'simonebiles';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'tiktok', 'video', 'https://images.unsplash.com/photo-1535132015013-1b91334c919d?q=80&w=600&h=1000', 12, now() + interval '8 hours'
from profiles p where username = 'maxverstappen1';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&h=1000', 5, now() + interval '5 hours'
from profiles p where username = 'easymoneysniper';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?q=80&w=600&h=1000', 5, now() + interval '4 hours'
from profiles p where username = 'shoheiohtani';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'twitter', 'image', 'https://images.unsplash.com/photo-1622696030614-b676f4142eb0?q=80&w=600&h=1000', 5, now() + interval '16 hours'
from profiles p where username = 'cocogauff';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1662070383794-6b944208a3d5?q=80&w=600&h=1000', 5, now() + interval '14 hours'
from profiles p where username = 'chloekim';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1621977717256-a05e4c03b306?q=80&w=600&h=1000', 5, now() + interval '22 hours'
from profiles p where username = 'djokernole';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=600&h=1000', 5, now() + interval '1 hour'
from profiles p where username = 'cheetah';

insert into stories (athlete_id, platform, media_type, media_url, duration, expires_at)
select p.id, 'instagram', 'image', 'https://images.unsplash.com/photo-1508802277747-4959db62544a?q=80&w=600&h=1000', 5, now() + interval '30 minutes'
from profiles p where username = 'judebellingham';
