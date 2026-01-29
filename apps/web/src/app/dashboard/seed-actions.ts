'use server';

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function seedDashboardData() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { error: "Unauthorized" };

    const userId = user.id;

    console.log("Seeding data for user:", userId);

    // 1. Seed Earnings
    const earningsData = [
        { athlete_id: userId, amount: 5000, category: 'salary', date: '2023-01-15', description: 'Monthly Salary' },
        { athlete_id: userId, amount: 5000, category: 'salary', date: '2023-02-15', description: 'Monthly Salary' },
        { athlete_id: userId, amount: 15000, category: 'sponsorship', date: '2023-03-10', description: 'Nike Q1 Bonus' },
        { athlete_id: userId, amount: 5200, category: 'salary', date: '2023-03-15', description: 'Monthly Salary' },
        { athlete_id: userId, amount: 2000, category: 'content', date: '2023-04-05', description: 'Twitch Revenue' },
        { athlete_id: userId, amount: 5200, category: 'salary', date: '2023-04-15', description: 'Monthly Salary' },
        { athlete_id: userId, amount: 5400, category: 'salary', date: '2024-01-15', description: 'Monthly Salary (+Raise)' },
        { athlete_id: userId, amount: 5400, category: 'salary', date: '2024-02-15', description: 'Monthly Salary' },
        { athlete_id: userId, amount: 25000, category: 'sponsorship', date: '2024-02-20', description: 'Annual Renewal' },
        { athlete_id: userId, amount: 5000, category: 'content', date: '2024-03-01', description: 'Merch Drop' }
    ];

    await supabase.from('earnings').insert(earningsData);

    // 2. Seed Schedule
    const today = new Date();
    const addDays = (days: number) => {
        const d = new Date(today);
        d.setDate(d.getDate() + days);
        return d.toISOString();
    };

    const scheduleData = [
        { athlete_id: userId, title: 'Championship Qualifier', type: 'match', start_time: addDays(2), location: 'National Stadium' },
        { athlete_id: userId, title: 'Recovery Session', type: 'training', start_time: addDays(3), location: 'Gym A' },
        { athlete_id: userId, title: 'Media Day', type: 'appearance', start_time: addDays(5), location: 'Press Center' },
        { athlete_id: userId, title: 'Team Dinner', type: 'other', start_time: addDays(7), location: 'Downtown' },
    ];

    await supabase.from('schedule_events').insert(scheduleData);

    // 3. Seed Platform Updates (Public)
    const { count } = await supabase.from('platform_updates').select('*', { count: 'exact', head: true });
    if (count === 0) {
        await supabase.from('platform_updates').insert([
            { title: 'New Biometrics Integration', content: 'You can now sync your Oura Ring data directly to your Passport.', type: 'feature' },
            { title: 'Scheduled Maintenance', content: 'We will be upgrading servers on Sunday 2am-4am UTC.', type: 'maintenance' },
            { title: 'Community Guidelines', content: 'Please review our updated community standards for the new season.', type: 'announcement' }
        ]);
    }

    // 4. Seed Conversations
    let otherUserId = '';

    // A. Check for real other users
    const { data: others } = await supabase.from('profiles').select('id').neq('id', userId).limit(1);
    if (others && others.length > 0) {
        otherUserId = others[0].id;
    } else {
        // B. Try to create a dummy "System Scout" profile
        const DUMMY_ID = '00000000-0000-0000-0000-000000000001';

        // Check if dummy already exists
        const { data: dummy } = await supabase.from('profiles').select('id').eq('id', DUMMY_ID).single();
        if (dummy) {
            otherUserId = DUMMY_ID;
        } else {
            // Try to insert
            const { error: dummyError } = await supabase.from('profiles').insert({
                id: DUMMY_ID,
                full_name: 'FC Scout System',
                role: 'scout',
                username: 'scoutbot'
            });

            if (!dummyError) {
                otherUserId = DUMMY_ID;
            } else {
                console.log("Could not create dummy profile (likely FK constraint). Falling back to self-message.");
                otherUserId = userId; // Fallback: Message yourself
            }
        }
    }

    if (otherUserId) {
        // Create 3 mock conversations
        const messages = [
            "Hi, we're interested in your profile for the upcoming season.",
            "Can you update your biometrics? We need fresh data.",
            "Great match yesterday! Let's discuss sponsorship."
        ];

        for (const msg of messages) {
            const { data: conv } = await supabase.from('conversations').insert({}).select().single();
            if (conv) {
                // Participants
                if (otherUserId === userId) {
                    await supabase.from('conversation_participants').insert([
                        { conversation_id: conv.id, user_id: userId }
                    ]);
                } else {
                    await supabase.from('conversation_participants').insert([
                        { conversation_id: conv.id, user_id: userId },
                        { conversation_id: conv.id, user_id: otherUserId }
                    ]);
                }

                // Message
                await supabase.from('messages').insert({
                    conversation_id: conv.id,
                    sender_id: otherUserId,
                    content: msg,
                    is_read: false
                });
            }
        }
    }

    // 5. Seed Metrics (Upsert)
    const { error: metricsError } = await supabase.from('athlete_metrics').upsert({
        athlete_id: userId,
        total_score: 88.5,
        match_improvement: 2.4, // %
        ranking_score: 98.2, // percentile
        marketing_value: 0.12, // +12%
        updated_at: new Date().toISOString()
    });

    if (metricsError) console.error("Metrics seed error:", metricsError);

    revalidatePath('/dashboard');
    return { success: true };
}
