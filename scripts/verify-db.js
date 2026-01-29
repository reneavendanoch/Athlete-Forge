const { createClient } = require('@supabase/supabase-js');

// Load env vars manually since we are running via node directly
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials in environment.');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function verifyConnection() {
    console.log('Testing connection to:', supabaseUrl);

    // Try to access auth to check connectivity (doesn't require tables)
    const { data, error } = await supabase.auth.getSession();

    if (error) {
        console.error('Connection failed:', error.message);
        process.exit(1);
    }

    console.log('Connection successful! Auth session check passed.');

    // Optional: Check if profiles table exists (might fail if schema not applied yet)
    const { error: tableError } = await supabase.from('profiles').select('count', { count: 'exact', head: true });

    if (tableError) {
        console.log('Note: "profiles" table check failed (Expected if schema not applied yet):', tableError.message);
    } else {
        console.log('"profiles" table found.');
    }
}

verifyConnection();
