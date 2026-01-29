
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wiwvkakbcwtnujlhveej.supabase.co';
const supabaseKey = 'sb_publishable_HOk5bT4dsa8wzSGZhorLOQ_kWT5ndN4';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkData() {
    console.log("Checking DB Data...");

    // Check Profiles with Metrics (exact query from scout.ts)
    const { data: profiles, error: pError } = await supabase
        .from("profiles")
        .select(`
            id,
            username,
            full_name,
            sport,
            location,
            avatar_url,
            role,
            athlete_metrics (
                total_score
            )
        `)
        .eq("role", "athlete");

    console.log(`Profiles (Full Query): ${profiles?.length || 0}`);
    if (profiles) {
        // console.table(profiles); // Table might differ with nested objects
        console.log(JSON.stringify(profiles, null, 2));
    }
    if (pError) console.error("Profile Error:", pError.message, pError);

    // Check Conversations
    const { data: conversations, error: cError } = await supabase.from('conversations').select('*');
    console.log(`Conversations: ${conversations?.length || 0}`);
    if (cError) console.error("Conversation Error:", cError.message);

    // Check Messages
    const { data: messages, error: mError } = await supabase.from('messages').select('*');
    console.log(`Messages: ${messages?.length || 0}`);
    if (mError) console.error("Message Error:", mError.message);

    // Check Participants
    const { data: parts, error: partError } = await supabase.from('conversation_participants').select('*');
    console.log(`Participants: ${parts?.length || 0}`);

}

checkData();
