import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { INITIAL_MILESTONES } from '@/features/athlete/data/achievement-data';

// --- MOCK DATA STORE (Mutable in-memory for session) ---
const MOCK_USER = {
    id: 'mock-user-id-123',
    email: 'sarah@athlete.com',
    user_metadata: {
        full_name: 'Sarah Jenkins',
        avatar_url: '/mock-avatar.jpg'
    }
}

// Mutable Arrays
let MOCK_TIERS = [
    { id: '1', name: 'Supporter', price: 4.99, perks: ['Exclusive Logs'], color: 'bg-slate-900', active: true },
    { id: '2', name: 'Inner Circle', price: 14.99, perks: ['Live Streams', 'Discounts'], color: 'bg-indigo-600', active: true }
];

let MOCK_EXTERNAL = [
    { id: '1', platform: 'patreon', platform_name: 'Patreon', monthly_revenue: 1250, subscriber_count: 245, status: 'active', last_synced_at: new Date().toISOString() },
    { id: '2', platform: 'youtube', platform_name: 'YouTube Members', monthly_revenue: 450, subscriber_count: 8900, status: 'active', last_synced_at: new Date().toISOString() }
];

let MOCK_MERCH = [
    { id: '1', name: 'Signature Training Tee', type: 'physical_product', store_name: 'Shopify', monthly_revenue: 850, sales: 24, url: '#', image_url: '' },
    { id: '2', name: 'Whoop Strap 4.0', type: 'affiliate_link', store_name: 'Whoop', monthly_revenue: 120, clicks: 450, commission_rate: 10, url: '#' }
];

let MOCK_EXPENSES = [
    { id: '1', name: 'Whoop Membership', amount: 30, currency: 'USD', frequency: 'monthly', category: 'training', next_billing_date: '2025-01-15' },
    { id: '2', name: 'Spotify Premium', amount: 12, currency: 'USD', frequency: 'monthly', category: 'software', next_billing_date: '2025-01-03' }
];

const MOCK_PROFILES = [
    {
        id: '1',
        username: 'sarah_j',
        full_name: 'Sarah Jenkins',
        sport: 'Volleyball',
        location: 'Austin, TX',
        avatar_url: 'https://images.unsplash.com/photo-1611048267451-e605613e8f13?w=400&h=400&fit=crop',
        role: 'athlete',
        athlete_metrics: [{ total_score: 94 }]
    },
    {
        id: '2',
        username: 'marcus_rash',
        full_name: 'Marcus Rashford',
        sport: 'Soccer',
        location: 'Manchester, UK',
        avatar_url: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45?w=400&h=400&fit=crop',
        role: 'athlete',
        athlete_metrics: [{ total_score: 88 }]
    },
    {
        id: '3',
        username: 'serena_w',
        full_name: 'Serena Williams',
        sport: 'Tennis',
        location: 'Palm Beach, FL',
        avatar_url: 'https://images.unsplash.com/photo-1530915536136-15db630f5a72?w=400&h=400&fit=crop',
        role: 'athlete',
        athlete_metrics: [{ total_score: 98 }]
    },
    {
        id: '4',
        username: 'lebron_j',
        full_name: 'LeBron James',
        sport: 'Basketball',
        location: 'Los Angeles, CA',
        avatar_url: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=400&h=400&fit=crop',
        role: 'athlete',
        athlete_metrics: [{ total_score: 99 }]
    },
    {
        id: '5',
        username: 'usain_b',
        full_name: 'Usain Bolt',
        sport: 'Track & Field',
        location: 'Kingston, JM',
        avatar_url: 'https://images.unsplash.com/photo-1552674605-4694553018c3?w=400&h=400&fit=crop',
        role: 'athlete',
        athlete_metrics: [{ total_score: 95 }]
    }
];

let MOCK_CONTRACTS: any[] = [];
let MOCK_EARNINGS: any[] = [];
let MOCK_SCHEDULE_EVENTS: any[] = [];

const MOCK_ASSETS = [
    { id: '1', name: 'Tesla Stock', type: 'equity', value: 15400, currency: 'USD', apy: 12 },
    { id: '2', name: 'Miami Condo', type: 'real_estate', value: 450000, currency: 'USD', apy: 5 },
    { id: '3', name: 'Emergency Fund', type: 'cash', value: 25000, currency: 'USD', liquidity: 'high' }
];

const MOCK_CONVERSATIONS = [
    {
        id: '1',
        updated_at: new Date().toISOString(),
        conversation_participants: [{ user_id: 'mock-user-id-123' }],
        messages: [
            { content: 'We would love to discuss the sponsorship...', created_at: new Date(Date.now() - 1000 * 60 * 60).toISOString(), is_read: false }
        ],
        metadata: { user: { name: 'Nike Running', status: 'online', type: 'brand' } }
    }
];

// Helper to create a Mock Client
const createMockClient = () => {
    // console.warn('⚠️ USING MOCK SUPABASE CLIENT ⚠️')

    const mockQueryBuilder = (table: string) => {
        const getData = () => {
            if (table === 'conversations') return MOCK_CONVERSATIONS;
            if (table === 'career_milestones') return INITIAL_MILESTONES;
            if (table === 'expenses') return MOCK_EXPENSES;
            if (table === 'financial_settings') return { tax_residence: 'US', currency: 'USD' };
            if (table === 'assets') return MOCK_ASSETS;
            if (table === 'liabilities') return [];
            if (table === 'subscription_tiers') return MOCK_TIERS;
            if (table === 'external_revenue') return MOCK_EXTERNAL;
            if (table === 'merch_products') return MOCK_MERCH;
            if (table === 'contracts') return MOCK_CONTRACTS;
            if (table === 'earnings') return MOCK_EARNINGS;
            if (table === 'schedule_events') return MOCK_SCHEDULE_EVENTS;
            if (table === 'profiles') return MOCK_PROFILES;
            return [];
        };

        const builder = {
            select: (query?: string) => builder,
            order: (col: string, opts?: any) => builder,
            eq: (col: string, val: any) => builder,
            ilike: (col: string, val: any) => builder, // Added ilike support because scout.ts uses it
            limit: (n: number) => builder,
            neq: (col: string, val: any) => builder,
            gt: (col: string, val: any) => builder,
            gte: (col: string, val: any) => builder,
            lt: (col: string, val: any) => builder,
            lte: (col: string, val: any) => builder,
            in: (col: string, val: any[]) => builder,
            single: () => {
                const val = getData() as any;
                return { data: Array.isArray(val) ? val[0] : val, error: null };
            },

            // CRUD Simulations
            insert: (data: any) => {
                const newItem = { id: Math.random().toString(36).substr(2, 9), ...data };
                if (table === 'subscription_tiers') MOCK_TIERS = [...MOCK_TIERS, newItem];
                if (table === 'external_revenue') MOCK_EXTERNAL = [...MOCK_EXTERNAL, newItem];
                if (table === 'merch_products') MOCK_MERCH = [...MOCK_MERCH, newItem];
                if (table === 'expenses') MOCK_EXPENSES = [...MOCK_EXPENSES, newItem];
                if (table === 'contracts') MOCK_CONTRACTS = [...MOCK_CONTRACTS, newItem];
                if (table === 'earnings') MOCK_EARNINGS = [...MOCK_EARNINGS, newItem];
                if (table === 'schedule_events') MOCK_SCHEDULE_EVENTS = [...MOCK_SCHEDULE_EVENTS, newItem];
                return builder;
            },
            update: (data: any) => builder, // Todo: implement update finding by ID if needed (usually chained with eq)
            delete: () => builder, // Todo: implement delete
            upsert: (data: any) => {
                // Determine array to update
                let targetArray: any[] | null = null;
                if (table === 'subscription_tiers') targetArray = MOCK_TIERS;
                if (table === 'external_revenue') targetArray = MOCK_EXTERNAL;
                if (table === 'merch_products') targetArray = MOCK_MERCH;

                if (targetArray) {
                    const existingIndex = targetArray.findIndex(i => i.id === data.id);
                    if (existingIndex >= 0) {
                        targetArray[existingIndex] = { ...targetArray[existingIndex], ...data };
                    } else {
                        const newItem = { id: data.id || Math.random().toString(36).substr(2, 9), ...data };
                        targetArray.push(newItem);
                    }

                    // Re-assign global var (React/Next might reload module but standard node keeps it)
                    if (table === 'subscription_tiers') MOCK_TIERS = [...targetArray];
                    if (table === 'external_revenue') MOCK_EXTERNAL = [...targetArray];
                    if (table === 'merch_products') MOCK_MERCH = [...targetArray];
                }
                return builder;
            },

            // Final execution result
            then: (resolve: any) => {
                let result = getData();
                // Simple logical filtering for MOCK_PROFILES if needed
                // Note: The builder chain doesn't actually filter here in this simple mock,
                // it just returns the full specific list. 
                // For a proper mock we'd need to store state of 'eq' calls.
                // For now, returning all mock profiles is fine for the UI demo.
                resolve({ data: result, error: null });
            }
        };

        const chainedBuilder: any = new Proxy(builder, {
            get: function (target, prop) {
                if (prop === 'then') return target.then;
                if (prop in target) return (target as any)[prop];
                // Return self for any unknown method to prevent crash on chaining (like .eq().delete())
                return () => chainedBuilder;
            }
        });

        return chainedBuilder;
    };

    return {
        auth: {
            getUser: async () => ({ data: { user: MOCK_USER }, error: null }),
            signInWithPassword: async () => ({ data: { user: MOCK_USER }, error: null }),
            signUp: async () => ({ data: { user: MOCK_USER }, error: null }),
            signOut: async () => ({ error: null }),
        },
        from: (table: string) => mockQueryBuilder(table)
    } as any
}

// MOCK DATA has been removed/deprecated in favor of Real DB.

export async function createClient() {
    const cookieStore = await cookies()

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('your-project')) {
        console.warn('⚠️ Supabase keys missing. Returning MOCK client to prevent crash.');
        return createMockClient();
    }

    return createServerClient(
        supabaseUrl,
        supabaseKey,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll()
                },
                setAll(cookiesToSet) {
                    try {
                        cookiesToSet.forEach(({ name, value, options }) =>
                            cookieStore.set(name, value, options)
                        )
                    } catch {
                        // The `setAll` method was called from a Server Component.
                        // This can be ignored if you have middleware refreshing
                        // user sessions.
                    }
                },
            },
        }
    )
}
