import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    })

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    // Fallback to bypass middleware if keys are missing (Mock Mode)
    if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('your-project')) {
        return supabaseResponse
    }

    const supabase = createServerClient(
        supabaseUrl,
        supabaseKey,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) =>
                        request.cookies.set(name, value)
                    )
                    supabaseResponse = NextResponse.next({
                        request,
                    })
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    // IMPORTANT: Avoid writing any logic between createServerClient and
    // supabase.auth.getUser(). A simple mistake could make it very hard to debug
    // issues with users being randomly logged out.

    let user = null;
    let userRole = null;

    try {
        const { data } = await supabase.auth.getUser();
        user = data.user;

        // RBAC: Fetch User Role if logged in
        if (user) {
            const { data: member } = await supabase
                .from('organization_members')
                .select('role')
                .eq('user_id', user.id)
                .single();

            if (member) {
                userRole = member.role;
                // Pass role to layout/page via header
                supabaseResponse.headers.set('x-user-role', userRole);
            }
        }
    } catch (err) {
        console.error("Middleware Auth Error:", err);
        // Treat as logged out if error occurs
    }

    // Protection Gates
    // 1. Auth Check
    if (
        !user &&
        !request.nextUrl.pathname.startsWith('/login') &&
        !request.nextUrl.pathname.startsWith('/auth') &&
        !request.nextUrl.pathname.startsWith('/fan') &&
        (request.nextUrl.pathname.startsWith('/dashboard') || request.nextUrl.pathname.startsWith('/scout'))
    ) {
        // no user, potentially respond by redirecting the user to the login page
        const url = request.nextUrl.clone()
        url.pathname = '/login'
        return NextResponse.redirect(url)
    }

    // 2. Role Gates (Example)
    // if (request.nextUrl.pathname.startsWith('/scout/billing') && userRole !== 'owner') {
    //     return NextResponse.redirect(new URL('/unauthorized', request.url));
    // }

    return supabaseResponse
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * Feel free to modify this pattern to include more paths.
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}
