
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wiwvkakbcwtnujlhveej.supabase.co';
const supabaseKey = 'sb_publishable_HOk5bT4dsa8wzSGZhorLOQ_kWT5ndN4';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkData() {
    console.log("Checking Fan Hub data counts...");

    const { count: postCount, error: pError } = await supabase.from('posts').select('*', { count: 'exact', head: true });
    if (pError) console.error("Posts Error:", pError.message);
    else console.log(`Posts count: ${postCount}`);

    const { count: storyCount, error: sError } = await supabase.from('stories').select('*', { count: 'exact', head: true });
    if (sError) console.error("Stories Error:", sError.message);
    else console.log(`Stories count: ${storyCount}`);
}

checkData();
