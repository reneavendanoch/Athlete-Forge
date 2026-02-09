
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wiwvkakbcwtnujlhveej.supabase.co';
const supabaseKey = 'sb_publishable_HOk5bT4dsa8wzSGZhorLOQ_kWT5ndN4';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTables() {
    console.log("Checking for Fan Hub tables...");

    const { data: posts, error: pError } = await supabase.from('posts').select('id').limit(1);
    if (pError) {
        console.error("Error accessing 'posts' table:", pError.message);
    } else {
        console.log("'posts' table exists.");
    }

    const { data: stories, error: sError } = await supabase.from('stories').select('id').limit(1);
    if (sError) {
        console.error("Error accessing 'stories' table:", sError.message);
    } else {
        console.log("'stories' table exists.");
    }

    const { data: subs, error: subError } = await supabase.from('subscription_tiers').select('id').limit(1);
    if (subError) {
        console.error("Error accessing 'subscription_tiers' table:", subError.message);
    } else {
        console.log("'subscription_tiers' table exists.");
    }
}

checkTables();
