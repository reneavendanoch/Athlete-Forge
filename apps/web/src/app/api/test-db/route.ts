
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const supabase = await createClient();

        // Test 1: Check Auth Config
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        // Test 2: Check 'profiles' table existence/access
        const { count, error: dbError } = await supabase
            .from('profiles')
            .select('*', { count: 'exact', head: true });

        return NextResponse.json({
            status: "complete",
            auth: {
                user: user ? "User Found" : "No Session",
                error: authError?.message || null
            },
            database: {
                table: "profiles",
                exists: !dbError,
                count: count,
                error: dbError?.message || null
            },
            env: {
                url: process.env.NEXT_PUBLIC_SUPABASE_URL ? "Set" : "Missing",
                key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "Set" : "Missing"
            }
        });
    } catch (e: any) {
        return NextResponse.json({ status: "error", message: e.message }, { status: 500 });
    }
}
