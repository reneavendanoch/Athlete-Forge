module.exports = [
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/athlete/data/achievement-data.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "INITIAL_ACHIEVEMENTS",
    ()=>INITIAL_ACHIEVEMENTS,
    "INITIAL_MILESTONES",
    ()=>INITIAL_MILESTONES
]);
const INITIAL_MILESTONES = [
    // 2024
    {
        id: "1",
        type: "medal",
        level: "state",
        year: 2024,
        month: "May",
        title: "State Champion",
        event: "Texas 6A Finals",
        rank: 1,
        points: 1000,
        isTopTen: true,
        location: "Houston, TX",
        stats: {
            "Sets Won": "3-0",
            "Aces": 12
        },
        organization: "UIL"
    },
    {
        id: "2",
        type: "contract",
        level: "pro_league",
        year: 2024,
        month: "Apr",
        title: "Academy Contract Signed",
        event: "Pro Draft",
        description: "Officially signed 2-year development deal with Austin FC Academy.",
        points: 500,
        location: "Austin, TX",
        stats: {
            "Duration": "2 Years",
            "Scholarship": "Full"
        },
        organization: "Austin FC"
    },
    {
        id: "3",
        type: "press",
        level: "viral",
        year: 2024,
        month: "Mar",
        title: "Viral Dunk Clip",
        event: "Community Pickup",
        description: "Clip picked up by House of Highlights.",
        points: 250,
        location: "Venice Beach, CA",
        stats: {
            "Views": "1.2M",
            "Likes": "450k"
        },
        url: "https://instagram.com/..."
    },
    {
        id: "4",
        type: "training_pr",
        level: "personal_best",
        year: 2024,
        month: "Feb",
        title: "Sub 10.5s 100m",
        event: "Spring Training",
        description: "Broke personal barrier during wind-legal time trial.",
        points: 100,
        location: "Track Center",
        stats: {
            "Time": "10.48s",
            "Wind": "+1.2"
        }
    },
    {
        id: "5",
        type: "team_history",
        level: "career_defining",
        year: 2024,
        month: "Jan",
        title: "Named Team Captain",
        event: "Season Opener",
        description: "Voted by teammates to lead the varsity squad.",
        location: "Dallas, TX",
        organization: "Highland Park HS"
    },
    // Older
    {
        id: "6",
        type: "medal",
        level: "national",
        year: 2023,
        month: "Nov",
        title: "MVP - Best Spiker",
        event: "Lone Star Classic",
        rank: 1,
        points: 500,
        isTopTen: true,
        location: "Dallas, TX",
        organization: "USAV"
    },
    {
        id: "7",
        type: "injury",
        level: "milestone",
        year: 2023,
        month: "Aug",
        title: "ACL Recovery cleared",
        event: "Medical Clearance",
        description: "Fully cleared for contact after 6 months of rehab. The comeback starts now.",
        location: "Medical Center",
        stats: {
            "Rehab Time": "6 Months"
        }
    },
    {
        id: "8",
        type: "equipment",
        level: "pro_league",
        year: 2024,
        month: "Jan",
        title: "Nike Phantom GX Elite",
        event: "Sponsorship Drop",
        description: "New season boots received from Nike Football.",
        location: "Austin, TX",
        organization: "Nike"
    }
];
const INITIAL_ACHIEVEMENTS = INITIAL_MILESTONES;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createClient",
    ()=>createClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/@supabase/ssr/dist/module/index.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/@supabase/ssr/dist/module/createServerClient.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$features$2f$athlete$2f$data$2f$achievement$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/athlete/data/achievement-data.ts [app-rsc] (ecmascript)");
;
;
;
// --- MOCK DATA STORE (Mutable in-memory for session) ---
const MOCK_USER = {
    id: 'mock-user-id-123',
    email: 'sarah@athlete.com',
    user_metadata: {
        full_name: 'Sarah Jenkins',
        avatar_url: '/mock-avatar.jpg'
    }
};
// Mutable Arrays
let MOCK_TIERS = [
    {
        id: '1',
        name: 'Supporter',
        price: 4.99,
        perks: [
            'Exclusive Logs'
        ],
        color: 'bg-slate-900',
        active: true
    },
    {
        id: '2',
        name: 'Inner Circle',
        price: 14.99,
        perks: [
            'Live Streams',
            'Discounts'
        ],
        color: 'bg-indigo-600',
        active: true
    }
];
let MOCK_EXTERNAL = [
    {
        id: '1',
        platform: 'patreon',
        platform_name: 'Patreon',
        monthly_revenue: 1250,
        subscriber_count: 245,
        status: 'active',
        last_synced_at: new Date().toISOString()
    },
    {
        id: '2',
        platform: 'youtube',
        platform_name: 'YouTube Members',
        monthly_revenue: 450,
        subscriber_count: 8900,
        status: 'active',
        last_synced_at: new Date().toISOString()
    }
];
let MOCK_MERCH = [
    {
        id: '1',
        name: 'Signature Training Tee',
        type: 'physical_product',
        store_name: 'Shopify',
        monthly_revenue: 850,
        sales: 24,
        url: '#',
        image_url: ''
    },
    {
        id: '2',
        name: 'Whoop Strap 4.0',
        type: 'affiliate_link',
        store_name: 'Whoop',
        monthly_revenue: 120,
        clicks: 450,
        commission_rate: 10,
        url: '#'
    }
];
let MOCK_EXPENSES = [
    {
        id: '1',
        name: 'Whoop Membership',
        amount: 30,
        currency: 'USD',
        frequency: 'monthly',
        category: 'training',
        next_billing_date: '2025-01-15'
    },
    {
        id: '2',
        name: 'Spotify Premium',
        amount: 12,
        currency: 'USD',
        frequency: 'monthly',
        category: 'software',
        next_billing_date: '2025-01-03'
    }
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
        athlete_metrics: [
            {
                total_score: 94
            }
        ]
    },
    {
        id: '2',
        username: 'marcus_rash',
        full_name: 'Marcus Rashford',
        sport: 'Soccer',
        location: 'Manchester, UK',
        avatar_url: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45?w=400&h=400&fit=crop',
        role: 'athlete',
        athlete_metrics: [
            {
                total_score: 88
            }
        ]
    },
    {
        id: '3',
        username: 'serena_w',
        full_name: 'Serena Williams',
        sport: 'Tennis',
        location: 'Palm Beach, FL',
        avatar_url: 'https://images.unsplash.com/photo-1530915536136-15db630f5a72?w=400&h=400&fit=crop',
        role: 'athlete',
        athlete_metrics: [
            {
                total_score: 98
            }
        ]
    },
    {
        id: '4',
        username: 'lebron_j',
        full_name: 'LeBron James',
        sport: 'Basketball',
        location: 'Los Angeles, CA',
        avatar_url: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=400&h=400&fit=crop',
        role: 'athlete',
        athlete_metrics: [
            {
                total_score: 99
            }
        ]
    },
    {
        id: '5',
        username: 'usain_b',
        full_name: 'Usain Bolt',
        sport: 'Track & Field',
        location: 'Kingston, JM',
        avatar_url: 'https://images.unsplash.com/photo-1552674605-4694553018c3?w=400&h=400&fit=crop',
        role: 'athlete',
        athlete_metrics: [
            {
                total_score: 95
            }
        ]
    }
];
let MOCK_CONTRACTS = [];
let MOCK_EARNINGS = [];
let MOCK_SCHEDULE_EVENTS = [];
const MOCK_ASSETS = [
    {
        id: '1',
        name: 'Tesla Stock',
        type: 'equity',
        value: 15400,
        currency: 'USD',
        apy: 12
    },
    {
        id: '2',
        name: 'Miami Condo',
        type: 'real_estate',
        value: 450000,
        currency: 'USD',
        apy: 5
    },
    {
        id: '3',
        name: 'Emergency Fund',
        type: 'cash',
        value: 25000,
        currency: 'USD',
        liquidity: 'high'
    }
];
const MOCK_CONVERSATIONS = [
    {
        id: '1',
        updated_at: new Date().toISOString(),
        conversation_participants: [
            {
                user_id: 'mock-user-id-123'
            }
        ],
        messages: [
            {
                content: 'We would love to discuss the sponsorship...',
                created_at: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
                is_read: false
            }
        ],
        metadata: {
            user: {
                name: 'Nike Running',
                status: 'online',
                type: 'brand'
            }
        }
    }
];
// Helper to create a Mock Client
const createMockClient = ()=>{
    // console.warn('⚠️ USING MOCK SUPABASE CLIENT ⚠️')
    const mockQueryBuilder = (table)=>{
        const getData = ()=>{
            if (table === 'conversations') return MOCK_CONVERSATIONS;
            if (table === 'career_milestones') return __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$features$2f$athlete$2f$data$2f$achievement$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INITIAL_MILESTONES"];
            if (table === 'expenses') return MOCK_EXPENSES;
            if (table === 'financial_settings') return {
                tax_residence: 'US',
                currency: 'USD'
            };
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
            select: (query)=>builder,
            order: (col, opts)=>builder,
            eq: (col, val)=>builder,
            ilike: (col, val)=>builder,
            limit: (n)=>builder,
            neq: (col, val)=>builder,
            gt: (col, val)=>builder,
            gte: (col, val)=>builder,
            lt: (col, val)=>builder,
            lte: (col, val)=>builder,
            in: (col, val)=>builder,
            single: ()=>{
                const val = getData();
                return {
                    data: Array.isArray(val) ? val[0] : val,
                    error: null
                };
            },
            // CRUD Simulations
            insert: (data)=>{
                const newItem = {
                    id: Math.random().toString(36).substr(2, 9),
                    ...data
                };
                if (table === 'subscription_tiers') MOCK_TIERS = [
                    ...MOCK_TIERS,
                    newItem
                ];
                if (table === 'external_revenue') MOCK_EXTERNAL = [
                    ...MOCK_EXTERNAL,
                    newItem
                ];
                if (table === 'merch_products') MOCK_MERCH = [
                    ...MOCK_MERCH,
                    newItem
                ];
                if (table === 'expenses') MOCK_EXPENSES = [
                    ...MOCK_EXPENSES,
                    newItem
                ];
                if (table === 'contracts') MOCK_CONTRACTS = [
                    ...MOCK_CONTRACTS,
                    newItem
                ];
                if (table === 'earnings') MOCK_EARNINGS = [
                    ...MOCK_EARNINGS,
                    newItem
                ];
                if (table === 'schedule_events') MOCK_SCHEDULE_EVENTS = [
                    ...MOCK_SCHEDULE_EVENTS,
                    newItem
                ];
                return builder;
            },
            update: (data)=>builder,
            delete: ()=>builder,
            upsert: (data)=>{
                // Determine array to update
                let targetArray = null;
                if (table === 'subscription_tiers') targetArray = MOCK_TIERS;
                if (table === 'external_revenue') targetArray = MOCK_EXTERNAL;
                if (table === 'merch_products') targetArray = MOCK_MERCH;
                if (targetArray) {
                    const existingIndex = targetArray.findIndex((i)=>i.id === data.id);
                    if (existingIndex >= 0) {
                        targetArray[existingIndex] = {
                            ...targetArray[existingIndex],
                            ...data
                        };
                    } else {
                        const newItem = {
                            id: data.id || Math.random().toString(36).substr(2, 9),
                            ...data
                        };
                        targetArray.push(newItem);
                    }
                    // Re-assign global var (React/Next might reload module but standard node keeps it)
                    if (table === 'subscription_tiers') MOCK_TIERS = [
                        ...targetArray
                    ];
                    if (table === 'external_revenue') MOCK_EXTERNAL = [
                        ...targetArray
                    ];
                    if (table === 'merch_products') MOCK_MERCH = [
                        ...targetArray
                    ];
                }
                return builder;
            },
            // Final execution result
            then: (resolve)=>{
                let result = getData();
                // Simple logical filtering for MOCK_PROFILES if needed
                // Note: The builder chain doesn't actually filter here in this simple mock,
                // it just returns the full specific list. 
                // For a proper mock we'd need to store state of 'eq' calls.
                // For now, returning all mock profiles is fine for the UI demo.
                resolve({
                    data: result,
                    error: null
                });
            }
        };
        const chainedBuilder = new Proxy(builder, {
            get: function(target, prop) {
                if (prop === 'then') return target.then;
                if (prop in target) return target[prop];
                // Return self for any unknown method to prevent crash on chaining (like .eq().delete())
                return ()=>chainedBuilder;
            }
        });
        return chainedBuilder;
    };
    return {
        auth: {
            getUser: async ()=>({
                    data: {
                        user: MOCK_USER
                    },
                    error: null
                }),
            signInWithPassword: async ()=>({
                    data: {
                        user: MOCK_USER
                    },
                    error: null
                }),
            signUp: async ()=>({
                    data: {
                        user: MOCK_USER
                    },
                    error: null
                }),
            signOut: async ()=>({
                    error: null
                })
        },
        from: (table)=>mockQueryBuilder(table)
    };
};
async function createClient() {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    const supabaseUrl = ("TURBOPACK compile-time value", "https://wiwvkakbcwtnujlhveej.supabase.co");
    const supabaseKey = ("TURBOPACK compile-time value", "sb_publishable_HOk5bT4dsa8wzSGZhorLOQ_kWT5ndN4");
    if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('your-project')) {
        console.warn('⚠️ Supabase keys missing. Returning MOCK client to prevent crash.');
        return createMockClient();
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createServerClient"])(supabaseUrl, supabaseKey, {
        cookies: {
            getAll () {
                return cookieStore.getAll();
            },
            setAll (cookiesToSet) {
                try {
                    cookiesToSet.forEach(({ name, value, options })=>cookieStore.set(name, value, options));
                } catch  {
                // The `setAll` method was called from a Server Component.
                // This can be ignored if you have middleware refreshing
                // user sessions.
                }
            }
        }
    });
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/achievements.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"00ff32cef4a1b29085a86279adc1c450b86af5fdb3":"getAchievements","408894ec0f55d9d296d65584166adc7e19c91f53c4":"deleteAchievement","40fb7b6f29f3aae712bb7539ca76ecc416603b6b3a":"createAchievement","60adcc37b46af0dadaeb82547587dbbdfdaa37f449":"updateAchievement"},"",""] */ __turbopack_context__.s([
    "createAchievement",
    ()=>createAchievement,
    "deleteAchievement",
    ()=>deleteAchievement,
    "getAchievements",
    ()=>getAchievements,
    "updateAchievement",
    ()=>updateAchievement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function getAchievements() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        return [];
    }
    const { data, error } = await supabase.from('career_milestones').select('*').order('year', {
        ascending: false
    }).order('created_at', {
        ascending: false
    });
    if (error) {
        console.error('Error fetching achievements:', error);
        return [];
    }
    return data.map((item)=>({
            ...item,
            // Ensure flat structure matches, though DB has them flat
            // The type definition expects Stats as Record<string, string|number>
            // DB stores JSONB
            stats: item.stats || undefined
        }));
}
async function createAchievement(data) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        throw new Error('Unauthorized');
    }
    // Prepare data for DB
    const dbData = {
        athlete_id: user.id,
        type: data.type,
        level: data.level,
        year: data.year,
        month: data.month,
        title: data.title,
        event: data.event,
        description: data.description,
        location: data.location,
        rank: data.rank,
        points: data.points,
        stats: data.stats || {},
        url: data.url,
        organization: data.organization,
        is_top_ten: false,
        verified: false
    };
    const { error } = await supabase.from('career_milestones').insert(dbData);
    if (error) {
        console.error('Error creating achievement:', error);
        throw new Error('Failed to create achievement');
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/achievements');
    return {
        success: true
    };
}
async function updateAchievement(id, data) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        throw new Error('Unauthorized');
    }
    const dbData = {
        type: data.type,
        level: data.level,
        year: data.year,
        month: data.month,
        title: data.title,
        event: data.event,
        description: data.description,
        location: data.location,
        rank: data.rank,
        points: data.points,
        stats: data.stats || {},
        url: data.url,
        organization: data.organization
    };
    const { error } = await supabase.from('career_milestones').update(dbData).eq('id', id).eq('athlete_id', user.id); // Security check
    if (error) {
        console.error('Error updating achievement:', error);
        throw new Error('Failed to update achievement');
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/achievements');
    return {
        success: true
    };
}
async function deleteAchievement(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        throw new Error('Unauthorized');
    }
    const { error } = await supabase.from('career_milestones').delete().eq('id', id).eq('athlete_id', user.id);
    if (error) {
        console.error('Error deleting achievement:', error);
        throw new Error('Failed to delete achievement');
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/achievements');
    return {
        success: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getAchievements,
    createAchievement,
    updateAchievement,
    deleteAchievement
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAchievements, "00ff32cef4a1b29085a86279adc1c450b86af5fdb3", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createAchievement, "40fb7b6f29f3aae712bb7539ca76ecc416603b6b3a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateAchievement, "60adcc37b46af0dadaeb82547587dbbdfdaa37f449", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteAchievement, "408894ec0f55d9d296d65584166adc7e19c91f53c4", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/dashboard/achievements/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/achievements.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$achievements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/achievements.ts [app-rsc] (ecmascript)");
;
;
;
;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/dashboard/achievements/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/achievements.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "00ff32cef4a1b29085a86279adc1c450b86af5fdb3",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$achievements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAchievements"],
    "408894ec0f55d9d296d65584166adc7e19c91f53c4",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$achievements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteAchievement"],
    "40fb7b6f29f3aae712bb7539ca76ecc416603b6b3a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$achievements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createAchievement"],
    "60adcc37b46af0dadaeb82547587dbbdfdaa37f449",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$achievements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateAchievement"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f2e$next$2d$internal$2f$server$2f$app$2f$dashboard$2f$achievements$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$achievements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/dashboard/achievements/page/actions.js { ACTIONS_MODULE0 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/achievements.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$achievements$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/achievements.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_gemini_antigravity_playground_athlete-forge_apps_web_624f0c8f._.js.map