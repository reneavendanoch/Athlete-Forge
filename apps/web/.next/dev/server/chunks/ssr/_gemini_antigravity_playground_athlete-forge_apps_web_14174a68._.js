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
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/admin/data/mock-financials.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COMMERCE_SYSTEM",
    ()=>COMMERCE_SYSTEM,
    "EXTERNAL_REVENUE_SYSTEM",
    ()=>EXTERNAL_REVENUE_SYSTEM,
    "FINANCIAL_METRICS",
    ()=>FINANCIAL_METRICS,
    "MONTHLY_DATA",
    ()=>MONTHLY_DATA,
    "PLATFORM_BREAKDOWN",
    ()=>PLATFORM_BREAKDOWN,
    "REVENUE_STREAMS",
    ()=>REVENUE_STREAMS,
    "TAX_COMPLIANCE_SYSTEM",
    ()=>TAX_COMPLIANCE_SYSTEM
]);
const FINANCIAL_METRICS = [
    {
        label: "Total Revenue (ARR)",
        value: "$14.2M",
        change: 12.5,
        trend: "up",
        period: "vs last year"
    },
    {
        label: "Net Profit (EBITDA)",
        value: "$3.8M",
        change: 8.2,
        trend: "up",
        period: "vs last quarter"
    },
    {
        label: "Monthly Burn Rate",
        value: "$450k",
        change: -2.1,
        trend: "down",
        period: "vs last month"
    },
    {
        label: "User Churn Rate",
        value: "2.4%",
        change: -0.5,
        trend: "down",
        period: "vs last month"
    },
    {
        label: "LTV / CAC Ratio",
        value: "4.2x",
        change: 0.1,
        trend: "up",
        period: "healthy > 3.0"
    },
    {
        label: "Cash on Hand",
        value: "$8.5M",
        change: 0,
        trend: "neutral",
        period: "Runway: 18 months"
    }
];
const REVENUE_STREAMS = [
    {
        source: "Club Services (SaaS)",
        amount: 850000,
        percentage: 60,
        growth: 15
    },
    {
        source: "Transaction Fees (Transfers)",
        amount: 350000,
        percentage: 25,
        growth: 42
    },
    {
        source: "Scout Class (Premium)",
        amount: 120000,
        percentage: 8,
        growth: 5
    },
    {
        source: "Ad Network",
        amount: 100000,
        percentage: 7,
        growth: 120
    }
];
const MONTHLY_DATA = [
    {
        month: "Jan",
        revenue: 800,
        expenses: 400,
        profit: 400
    },
    {
        month: "Feb",
        revenue: 850,
        expenses: 420,
        profit: 430
    },
    {
        month: "Mar",
        revenue: 920,
        expenses: 450,
        profit: 470
    },
    {
        month: "Apr",
        revenue: 900,
        expenses: 440,
        profit: 460
    },
    {
        month: "May",
        revenue: 1100,
        expenses: 500,
        profit: 600
    },
    {
        month: "Jun",
        revenue: 1250,
        expenses: 550,
        profit: 700
    },
    {
        month: "Jul",
        revenue: 1300,
        expenses: 580,
        profit: 720
    },
    {
        month: "Aug",
        revenue: 1150,
        expenses: 520,
        profit: 630
    },
    {
        month: "Sep",
        revenue: 1400,
        expenses: 600,
        profit: 800
    },
    {
        month: "Oct",
        revenue: 1550,
        expenses: 650,
        profit: 900
    },
    {
        month: "Nov",
        revenue: 1480,
        expenses: 620,
        profit: 860
    },
    {
        month: "Dec (Proj)",
        revenue: 1600,
        expenses: 680,
        profit: 920
    }
];
const EXTERNAL_REVENUE_SYSTEM = [
    {
        label: "Total External MRR",
        value: "$2.4M",
        subValue: "Across 15k Creators",
        trend: "up",
        change: 18.5
    },
    {
        label: "Active Synced Accounts",
        value: "45,230",
        trend: "up",
        change: 12.2
    },
    {
        label: "Platform Diversity",
        value: "8.5",
        subValue: "Avg sources / user",
        trend: "neutral",
        change: 0.5
    }
];
const COMMERCE_SYSTEM = [
    {
        label: "Shop GMV (YTD)",
        value: "$8.1M",
        trend: "up",
        change: 45.2
    },
    {
        label: "Affiliate Conversions",
        value: "125k",
        trend: "up",
        change: 8.4
    },
    {
        label: "Avg Order Value",
        value: "$64.50",
        trend: "down",
        change: -2.1
    }
];
const TAX_COMPLIANCE_SYSTEM = [
    {
        label: "Total Tax Vault Assets",
        value: "$18.5M",
        subValue: "Held in Escrow",
        trend: "up",
        change: 5.4
    },
    {
        label: "Compliance Rate",
        value: "94.2%",
        trend: "up",
        change: 1.1
    },
    {
        label: "Auto-Withholding Users",
        value: "12,405",
        trend: "up",
        change: 22.0
    }
];
const PLATFORM_BREAKDOWN = [
    {
        name: "Patreon",
        value: 45,
        fill: "#FF424D"
    },
    {
        name: "YouTube",
        value: 30,
        fill: "#FF0000"
    },
    {
        name: "OnlyFans",
        value: 15,
        fill: "#00AFF0"
    },
    {
        name: "Twitch",
        value: 10,
        fill: "#9146FF"
    }
];
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-financials.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"00cf4b0d9a30e21741241eb82349c8f125de7c7112":"getAdminFinancials"},"",""] */ __turbopack_context__.s([
    "getAdminFinancials",
    ()=>getAdminFinancials
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$features$2f$admin$2f$data$2f$mock$2d$financials$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/admin/data/mock-financials.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function getAdminFinancials() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    // 1. Fetch real data
    const { data: contracts } = await supabase.from('contracts').select('*');
    const { data: earnings } = await supabase.from('earnings').select('*');
    const { data: expenses } = await supabase.from('expenses').select('*');
    const { data: externalRevenue } = await supabase.from('external_revenue').select('*');
    // cast to any[] to avoid strict type issues with mock client returns
    const safeContracts = contracts || [];
    const safeEarnings = earnings || [];
    const safeExpenses = expenses || [];
    const safeExternal = externalRevenue || [];
    // 2. Calculate Aggregates
    // Total Contract Value (Sum of value_amount)
    const totalContractValue = safeContracts.reduce((sum, c)=>sum + Number(c.value_amount || 0), 0);
    // Monthly External Revenue
    const totalExternalMRR = safeExternal.reduce((sum, e)=>sum + Number(e.monthly_revenue || 0), 0);
    // Total Earnings (Actual Cash Flow)
    const totalEarnings = safeEarnings.reduce((sum, e)=>sum + Number(e.amount || 0), 0);
    // Total Expenses
    const totalExpenses = safeExpenses.reduce((sum, e)=>sum + Number(e.amount || 0), 0);
    // Net Profit
    const netProfit = totalEarnings - totalExpenses;
    // 3. Construct Metrics (Mixing real data with some placeholders for complex un-simulated metrics)
    const metrics = [
        {
            label: "Total Contract Value",
            value: formatCurrency(totalContractValue),
            change: 12.5,
            trend: "up",
            period: "active contracts"
        },
        {
            label: "Net Profit (YTD)",
            value: formatCurrency(netProfit),
            change: 8.2,
            trend: "up",
            period: "earnings - expenses"
        },
        {
            label: "Monthly Burn Rate",
            value: formatCurrency(totalExpenses / 12),
            change: -2.1,
            trend: "down",
            period: "est. monthly"
        },
        {
            label: "Active Athletes",
            value: "1",
            change: 0,
            trend: "neutral",
            period: "simulation mode"
        },
        {
            label: "LTV / CAC Ratio",
            value: "4.2x",
            change: 0.1,
            trend: "up",
            period: "healthy > 3.0"
        },
        {
            label: "Cash on Hand",
            value: formatCurrency(totalEarnings * 0.8),
            change: 0,
            trend: "neutral",
            period: "Runway: 18 months"
        }
    ];
    // 4. Construct External Metrics
    const externalMetrics = [
        {
            label: "Total External MRR",
            value: formatCurrency(totalExternalMRR),
            subValue: `Across ${safeExternal.length} Sources`,
            trend: "up",
            change: 18.5
        },
        {
            label: "Active Synced Accounts",
            value: safeExternal.length.toString(),
            trend: "up",
            change: 12.2
        },
        ...__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$features$2f$admin$2f$data$2f$mock$2d$financials$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EXTERNAL_REVENUE_SYSTEM"].slice(2) // Keep generic platform diversity
    ];
    // 5. Construct Revenue Streams (Detailed breakdown by Contract)
    const activeContracts = safeContracts.filter((c)=>c.status === 'active');
    console.log(`getAdminFinancials: DEBUG - Active Contracts: ${activeContracts.length}`, activeContracts.map((c)=>c.organization));
    // Calculate total for percentage basis (contracts + external + merch)
    const totalRevenueBase = totalContractValue + totalExternalMRR * 12 + 50000;
    console.log(`getAdminFinancials: DEBUG - Total Base: ${totalRevenueBase}, Contracts Value: ${totalContractValue}`);
    const contractStreams = activeContracts.map((c)=>({
            source: c.organization || c.title,
            amount: c.value_amount || 0,
            percentage: totalRevenueBase > 0 ? Math.round((c.value_amount || 0) / totalRevenueBase * 100) : 0,
            growth: 0 // New contracts don't have historical growth yet
        }));
    console.log("getAdminFinancials: DEBUG - Contract Streams:", contractStreams);
    const otherStreams = [
        {
            source: "External Platforms (Aggregated)",
            amount: totalExternalMRR * 12,
            percentage: totalRevenueBase > 0 ? Math.round(totalExternalMRR * 12 / totalRevenueBase * 100) : 0,
            growth: 12
        },
        {
            source: "Merchandise (Proj)",
            amount: 50000,
            percentage: totalRevenueBase > 0 ? Math.round(50000 / totalRevenueBase * 100) : 0,
            growth: 5
        }
    ];
    // Sort by amount desc
    const revenueStreams = [
        ...contractStreams,
        ...otherStreams
    ].sort((a, b)=>b.amount - a.amount);
    console.log("getAdminFinancials: DEBUG - Final Streams:", revenueStreams);
    // 6. Monthly Data (Simulate trend based on totals)
    const monthlyData = generateMonthlyData(totalEarnings, totalExpenses);
    return {
        metrics,
        revenueStreams,
        monthlyData,
        externalMetrics,
        commerceMetrics: __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$features$2f$admin$2f$data$2f$mock$2d$financials$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COMMERCE_SYSTEM"],
        taxMetrics: __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$features$2f$admin$2f$data$2f$mock$2d$financials$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TAX_COMPLIANCE_SYSTEM"],
        platformBreakdown: __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$features$2f$admin$2f$data$2f$mock$2d$financials$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PLATFORM_BREAKDOWN"] // Keep static
    };
}
// Helpers
function formatCurrency(val) {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
    return `$${val.toFixed(0)}`;
}
function generateMonthlyData(totalRevenue, totalExpenses) {
    // Generate a simple curve
    const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
    ];
    const baseRev = totalRevenue / 12;
    const baseExp = totalExpenses / 12;
    return months.map((m)=>({
            month: m,
            revenue: Math.round(baseRev * (0.8 + Math.random() * 0.4)),
            expenses: Math.round(baseExp * (0.9 + Math.random() * 0.2)),
            profit: 0 // calc in UI or disregard
        }));
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getAdminFinancials
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAdminFinancials, "00cf4b0d9a30e21741241eb82349c8f125de7c7112", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/admin/dashboard/financials/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-financials.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$financials$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-financials.ts [app-rsc] (ecmascript)");
;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/admin/dashboard/financials/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-financials.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "00cf4b0d9a30e21741241eb82349c8f125de7c7112",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$financials$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAdminFinancials"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f2e$next$2d$internal$2f$server$2f$app$2f$admin$2f$dashboard$2f$financials$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$financials$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/admin/dashboard/financials/page/actions.js { ACTIONS_MODULE0 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-financials.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$financials$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-financials.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_gemini_antigravity_playground_athlete-forge_apps_web_14174a68._.js.map