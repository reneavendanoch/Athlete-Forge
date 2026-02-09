
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wiwvkakbcwtnujlhveej.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_HOk5bT4dsa8wzSGZhorLOQ_kWT5ndN4';

const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        persistSession: false
    }
});

const stories = [
    { username: 'kingjames', url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'leomessi', url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'stephencurry30', url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&h=1000', type: 'video', platform: 'twitter' },
    { username: 'cristiano', url: 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2b?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'tombrady', url: 'https://images.unsplash.com/photo-1504454138366-487bf2417b72?q=80&w=600&h=1000', type: 'video', platform: 'tiktok' },
    { username: 'patrickmahomes', url: 'https://images.unsplash.com/photo-1519766304800-c9519d009cf9?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'naomiosaka', url: 'https://images.unsplash.com/photo-1556906781-9a412961e619?q=80&w=600&h=1000', type: 'image', platform: 'twitter' },
    { username: 'giannis_an34', url: 'https://images.unsplash.com/photo-1628891890467-b79f2c8ba9dc?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'simonebiles', url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'maxverstappen1', url: 'https://images.unsplash.com/photo-1535132015013-1b91334c919d?q=80&w=600&h=1000', type: 'video', platform: 'tiktok' },
    { username: 'easymoneysniper', url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'shoheiohtani', url: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'cocogauff', url: 'https://images.unsplash.com/photo-1622696030614-b676f4142eb0?q=80&w=600&h=1000', type: 'image', platform: 'twitter' },
    { username: 'chloekim', url: 'https://images.unsplash.com/photo-1662070383794-6b944208a3d5?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'djokernole', url: 'https://images.unsplash.com/photo-1621977717256-a05e4c03b306?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'cheetah', url: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
    { username: 'judebellingham', url: 'https://images.unsplash.com/photo-1508802277747-4959db62544a?q=80&w=600&h=1000', type: 'image', platform: 'instagram' },
];

async function seed() {
    console.log(`Seeding ${stories.length} stories...`);

    for (const story of stories) {
        // 1. Get Athlete Profile
        const { data: profile } = await supabase
            .from('profiles')
            .select('id, username')
            .eq('username', story.username)
            .single();

        if (!profile) {
            console.error(`Profile not found for ${story.username}`);
            continue;
        }

        // 2. Login to bypass RLS (Need email)
        const email = `${story.username}@athleteforge.com`;
        const { data: auth, error: loginError } = await supabase.auth.signInWithPassword({
            email: email,
            password: 'password123'
        });

        if (loginError) {
            console.error(`Login failed for ${story.username} (${email}):`, loginError.message);
            // Skip or try inserting as public (which will fail)
            continue;
        }

        // 3. Insert Story as the user
        const { error: insertError } = await supabase
            .from('stories')
            .insert({
                athlete_id: profile.id,
                platform: story.platform,
                media_type: story.media_type || 'image',
                media_url: story.url,
                duration: 5,
                expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
            });

        if (insertError) {
            console.error(`Failed to insert story for ${story.username}:`, insertError.message);
        } else {
            console.log(`Inserted story for ${story.username}`);
        }

        // Logout
        await supabase.auth.signOut();
    }
    console.log('Seeding complete.');
}

seed();
