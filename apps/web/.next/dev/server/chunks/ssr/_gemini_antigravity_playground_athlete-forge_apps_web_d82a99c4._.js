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
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/finance/tax-service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_CURRENCY",
    ()=>DEFAULT_CURRENCY,
    "TAX_RATES",
    ()=>TAX_RATES,
    "calculateTax",
    ()=>calculateTax,
    "formatCurrency",
    ()=>formatCurrency,
    "getTaxRate",
    ()=>getTaxRate
]);
const TAX_RATES = {
    'US': {
        rate: 0.30,
        name: 'Income Tax (Est.)'
    },
    'GB': {
        rate: 0.20,
        name: 'VAT / Income'
    },
    'ES': {
        rate: 0.21,
        name: 'IVA'
    },
    'FR': {
        rate: 0.20,
        name: 'TVA'
    },
    'DE': {
        rate: 0.19,
        name: 'MwSt'
    },
    'AE': {
        rate: 0.00,
        name: 'Tax Free'
    },
    'BR': {
        rate: 0.275,
        name: 'Imposto de Renda'
    }
};
const DEFAULT_CURRENCY = {
    'US': 'USD',
    'GB': 'GBP',
    'ES': 'EUR',
    'FR': 'EUR',
    'DE': 'EUR',
    'AE': 'AED',
    'BR': 'BRL'
};
function getTaxRate(countryCode) {
    return TAX_RATES[countryCode] || {
        rate: 0,
        name: 'Unknown'
    };
}
function calculateTax(amount, countryCode) {
    const { rate } = getTaxRate(countryCode);
    return amount * rate;
}
function formatCurrency(amount, currencyCode) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currencyCode,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/external-revenue.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"00b0ee688b3d6fb6e0bee50ee16db434b8794c06ee":"getExternalRevenue","402cb27b268e189010f212b103ecc148b737cc5a7e":"addExternalRevenue","4074be68be882e29c8c3b3faa15549b4540d92b173":"deleteExternalRevenue"},"",""] */ __turbopack_context__.s([
    "addExternalRevenue",
    ()=>addExternalRevenue,
    "deleteExternalRevenue",
    ()=>deleteExternalRevenue,
    "getExternalRevenue",
    ()=>getExternalRevenue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function getExternalRevenue() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];
    const { data, error } = await supabase.from('external_revenue').select('*').order('monthly_revenue', {
        ascending: false
    });
    if (error) console.error('External revenue fetch error:', error);
    return data || [];
}
async function addExternalRevenue(entry) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('external_revenue').insert({
        ...entry,
        athlete_id: user.id,
        platform: entry.platform || 'custom',
        last_synced_at: new Date().toISOString()
    });
    if (error) throw new Error('Failed to add external revenue');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
async function deleteExternalRevenue(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('external_revenue').delete().eq('id', id).eq('athlete_id', user.id);
    if (error) throw new Error('Failed to delete external revenue');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getExternalRevenue,
    addExternalRevenue,
    deleteExternalRevenue
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getExternalRevenue, "00b0ee688b3d6fb6e0bee50ee16db434b8794c06ee", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addExternalRevenue, "402cb27b268e189010f212b103ecc148b737cc5a7e", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteExternalRevenue, "4074be68be882e29c8c3b3faa15549b4540d92b173", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/merch.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"00dc9f11809136499c04d0aed44b694bfbd67f385c":"getMerchProducts","40e5d8f4c6eae6b13e84a0ea5258af5b24f93f9da6":"upsertMerchProduct","40e942ff8bb09c3cbadc19b39da72b5557023fd7ca":"deleteMerchProduct"},"",""] */ __turbopack_context__.s([
    "deleteMerchProduct",
    ()=>deleteMerchProduct,
    "getMerchProducts",
    ()=>getMerchProducts,
    "upsertMerchProduct",
    ()=>upsertMerchProduct
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function getMerchProducts() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];
    const { data } = await supabase.from('merch_products').select('*').order('monthly_revenue', {
        ascending: false
    });
    return data || [];
}
async function upsertMerchProduct(product) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('merch_products').upsert({
        ...product,
        athlete_id: user.id
    });
    if (error) throw new Error('Failed to save merch product');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
async function deleteMerchProduct(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('merch_products').delete().eq('id', id);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getMerchProducts,
    upsertMerchProduct,
    deleteMerchProduct
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getMerchProducts, "00dc9f11809136499c04d0aed44b694bfbd67f385c", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(upsertMerchProduct, "40e5d8f4c6eae6b13e84a0ea5258af5b24f93f9da6", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteMerchProduct, "40e942ff8bb09c3cbadc19b39da72b5557023fd7ca", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/finance.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"000b6ec7b10d3657466da2e18b5bfead527af07521":"getRevenue","001063290355524aedff6ae4883f98887eb28956e2":"getFinancialSummary","00c7c69291906e759d828315990a477f16dff865e1":"getMonthlyHistory","00df31164b899bb7a8dab06102d891ee13c2fc8f16":"getExpenses","00f1457a227d11b0d6e69163b745d83b28e31c945a":"getFinancialSettings","4052e36638f5a34a137fb756fd9e8fe686c70d9f4f":"updateFinancialSettings","4058007a231055f57b5f73dc38608b3eccc7fab2e2":"addExpense","40bceac7148956f877e5c44a1a926815378106117e":"deleteExpense"},"",""] */ __turbopack_context__.s([
    "addExpense",
    ()=>addExpense,
    "deleteExpense",
    ()=>deleteExpense,
    "getExpenses",
    ()=>getExpenses,
    "getFinancialSettings",
    ()=>getFinancialSettings,
    "getFinancialSummary",
    ()=>getFinancialSummary,
    "getMonthlyHistory",
    ()=>getMonthlyHistory,
    "getRevenue",
    ()=>getRevenue,
    "updateFinancialSettings",
    ()=>updateFinancialSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$finance$2f$tax$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/finance/tax-service.ts [app-rsc] (ecmascript)");
// --- Financial Summary (EBITDA + Tax Logic) ---
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$external$2d$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/external-revenue.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$merch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/merch.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
;
async function getFinancialSettings() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return {
        tax_residence: 'US',
        currency: 'USD'
    };
    const { data, error } = await supabase.from('financial_settings').select('*').eq('athlete_id', user.id).single();
    if (!data || error) {
        // Return default if not set
        return {
            tax_residence: 'US',
            currency: 'USD'
        };
    }
    return data;
}
async function updateFinancialSettings(settings) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('financial_settings').upsert({
        athlete_id: user.id,
        ...settings,
        updated_at: new Date().toISOString()
    });
    if (error) throw new Error('Failed to update settings');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
async function getExpenses() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];
    const { data, error } = await supabase.from('expenses').select('*').order('created_at', {
        ascending: false
    });
    if (error) {
        console.error('Error fetching expenses:', error);
        return [];
    }
    return data;
}
async function addExpense(data) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    // Auto-calculate tax (mock logic: if deductible, we might track saved tax, but for expenses usually we track PAID tax)
    // For simplicity: If we are paying, let's assume the entered amount implies a tax portion or addition.
    // Let's assume input is Gross. We calculate tax portion for display.
    const settings = await getFinancialSettings();
    const taxAmount = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$finance$2f$tax$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["calculateTax"])(Number(data.amount), settings.tax_residence);
    const { error } = await supabase.from('expenses').insert({
        ...data,
        athlete_id: user.id,
        tax_amount: taxAmount,
        tax_deductible: true // Default to true for business expenses
    });
    if (error) {
        console.error('Error adding expense:', error);
        throw new Error('Failed to add expense');
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
async function deleteExpense(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('expenses').delete().eq('id', id).eq('athlete_id', user.id);
    if (error) {
        console.error('Error deleting expense:', error);
        throw new Error('Failed to delete expense');
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
async function getRevenue() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];
    const { data, error } = await supabase.from('earnings').select('*').order('date', {
        ascending: false
    });
    if (error) {
        console.error('Error fetching revenue:', error);
        return [];
    }
    return data;
}
;
;
async function getFinancialSummary() {
    const expenses = await getExpenses();
    const settings = await getFinancialSettings();
    // Fetch all revenue streams
    const { data: contracts } = await (await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])()).from('contracts').select('*').eq('status', 'active');
    const externalSources = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$external$2d$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getExternalRevenue"])();
    const merchProducts = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$merch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMerchProducts"])();
    const safeContracts = contracts || [];
    // 1. Calculate Revenue Breakdown
    const externalRevenue = externalSources.reduce((sum, s)=>sum + (s.monthly_revenue || 0), 0);
    const merchRevenue = merchProducts.reduce((sum, p)=>sum + (p.monthly_revenue || 0), 0);
    const internalFanRevenue = 1500; // Mock base for internal subscriptions
    // Amortize Contract Value (Simple Monthly Calc)
    const contractsRevenue = safeContracts.reduce((sum, c)=>{
        const val = c.value_amount || 0;
        const start = c.start_date ? new Date(c.start_date) : new Date();
        const end = c.end_date ? new Date(c.end_date) : new Date(new Date().setFullYear(new Date().getFullYear() + 1));
        // Calculate months duration
        const months = Math.max(1, (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()));
        return sum + val / months;
    }, 0);
    const totalMonthlyRevenue = internalFanRevenue + externalRevenue + merchRevenue + contractsRevenue;
    // 2. Burn Rate
    const monthlyBurn = expenses.reduce((acc, exp)=>{
        if (exp.frequency === 'monthly') return acc + Number(exp.amount);
        if (exp.frequency === 'yearly') return acc + Number(exp.amount) / 12;
        return acc;
    }, 0);
    // 3. Tax Calculation
    const ebitda = totalMonthlyRevenue - monthlyBurn;
    const estimatedTaxRate = __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$finance$2f$tax$2d$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TAX_RATES"][settings.tax_residence]?.rate || 0;
    const estimatedMonthlyTax = Math.max(0, ebitda * estimatedTaxRate);
    const netIncome = ebitda - estimatedMonthlyTax;
    return {
        monthlyBurn,
        totalMonthlyRevenue,
        ebitda,
        netIncome,
        estimatedMonthlyTax,
        expenseCount: expenses.length,
        settings,
        incomeDistribution: [
            {
                name: 'Professional Contracts',
                value: contractsRevenue,
                color: '#22c55e'
            },
            {
                name: 'Fan Subscriptions',
                value: internalFanRevenue,
                color: '#4f46e5'
            },
            {
                name: 'External Platforms',
                value: externalRevenue,
                color: '#f59e0b'
            },
            {
                name: 'Merch & Affiliates',
                value: merchRevenue,
                color: '#ec4899'
            } // Pink
        ].filter((d)=>d.value > 0)
    };
}
async function getMonthlyHistory() {
    // In a real app, this would perform a SQL aggregation over the 'earnings' and 'expenses' tables
    // grouped by month for the last 6 months.
    // For this demo, we will generate a realistic trend based on the current run rate.
    const settings = await getFinancialSettings();
    const currency = settings.currency || 'USD';
    // Generate last 6 months
    const months = [];
    for(let i = 5; i >= 0; i--){
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const name = d.toLocaleString('default', {
            month: 'short'
        });
        // Random variance to make it look real
        const variance = Math.random() * 0.2 - 0.1; // +/- 10%
        // Base values (normally would query DB)
        const baseRevenue = 4250 * (1 + variance * 0.5);
        const baseExpenses = 1800 * (1 + variance);
        months.push({
            name,
            revenue: Math.round(baseRevenue),
            expenses: Math.round(baseExpenses),
            profit: Math.round(baseRevenue - baseExpenses)
        });
    }
    return months;
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getFinancialSettings,
    updateFinancialSettings,
    getExpenses,
    addExpense,
    deleteExpense,
    getRevenue,
    getFinancialSummary,
    getMonthlyHistory
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getFinancialSettings, "00f1457a227d11b0d6e69163b745d83b28e31c945a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateFinancialSettings, "4052e36638f5a34a137fb756fd9e8fe686c70d9f4f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getExpenses, "00df31164b899bb7a8dab06102d891ee13c2fc8f16", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addExpense, "4058007a231055f57b5f73dc38608b3eccc7fab2e2", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteExpense, "40bceac7148956f877e5c44a1a926815378106117e", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getRevenue, "000b6ec7b10d3657466da2e18b5bfead527af07521", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getFinancialSummary, "001063290355524aedff6ae4883f98887eb28956e2", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getMonthlyHistory, "00c7c69291906e759d828315990a477f16dff865e1", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/wealth.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"000ffb1cbcd159cc94726fbea56bb3370a56b8c2d9":"getWealthSummary","003f281a4b7d8cde3c5a99d37b599d25f3c503fc12":"getLiabilities","0069afe7957b49f2607c0f3688825e64e0ba20a54a":"getAssets","4019617290b8b2b4dfa03d4f888be6950adc9a8f92":"deleteLiability","405d30b1d996cb5ab9167b30cbcda6143e486757dd":"addAsset","40a6e2fe2079e9ea4f8b50b23257b952ea8855fbd8":"deleteAsset","40ec89dc610008947970cc3516228b08bf9fb2880b":"addLiability"},"",""] */ __turbopack_context__.s([
    "addAsset",
    ()=>addAsset,
    "addLiability",
    ()=>addLiability,
    "deleteAsset",
    ()=>deleteAsset,
    "deleteLiability",
    ()=>deleteLiability,
    "getAssets",
    ()=>getAssets,
    "getLiabilities",
    ()=>getLiabilities,
    "getWealthSummary",
    ()=>getWealthSummary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function getAssets() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];
    const { data, error } = await supabase.from('assets').select('*').order('value', {
        ascending: false
    });
    if (error) console.error('Assets fetch error:', error);
    return data || [];
}
async function getLiabilities() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];
    const { data, error } = await supabase.from('liabilities').select('*').order('amount', {
        ascending: false
    });
    if (error) console.error('Liabilities fetch error:', error);
    return data || [];
}
async function addAsset(asset) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('assets').insert({
        ...asset,
        athlete_id: user.id
    });
    if (error) throw new Error('Failed to add asset');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
async function deleteAsset(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('assets').delete().eq('id', id).eq('athlete_id', user.id);
    if (error) throw new Error('Failed to delete asset');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
async function addLiability(liability) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('liabilities').insert({
        ...liability,
        athlete_id: user.id
    });
    if (error) throw new Error('Failed to add liability');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
async function deleteLiability(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('liabilities').delete().eq('id', id).eq('athlete_id', user.id);
    if (error) throw new Error('Failed to delete liability');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
async function getWealthSummary() {
    const assets = await getAssets();
    const liabilities = await getLiabilities();
    const totalAssets = assets.reduce((acc, a)=>acc + Number(a.value), 0);
    const totalLiabilities = liabilities.reduce((acc, l)=>acc + Number(l.amount), 0);
    const netWorth = totalAssets - totalLiabilities;
    // Calculate Asset Allocation
    const allocation = assets.reduce((acc, a)=>{
        acc[a.type] = (acc[a.type] || 0) + Number(a.value);
        return acc;
    }, {});
    return {
        totalAssets,
        totalLiabilities,
        netWorth,
        allocation,
        assetCount: assets.length,
        liabilityCount: liabilities.length
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getAssets,
    getLiabilities,
    addAsset,
    deleteAsset,
    addLiability,
    deleteLiability,
    getWealthSummary
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAssets, "0069afe7957b49f2607c0f3688825e64e0ba20a54a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getLiabilities, "003f281a4b7d8cde3c5a99d37b599d25f3c503fc12", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addAsset, "405d30b1d996cb5ab9167b30cbcda6143e486757dd", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteAsset, "40a6e2fe2079e9ea4f8b50b23257b952ea8855fbd8", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addLiability, "40ec89dc610008947970cc3516228b08bf9fb2880b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteLiability, "4019617290b8b2b4dfa03d4f888be6950adc9a8f92", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getWealthSummary, "000ffb1cbcd159cc94726fbea56bb3370a56b8c2d9", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/revenue.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"008ece908aef38c80db014a344a53c0d0d5221d6fb":"getTiers","403a6c9c4af26940849b198bdba9e972d093a73b81":"deleteTier","409fe85f5a290fe251d85fe967f68680db1c3c06e3":"upsertTier"},"",""] */ __turbopack_context__.s([
    "deleteTier",
    ()=>deleteTier,
    "getTiers",
    ()=>getTiers,
    "upsertTier",
    ()=>upsertTier
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function getTiers() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];
    const { data, error } = await supabase.from('subscription_tiers').select('*').order('price', {
        ascending: true
    });
    if (error) console.error('Tiers fetch error:', error);
    return data || [];
}
async function upsertTier(tier) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const payload = {
        ...tier,
        athlete_id: user.id
    };
    // If id is generic/temp (like 'new'), remove it to let DB generate UUID
    if (payload.id && payload.id.length < 10) {
        delete payload.id;
    }
    const { error } = await supabase.from('subscription_tiers').upsert(payload).select();
    if (error) throw new Error('Failed to save tier');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance'); // or wherever this is used
    return {
        success: true
    };
}
async function deleteTier(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');
    const { error } = await supabase.from('subscription_tiers').delete().eq('id', id).eq('athlete_id', user.id);
    if (error) throw new Error('Failed to delete tier');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finance');
    return {
        success: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getTiers,
    upsertTier,
    deleteTier
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTiers, "008ece908aef38c80db014a344a53c0d0d5221d6fb", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(upsertTier, "409fe85f5a290fe251d85fe967f68680db1c3c06e3", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteTier, "403a6c9c4af26940849b198bdba9e972d093a73b81", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/contracts.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"0021404968991371cf6c73b76786b94f2e3160df8d":"getContracts","401148ec2a61c5fc33fa203c4fee3ab5c338d06a41":"addContract","40e87ce5bdd42ec4502885ac7c0935dae86a7b46b1":"deleteContract"},"",""] */ __turbopack_context__.s([
    "addContract",
    ()=>addContract,
    "deleteContract",
    ()=>deleteContract,
    "getContracts",
    ()=>getContracts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function getContracts() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        console.log('getContracts: No user found');
        return [];
    }
    console.log('getContracts: Fetching for user', user.id);
    const { data, error } = await supabase.from('contracts').select('*').eq('athlete_id', user.id).order('start_date', {
        ascending: false
    });
    if (error) {
        console.error('getContracts: DB Error', error);
        return [];
    }
    console.log('getContracts: Found records:', data?.length);
    return data;
}
async function addContract(formData) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return {
        error: 'Unauthorized'
    };
    const title = formData.get('title');
    const organization = formData.get('organization');
    const type = formData.get('type');
    const start_date = formData.get('start_date');
    const end_date = formData.get('end_date') || null;
    const value_amount = parseFloat(formData.get('value_amount')) || 0;
    const currency = formData.get('currency');
    const status = formData.get('status');
    // 2. Mock File Upload Handling 
    const file = formData.get('file');
    let file_url = null;
    if (file && file instanceof File && file.size > 0) {
        // In a real app, upload to storage bucket here
        console.log(`Processing contract PDF: ${file.name}`);
        file_url = `https://vault.athlete-forge.com/contracts/${file.name}`;
    }
    const { error } = await supabase.from('contracts').insert({
        athlete_id: user.id,
        title,
        organization,
        type,
        start_date,
        end_date,
        value_amount,
        currency,
        status,
        file_url
    });
    if (error) {
        console.error('Error adding contract:', error);
        return {
            error: 'Failed to add contract'
        };
    }
    // 3. Sync to Calendar (Smart Extraction Result)
    const eventsToSync = [];
    // Start Date Event
    if (start_date) {
        eventsToSync.push({
            athlete_id: user.id,
            title: `Contract Start: ${organization}`,
            type: "milestone",
            start_time: new Date(start_date).toISOString(),
            end_time: new Date(new Date(start_date).setHours(23, 59, 0)).toISOString(),
            location: "Office",
            status: "confirmed"
        });
    }
    // Renewal/Expiry Event
    if (end_date) {
        eventsToSync.push({
            athlete_id: user.id,
            title: `Contract Renewal: ${organization}`,
            type: "deadline",
            start_time: new Date(end_date).toISOString(),
            end_time: new Date(new Date(end_date).setHours(23, 59, 0)).toISOString(),
            location: "Office",
            status: "upcoming"
        });
    }
    if (eventsToSync.length > 0) {
        try {
            await supabase.from('schedule_events').insert(eventsToSync);
            console.log(`Synced ${eventsToSync.length} events to calendar`);
        } catch (e) {
            console.error("Failed to sync calendar events", e);
        }
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/contracts');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/calendar');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/subscriptions'); // Financials Page
    return {
        success: true
    };
}
async function deleteContract(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { error } = await supabase.from('contracts').delete().eq('id', id);
    if (error) {
        return {
            error: 'Failed to delete'
        };
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/contracts');
    return {
        success: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getContracts,
    addContract,
    deleteContract
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getContracts, "0021404968991371cf6c73b76786b94f2e3160df8d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addContract, "401148ec2a61c5fc33fa203c4fee3ab5c338d06a41", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteContract, "40e87ce5bdd42ec4502885ac7c0935dae86a7b46b1", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/seed-pro-data.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"0002435bd165932c2f2fe4681d8bd6c35b37d00744":"seedProCareer"},"",""] */ __turbopack_context__.s([
    "seedProCareer",
    ()=>seedProCareer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function seedProCareer() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return {
        error: 'Unauthorized'
    };
    const userId = user.id;
    // 1. Create High Value Professional Contract
    const proContract = {
        athlete_id: userId,
        title: "Senior Squad Agreement 2024-2028",
        organization: "Apex FC",
        type: "professional",
        start_date: "2024-07-01",
        end_date: "2028-06-30",
        value_amount: 12500000,
        currency: "EUR",
        status: "active",
        file_url: null // No real file yet
    };
    console.log("Seeding Contracts...");
    const { data: contractData, error: contractError } = await supabase.from('contracts').insert(proContract).select().single();
    if (contractError) {
        console.error("Seed Contract Error", contractError);
        return {
            error: `Failed to create contract: ${contractError.message}`
        };
    }
    // 2. Create Top Sponsorship
    const sponsorContract = {
        athlete_id: userId,
        title: "Global Brand Ambassador",
        organization: "Velocity Sportswear",
        type: "sponsorship",
        start_date: "2024-01-01",
        end_date: "2026-12-31",
        value_amount: 1200000,
        currency: "EUR",
        status: "active"
    };
    const { error: sponsorError } = await supabase.from('contracts').insert(sponsorContract);
    if (sponsorError) console.error("Sponsor Insert Error:", sponsorError);
    // 3. Create Earnings Data (Monthly Salary Recurrence)
    // Generate payments for last 6 months
    const earnings = [];
    const monthlySalary = 12500000 / 12; // ~1.04M
    const monthlySponsor = 1200000 / 12; // 100k
    // ... (loop code unchanged)
    for(let i = 0; i < 6; i++){
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        date.setDate(25); // Paid on 25th
        // Ensure date is valid for insert
        const dateStr = date.toISOString().split('T')[0];
        earnings.push({
            athlete_id: userId,
            amount: monthlySalary,
            category: 'salary',
            source: 'Apex FC',
            date: dateStr,
            status: 'paid',
            currency: 'EUR'
        });
        earnings.push({
            athlete_id: userId,
            amount: monthlySponsor,
            category: 'sponsorship',
            source: 'Velocity Sportswear',
            date: dateStr,
            status: 'paid',
            currency: 'EUR'
        });
    }
    try {
        console.log("Seeding Earnings...");
        const { error: earningsError } = await supabase.from('earnings').insert(earnings);
        if (earningsError) console.error("Earnings Insert Error:", earningsError);
    } catch (e) {
        console.error("Seed Earnings Error (Likely missing 'earnings' table)", e);
    }
    // 4. Create "Data Around It" - Schedule
    const nextMatch = {
        athlete_id: userId,
        title: "Apex FC vs. Real Madrid",
        type: "match",
        start_time: new Date(Date.now() + 86400000 * 3).toISOString(),
        end_time: new Date(Date.now() + 86400000 * 3 + 7200000).toISOString(),
        location: "Apex Stadium",
        status: "upcoming"
    };
    try {
        console.log("Seeding Schedule...");
        const { error: scheduleError } = await supabase.from('schedule_events').insert(nextMatch);
        if (scheduleError) console.error("Schedule Insert Error:", scheduleError);
    } catch (e) {
        console.error("Seed Schedule Error (Likely missing table)", e);
    }
    // 5. Seed Expenses
    const expenses = [
        {
            athlete_id: userId,
            name: "Whoop Membership",
            amount: 30.00,
            currency: 'USD',
            frequency: 'monthly',
            category: 'Training'
        },
        {
            athlete_id: userId,
            name: "Spotify Premium",
            amount: 12.99,
            currency: 'USD',
            frequency: 'monthly',
            category: 'Software'
        },
        {
            athlete_id: userId,
            name: "Nutritionist Retainer",
            amount: 500.00,
            currency: 'USD',
            frequency: 'monthly',
            category: 'Health'
        }
    ];
    await supabase.from('expenses').insert(expenses);
    // 6. Seed External Revenue
    const externalRevenue = [
        {
            athlete_id: userId,
            platform: 'patreon',
            platform_name: 'Patreon',
            monthly_revenue: 1250.00,
            subscriber_count: 245,
            status: 'active'
        },
        {
            athlete_id: userId,
            platform: 'youtube',
            platform_name: 'YouTube Members',
            monthly_revenue: 450.00,
            subscriber_count: 8900,
            status: 'active'
        }
    ];
    await supabase.from('external_revenue').insert(externalRevenue);
    // 7. Seed Merch
    const merch = [
        {
            athlete_id: userId,
            name: 'Signature Training Tee',
            type: 'physical_product',
            store_name: 'Shopify',
            monthly_revenue: 850.00,
            sales_count: 24
        },
        {
            athlete_id: userId,
            name: 'Whoop Strap 4.0',
            type: 'affiliate_link',
            store_name: 'Whoop',
            monthly_revenue: 120.00,
            clicks: 450,
            commission_rate: 10
        }
    ];
    await supabase.from('merch_products').insert(merch);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/contracts');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/dashboard/finances');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])('/admin/dashboard/financials');
    console.log("Seed Completed Successfully");
    return {
        success: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    seedProCareer
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(seedProCareer, "0002435bd165932c2f2fe4681d8bd6c35b37d00744", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/dashboard/subscriptions/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/finance.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/wealth.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE2 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/revenue.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE3 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/external-revenue.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE4 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/merch.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE5 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/contracts.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE6 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/seed-pro-data.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$finance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/finance.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/wealth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/revenue.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$external$2d$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/external-revenue.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$merch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/merch.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$contracts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/contracts.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$seed$2d$pro$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/seed-pro-data.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/dashboard/subscriptions/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/finance.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/wealth.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE2 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/revenue.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE3 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/external-revenue.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE4 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/merch.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE5 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/contracts.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE6 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/seed-pro-data.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "0002435bd165932c2f2fe4681d8bd6c35b37d00744",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$seed$2d$pro$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["seedProCareer"],
    "000ffb1cbcd159cc94726fbea56bb3370a56b8c2d9",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getWealthSummary"],
    "001063290355524aedff6ae4883f98887eb28956e2",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$finance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getFinancialSummary"],
    "0021404968991371cf6c73b76786b94f2e3160df8d",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$contracts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getContracts"],
    "003f281a4b7d8cde3c5a99d37b599d25f3c503fc12",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLiabilities"],
    "0069afe7957b49f2607c0f3688825e64e0ba20a54a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAssets"],
    "008ece908aef38c80db014a344a53c0d0d5221d6fb",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTiers"],
    "00b0ee688b3d6fb6e0bee50ee16db434b8794c06ee",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$external$2d$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getExternalRevenue"],
    "00c7c69291906e759d828315990a477f16dff865e1",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$finance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMonthlyHistory"],
    "00dc9f11809136499c04d0aed44b694bfbd67f385c",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$merch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMerchProducts"],
    "00df31164b899bb7a8dab06102d891ee13c2fc8f16",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$finance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getExpenses"],
    "401148ec2a61c5fc33fa203c4fee3ab5c338d06a41",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$contracts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addContract"],
    "4019617290b8b2b4dfa03d4f888be6950adc9a8f92",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteLiability"],
    "402cb27b268e189010f212b103ecc148b737cc5a7e",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$external$2d$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addExternalRevenue"],
    "403a6c9c4af26940849b198bdba9e972d093a73b81",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteTier"],
    "4052e36638f5a34a137fb756fd9e8fe686c70d9f4f",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$finance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateFinancialSettings"],
    "4058007a231055f57b5f73dc38608b3eccc7fab2e2",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$finance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addExpense"],
    "405d30b1d996cb5ab9167b30cbcda6143e486757dd",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addAsset"],
    "4074be68be882e29c8c3b3faa15549b4540d92b173",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$external$2d$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteExternalRevenue"],
    "409fe85f5a290fe251d85fe967f68680db1c3c06e3",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["upsertTier"],
    "40a6e2fe2079e9ea4f8b50b23257b952ea8855fbd8",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteAsset"],
    "40bceac7148956f877e5c44a1a926815378106117e",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$finance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteExpense"],
    "40e5d8f4c6eae6b13e84a0ea5258af5b24f93f9da6",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$merch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["upsertMerchProduct"],
    "40e87ce5bdd42ec4502885ac7c0935dae86a7b46b1",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$contracts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteContract"],
    "40e942ff8bb09c3cbadc19b39da72b5557023fd7ca",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$merch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteMerchProduct"],
    "40ec89dc610008947970cc3516228b08bf9fb2880b",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addLiability"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f2e$next$2d$internal$2f$server$2f$app$2f$dashboard$2f$subscriptions$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$finance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE1__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE2__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE3__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$external$2d$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE4__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$merch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE5__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$contracts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE6__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$seed$2d$pro$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/dashboard/subscriptions/page/actions.js { ACTIONS_MODULE0 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/finance.ts [app-rsc] (ecmascript)", ACTIONS_MODULE1 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/wealth.ts [app-rsc] (ecmascript)", ACTIONS_MODULE2 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/revenue.ts [app-rsc] (ecmascript)", ACTIONS_MODULE3 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/external-revenue.ts [app-rsc] (ecmascript)", ACTIONS_MODULE4 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/merch.ts [app-rsc] (ecmascript)", ACTIONS_MODULE5 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/contracts.ts [app-rsc] (ecmascript)", ACTIONS_MODULE6 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/seed-pro-data.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$finance$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/finance.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$wealth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/wealth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/revenue.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$external$2d$revenue$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/external-revenue.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$merch$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/merch.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$contracts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/contracts.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$seed$2d$pro$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/seed-pro-data.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_gemini_antigravity_playground_athlete-forge_apps_web_d82a99c4._.js.map