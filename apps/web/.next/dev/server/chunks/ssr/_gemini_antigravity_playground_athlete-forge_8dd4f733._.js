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
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/types.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/sport-categories.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.ALL_DISCIPLINES = exports.SPORT_CATEGORIES = void 0;
exports.SPORT_CATEGORIES = {
    STANDARD: {
        id: 'std',
        label: 'Standard Sports',
        disciplines: [
            'Football',
            'Basketball',
            'Tennis',
            'Volleyball',
            'Rugby',
            'Baseball',
            'Table Tennis',
            'Swimming',
            'Athletics'
        ]
    },
    WINTER: {
        id: 'wnt',
        label: 'Winter Sports',
        disciplines: [
            'Alpine Skiing',
            'Freestyle Skiing',
            'Snowboarding',
            'Ice Hockey',
            'Figure Skating',
            'Biathlon',
            'Curling',
            'Ski Jumping'
        ]
    },
    MOTORSPORT: {
        id: 'moto',
        label: 'Motorsport',
        disciplines: [
            'Formula 1',
            'NASCAR',
            'MotoGP',
            'WRC (Rally)',
            'IndyCar',
            'Endurance Racing',
            'Karting',
            'Drag Racing',
            'Drifting',
            'Motocross',
            'Supersteps',
            'Monster Trucks'
        ]
    },
    WATER_MOTOR: {
        id: 'h2o-moto',
        label: 'Water Motorsport',
        disciplines: [
            'F1 Powerboat',
            'Jet Ski Racing',
            'Offshore Powerboat',
            'SailGP',
            'America\'s Cup',
            'Hydroplane'
        ]
    },
    ADAPTIVE: {
        id: 'para',
        label: 'Paralympics & Adaptive',
        disciplines: [
            'Wheelchair Basketball',
            'Para Athletics',
            'Para Swimming',
            'Sitting Volleyball',
            'Wheelchair Rugby',
            'Para Cycling',
            'Boccia',
            'Goalball',
            'Para Ice Hockey',
            'Wheelchair Fencing'
        ]
    },
    EXTREME: {
        id: 'xtrm',
        label: 'Extreme & Action',
        disciplines: [
            'Skateboarding',
            'BMX',
            'Surfing',
            'Parachuting',
            'Base Jumping',
            'Parkour',
            'Rock Climbing'
        ]
    },
    CAR_CULTURE: {
        id: 'car',
        label: 'Automotive Culture',
        disciplines: [
            'Tuning',
            'Low Riders',
            'Custom Builds',
            'Car Meets',
            'Restomod',
            'Stance'
        ]
    }
};
exports.ALL_DISCIPLINES = Object.values(exports.SPORT_CATEGORIES).flatMap((c)=>c.disciplines);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/mock-marketplace-data.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.MARKETPLACE_ATHLETES = void 0;
exports.MARKETPLACE_ATHLETES = [
    {
        id: '1',
        name: 'Sarah Jenkins',
        handle: '@sarah.volleyball',
        sport: 'Volleyball',
        position: 'Outside Hitter',
        avatar: '/sarah-avatar.png',
        coverImage: 'https://images.unsplash.com/photo-1612872087720-48ca45e4c690?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇺🇸',
        countryCode: 'US',
        club: 'Austin Spikes',
        age: 24,
        height: '1.82m',
        weight: '70kg',
        socialFollowers: '1.2M',
        monthlyViewers: '3.4M',
        verified: true,
        brandSponsor: 'Nike',
        ranking: '#12 Global',
        gender: 'Female',
        season: '2024',
        level: 'Pro',
        classification: 'Agility & Reaction'
    },
    {
        id: '2',
        name: 'Marcus Silva',
        handle: '@marcus.striker',
        sport: 'Football',
        position: 'Forward',
        avatar: 'https://i.pravatar.cc/150?u=marcus',
        coverImage: 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e?auto=format&fit=crop&q=80&w=800&h=600',
        flag: '🇧🇷',
        countryCode: 'BR',
        club: 'São Paulo FC',
        age: 21,
        height: '1.78m',
        weight: '75kg',
        socialFollowers: '850K',
        monthlyViewers: '2.1M',
        verified: true,
        brandSponsor: 'Adidas',
        ranking: 'Top Rated',
        gender: 'Male',
        season: '2024',
        level: 'Pro',
        classification: 'Agility & Reaction'
    }
];
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/expanded-mock-data.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.EXPANDED_MARKETPLACE_ATHLETES = void 0;
// Helper generator
const NAMES = [
    "Alex",
    "Jordan",
    "Taylor",
    "Casey",
    "Riley",
    "Jamie",
    "Dakota",
    "Cameron",
    "Sam",
    "Morgan",
    "Reese",
    "Quinn",
    "Aiden",
    "Harper",
    "Evelyn",
    "Jack"
];
const LAST_NAMES = [
    "Smith",
    "Johnson",
    "Williams",
    "Brown",
    "Jones",
    "Garcia",
    "Miller",
    "Davis",
    "Rodriguez",
    "Martinez",
    "Hernandez",
    "Lopez",
    "Gonzalez",
    "Wilson"
];
const COUNTRIES = [
    {
        code: 'US',
        flag: '🇺🇸'
    },
    {
        code: 'GB',
        flag: '🇬🇧'
    },
    {
        code: 'FR',
        flag: '🇫🇷'
    },
    {
        code: 'DE',
        flag: '🇩🇪'
    },
    {
        code: 'BR',
        flag: '🇧🇷'
    },
    {
        code: 'ES',
        flag: '🇪🇸'
    },
    {
        code: 'IT',
        flag: '🇮🇹'
    },
    {
        code: 'JP',
        flag: '🇯🇵'
    },
    {
        code: 'CN',
        flag: '🇨🇳'
    },
    {
        code: 'AU',
        flag: '🇦🇺'
    },
    {
        code: 'KE',
        flag: '🇰🇪'
    },
    {
        code: 'JM',
        flag: '🇯🇲'
    },
    {
        code: 'NL',
        flag: '🇳🇱'
    },
    {
        code: 'SE',
        flag: '🇸🇪'
    },
    {
        code: 'NO',
        flag: '🇳🇴'
    },
    {
        code: 'ZA',
        flag: '🇿🇦'
    }
];
// Deterministic Pseudo-Random Number Generator
function createRNG(seedStr) {
    let seed = parseInt(seedStr, 10) || 0;
    return function() {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
    };
}
function generateAthlete(id, classification, sport, gender) {
    const rng = createRNG(id);
    const fn = NAMES[Math.floor(rng() * NAMES.length)];
    const ln = LAST_NAMES[Math.floor(rng() * LAST_NAMES.length)];
    const country = COUNTRIES[Math.floor(rng() * COUNTRIES.length)];
    // Position/Event specific logic
    let position = 'Professional';
    if (sport === 'Football') position = [
        'Forward',
        'Midfielder',
        'Defender'
    ][Math.floor(rng() * 3)];
    if (sport === 'Basketball') position = [
        'Guard',
        'Forward',
        'Center'
    ][Math.floor(rng() * 3)];
    // Generic fallback
    if (sport === 'Athletics') position = 'Athlete';
    // Sport-specific Leagues & Events
    let league = undefined;
    if (sport === 'Football') league = [
        'Premier League',
        'La Liga',
        'Serie A',
        'MLS'
    ][Math.floor(rng() * 4)];
    if (sport === 'Basketball') league = [
        'NBA',
        'EuroLeague',
        'G-League'
    ][Math.floor(rng() * 3)];
    if (sport === 'Tennis') league = [
        'ATP Tour',
        'WTA Tour'
    ][Math.floor(rng() * 2)];
    if (sport === 'Rugby') league = [
        'Top 14',
        'Premiership',
        'Super Rugby'
    ][Math.floor(rng() * 3)];
    // Tags & Collections
    const tags = [];
    if (rng() > 0.85) tags.push('Red Bull Athlete');
    if (rng() > 0.9) tags.push('Super Athlete');
    if (rng() > 0.9) tags.push('Nike Elite');
    return {
        id,
        name: `${fn} ${ln}`,
        handle: `@${fn.toLowerCase()}${ln.toLowerCase()}`,
        sport,
        position,
        avatar: `https://i.pravatar.cc/150?u=${id}`,
        coverImage: 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e?auto=format&fit=crop&q=80&w=1200',
        flag: country.flag,
        countryCode: country.code,
        age: 18 + Math.floor(rng() * 14),
        height: `${(1.6 + rng() * 0.4).toFixed(2)}m`,
        weight: `${50 + Math.floor(rng() * 60)}kg`,
        socialFollowers: `${(rng() * 4).toFixed(1)}M`,
        monthlyViewers: `${(rng() * 10).toFixed(1)}M`,
        verified: rng() > 0.4,
        brandSponsor: rng() > 0.6 ? [
            'Nike',
            'Adidas',
            'Puma',
            'Under Armour',
            'Red Bull'
        ][Math.floor(rng() * 5)] : undefined,
        ranking: rng() > 0.7 ? `#${Math.floor(rng() * 50)} Global` : undefined,
        gender,
        season: '2024',
        level: rng() > 0.2 ? 'Pro' : 'Amateur',
        classification,
        league,
        tags: tags.length > 0 ? tags : undefined,
        tournaments: rng() > 0.8 ? [
            'Olympics 2024'
        ] : undefined
    };
}
const athletes = [];
let idCounter = 1;
// 1. Aerobic Endurance (Physiological: High VO2Max)
const enduranceSports = [
    'Athletics',
    'Swimming',
    'Athletics',
    'Swimming',
    'Athletics',
    'Swimming'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Aerobic Endurance', enduranceSports[i % enduranceSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
// 2. Anaerobic Power (Physiological: ATP-PCr / Glycolytic)
const powerSports = [
    'Athletics',
    'Athletics',
    'Athletics',
    'Athletics',
    'Freestyle Skiing',
    'Athletics'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Anaerobic Power', powerSports[i % powerSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
// 3. Maximal Strength (Biomechanical: High Static/Force)
const strengthSports = [
    'Athletics',
    'Athletics',
    'Athletics',
    'Athletics',
    'Athletics',
    'Rugby'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Maximal Strength', strengthSports[i % strengthSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
// 4. Agility & Reaction (Biomechanical: Dynamic/Kinematic complexity)
const agilitySports = [
    'Football',
    'Basketball',
    'Tennis',
    'Volleyball',
    'Tennis',
    'Wheelchair Fencing'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Agility & Reaction', agilitySports[i % agilitySports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
// 5. Precision Control (Biomechanical: Low Dynamic, High Balance/Accuracy)
const precisionSports = [
    'Formula 1',
    'MotoGP',
    'Drifting',
    'Alpine Skiing',
    'Snowboarding',
    'Tennis'
];
for(let i = 0; i < 12; i++){
    athletes.push(generateAthlete(String(idCounter++), 'Precision Control', precisionSports[i % precisionSports.length], i % 2 === 0 ? 'Male' : 'Female'));
}
exports.EXPANDED_MARKETPLACE_ATHLETES = athletes;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/global-athlete-db.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.GLOBAL_ATHLETE_DB = void 0;
const FIRST_NAMES = [
    "James",
    "John",
    "Robert",
    "Michael",
    "William",
    "David",
    "Richard",
    "Joseph",
    "Thomas",
    "Charles",
    "Christopher",
    "Daniel",
    "Matthew",
    "Anthony",
    "Donald",
    "Mark",
    "Paul",
    "Steven",
    "Andrew",
    "Kenneth",
    "Olivia",
    "Emma",
    "Ava",
    "Sophia",
    "Isabella",
    "Charlotte",
    "Amelia",
    "Mia",
    "Harper",
    "Evelyn",
    "Abigail",
    "Emily",
    "Ella",
    "Elizabeth",
    "Camila",
    "Luna",
    "Sofia",
    "Avery",
    "Mila",
    "Aria",
    "Mohammed",
    "Ali",
    "Fatima",
    "Zara",
    "Wei",
    "Li",
    "Hiroshi",
    "Yuki",
    "Sven",
    "Lars"
];
const LAST_NAMES = [
    "Smith",
    "Johnson",
    "Williams",
    "Jones",
    "Brown",
    "Davis",
    "Miller",
    "Wilson",
    "Moore",
    "Taylor",
    "Anderson",
    "Thomas",
    "Jackson",
    "White",
    "Harris",
    "Martin",
    "Thompson",
    "Garcia",
    "Martinez",
    "Robinson",
    "Lee",
    "Kim",
    "Chen",
    "Wang",
    "Singh",
    "Patel",
    "Nguyen",
    "Yamamoto",
    "Tanaka",
    "Silva",
    "Santos",
    "Ferrari",
    "Rossi",
    "Müller",
    "Schmidt",
    "Dubois",
    "Moreau",
    "Novak",
    "Ivanov",
    "Popov"
];
const COUNTRIES = [
    {
        code: 'US',
        flag: '🇺🇸'
    },
    {
        code: 'GB',
        flag: '🇬🇧'
    },
    {
        code: 'FR',
        flag: '🇫🇷'
    },
    {
        code: 'DE',
        flag: '🇩🇪'
    },
    {
        code: 'BR',
        flag: '🇧🇷'
    },
    {
        code: 'ES',
        flag: '🇪🇸'
    },
    {
        code: 'IT',
        flag: '🇮🇹'
    },
    {
        code: 'JP',
        flag: '🇯🇵'
    },
    {
        code: 'CN',
        flag: '🇨🇳'
    },
    {
        code: 'AU',
        flag: '🇦🇺'
    },
    {
        code: 'KE',
        flag: '🇰🇪'
    },
    {
        code: 'JM',
        flag: '🇯🇲'
    },
    {
        code: 'NL',
        flag: '🇳🇱'
    },
    {
        code: 'SE',
        flag: '🇸🇪'
    },
    {
        code: 'NO',
        flag: '🇳🇴'
    },
    {
        code: 'ZA',
        flag: '🇿🇦'
    },
    {
        code: 'AR',
        flag: '🇦🇷'
    },
    {
        code: 'IN',
        flag: '🇮🇳'
    },
    {
        code: 'MX',
        flag: '🇲🇽'
    },
    {
        code: 'KR',
        flag: '🇰🇷'
    },
    {
        code: 'NG',
        flag: '🇳🇬'
    },
    {
        code: 'EG',
        flag: '🇪🇬'
    },
    {
        code: 'SA',
        flag: '🇸🇦'
    },
    {
        code: 'AE',
        flag: '🇦🇪'
    }
];
const SPORTS_CONFIG = {
    'Football': {
        positions: [
            'Forward',
            'Midfielder',
            'Defender',
            'Goalkeeper'
        ],
        leagues: [
            'Premier League',
            'La Liga',
            'Serie A',
            'Bundesliga',
            'Ligue 1',
            'MLS',
            'Brasileirão',
            'Saudi Pro League'
        ],
        cover: 'https://images.unsplash.com/photo-1517466787929-bc90951d6dbb?auto=format&fit=crop&q=80&w=1200'
    },
    'Basketball': {
        positions: [
            'Point Guard',
            'Shooting Guard',
            'Small Forward',
            'Power Forward',
            'Center'
        ],
        leagues: [
            'NBA',
            'WNBA',
            'EuroLeague',
            'CBA',
            'NBL'
        ],
        cover: 'https://images.unsplash.com/photo-1546519638-68e109498ee3?auto=format&fit=crop&q=80&w=1200'
    },
    'Tennis': {
        positions: [
            'Singles Specialist',
            'Doubles Specialist',
            'Baseline Aggressor'
        ],
        leagues: [
            'ATP Tour',
            'WTA Tour',
            'ITF Circuit'
        ],
        cover: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=1200'
    },
    'F1': {
        positions: [
            'Driver',
            'Reserve Driver',
            'Academy Driver'
        ],
        leagues: [
            'Formula 1',
            'Formula 2',
            'IndyCar',
            'WEC'
        ],
        cover: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200'
    },
    'Cricket': {
        positions: [
            'Batsman',
            'Bowler (Pace)',
            'Bowler (Spin)',
            'All-Rounder',
            'Wicket-Keeper'
        ],
        leagues: [
            'IPL',
            'The Ashes',
            'Big Bash League',
            'T20 Blast'
        ],
        cover: 'https://images.unsplash.com/photo-1531415074981-d27a83097156?auto=format&fit=crop&q=80&w=1200'
    },
    'Rugby': {
        positions: [
            'Forward',
            'Back',
            'Fly-half',
            'Scrum-half'
        ],
        leagues: [
            'Six Nations',
            'Super Rugby',
            'Top 14',
            'Premiership'
        ],
        cover: 'https://images.unsplash.com/photo-1628891435256-3f71d5e68371?auto=format&fit=crop&q=80&w=1200'
    },
    'eSports': {
        positions: [
            'IGL',
            'Entry Fragger',
            'AWPer',
            'Support',
            'Mid',
            'Carry'
        ],
        leagues: [
            'LEC',
            'LCS',
            'LCK',
            'Valorant Champions Tour',
            'CS Major'
        ],
        cover: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200'
    },
    'MMA': {
        positions: [
            'Striker',
            'Grappler',
            'Wrestler',
            'BJJ Specialist'
        ],
        leagues: [
            'UFC',
            'Bellator',
            'PFL',
            'ONE Championship'
        ],
        cover: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1200'
    },
    'Golf': {
        positions: [
            'Professional',
            'Amateur'
        ],
        leagues: [
            'PGA Tour',
            'LIV Golf',
            'DP World Tour',
            'LPGA'
        ],
        cover: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&q=80&w=1200'
    },
    'Baseball': {
        positions: [
            'Pitcher',
            'Catcher',
            'Infielder',
            'Outfielder'
        ],
        leagues: [
            'MLB',
            'NPB',
            'KBO'
        ],
        cover: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=1200'
    }
};
// ... add more if needed, but this covers "Every Sport" for a mock reasonably well
function createRNG(seedStr) {
    let seed = 0;
    for(let i = 0; i < seedStr.length; i++)seed += seedStr.charCodeAt(i);
    return function() {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
    };
}
function generateGlobalAthlete(id) {
    const rng = createRNG(id);
    // Pick Sport Weighted (Football/Basketball more common)
    const sportKeys = Object.keys(SPORTS_CONFIG);
    const sport = sportKeys[Math.floor(rng() * sportKeys.length)];
    const config = SPORTS_CONFIG[sport];
    const fn = FIRST_NAMES[Math.floor(rng() * FIRST_NAMES.length)];
    const ln = LAST_NAMES[Math.floor(rng() * LAST_NAMES.length)];
    const country = COUNTRIES[Math.floor(rng() * COUNTRIES.length)];
    const gender = rng() > 0.3 ? 'Male' : 'Female'; // Slight bias for male in pro sports stats currently, but close to parity
    return {
        id: `global-${id}`,
        name: `${fn} ${ln}`,
        handle: `@${fn.toLowerCase()}${ln.toLowerCase()}`,
        sport: sport,
        position: config.positions[Math.floor(rng() * config.positions.length)],
        avatar: `https://i.pravatar.cc/150?u=${id}`,
        coverImage: config.cover,
        flag: country.flag,
        countryCode: country.code,
        age: 16 + Math.floor(rng() * 20),
        height: `${(1.6 + rng() * 0.5).toFixed(2)}m`,
        weight: `${50 + Math.floor(rng() * 60)}kg`,
        socialFollowers: `${(rng() * 15).toFixed(1)}M`,
        monthlyViewers: `${(rng() * 30).toFixed(1)}M`,
        verified: rng() > 0.7,
        brandSponsor: rng() > 0.8 ? [
            'Nike',
            'Adidas',
            'Red Bull',
            'Puma',
            'Visa'
        ][Math.floor(rng() * 5)] : undefined,
        ranking: rng() > 0.8 ? `#${Math.floor(rng() * 100)} Global` : undefined,
        gender,
        season: '2025',
        level: rng() > 0.3 ? 'Pro' : 'Semipro',
        classification: 'Agility & Reaction',
        league: config.leagues[Math.floor(rng() * config.leagues.length)],
        team: `Club ${String.fromCharCode(65 + Math.floor(rng() * 26))}${Math.floor(rng() * 100)}`,
        marketValue: Math.floor(rng() * 50000000) + 50000
    };
}
// Generate 500 Athletes
exports.GLOBAL_ATHLETE_DB = Array.from({
    length: 500
}, (_, i)=>generateGlobalAthlete(String(i + 1000)));
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/services/scout-service.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.ScoutService = void 0;
const global_athlete_db_1 = __turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/global-athlete-db.js [app-rsc] (ecmascript)");
const expanded_mock_data_1 = __turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/expanded-mock-data.js [app-rsc] (ecmascript)");
class ScoutService {
    static isValidUUID(id) {
        return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    }
    static getMockAthlete(athleteId) {
        const allMockAthletes = [
            ...expanded_mock_data_1.EXPANDED_MARKETPLACE_ATHLETES,
            ...global_athlete_db_1.GLOBAL_ATHLETE_DB
        ];
        return allMockAthletes.find((a)=>a.id === athleteId);
    }
    /**
     * core business logic for adding a target when in Mock Mode.
     * Persistence (Cookies/AsyncStorage) is handled by the consumer.
     */ static createMockTarget(athleteId, notes = "", existingTargets) {
        // Check if already exists
        if (existingTargets.some((t)=>t.athlete_id === athleteId)) {
            return {
                success: false,
                message: "Athlete is already in your targets."
            };
        }
        const athleteData = this.getMockAthlete(athleteId);
        if (!athleteData) return {
            success: false,
            error: "Athlete not found."
        };
        const newTarget = {
            id: `mock-target-${Date.now()}`,
            athlete_id: athleteId,
            scout_id: "mock-scout-user",
            status: "contacted",
            notes: notes,
            created_at: new Date().toISOString(),
            athlete: {
                id: athleteData.id,
                username: athleteData.handle ? athleteData.handle.replace('@', '') : `user${athleteData.id}`,
                full_name: athleteData.name,
                avatar_url: athleteData.avatar,
                sport: athleteData.sport,
                location: athleteData.countryCode || "Global",
                role: "athlete"
            }
        };
        return {
            success: true,
            message: "Athlete added to targets (Mock).",
            data: newTarget
        };
    }
}
exports.ScoutService = ScoutService;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/index.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __createBinding = /*TURBOPACK member replacement*/ __turbopack_context__.e && /*TURBOPACK member replacement*/ __turbopack_context__.e.__createBinding || (Object.create ? function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = {
            enumerable: true,
            get: function() {
                return m[k];
            }
        };
    }
    Object.defineProperty(o, k2, desc);
} : function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
});
var __exportStar = /*TURBOPACK member replacement*/ __turbopack_context__.e && /*TURBOPACK member replacement*/ __turbopack_context__.e.__exportStar || function(m, exports1) {
    for(var p in m)if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports1, p)) __createBinding(exports1, m, p);
};
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.SHARED_CONSTANT = void 0;
exports.SHARED_CONSTANT = "Hello from Shared Package";
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/types.js [app-rsc] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/sport-categories.js [app-rsc] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/mock-marketplace-data.js [app-rsc] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/expanded-mock-data.js [app-rsc] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/data/global-athlete-db.js [app-rsc] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/services/scout-service.js [app-rsc] (ecmascript)"), exports);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/actions/scout.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"00b86c881ff1fa5c549faee9212786dc021e4681db":"getScoutTargets","400b11e039a0c5fe7eaf0c4d6693d224ccea894ce2":"connectAndMessage","40c5825e1ba9f2d046e9016e61a50fec0cb555786b":"searchAthletes","40fb6a8a6888b6f3710af9fee62fab13b9afeb635c":"removeTarget","6023de3291edd58931513b7dbe800a2bba93e9e9d9":"addToTargets","60e699f99376ca0fe1dc0484989518f11a928d0736":"updateTargetStatus"},"",""] */ __turbopack_context__.s([
    "addToTargets",
    ()=>addToTargets,
    "connectAndMessage",
    ()=>connectAndMessage,
    "getScoutTargets",
    ()=>getScoutTargets,
    "removeTarget",
    ()=>removeTarget,
    "searchAthletes",
    ()=>searchAthletes,
    "updateTargetStatus",
    ()=>updateTargetStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/supabase/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/headers.js [app-rsc] (ecmascript)");
// Shared Package Imports
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$packages$2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/packages/shared/dist/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
;
async function searchAthletes(filters = {}) {
    try {
        const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
        // 1. Fetch Supabase Profiles (Real Data)
        let query = supabase.from("profiles").select(`
                id,
                username,
                full_name,
                sport,
                location,
                avatar_url,
                role
            `).eq("role", filters.role || "athlete");
        if (filters.sport && filters.sport !== "All Sports") {
            query = query.eq("sport", filters.sport);
        }
        if (filters.search) {
            query = query.ilike("full_name", `%${filters.search}%`);
        }
        const { data: profiles, error: pError } = await query;
        let realAthletes = [];
        if (!pError && profiles) {
            const profileIds = profiles.map((p)=>p.id);
            const { data: metrics } = await supabase.from("athlete_metrics").select("*").in("athlete_id", profileIds);
            realAthletes = profiles.map((p)=>{
                const metric = metrics?.find((m)=>m.athlete_id === p.id);
                // Simulate extra data for real profiles for demo purposes
                return {
                    id: p.id,
                    username: p.username,
                    full_name: p.full_name,
                    sport: p.sport,
                    location: p.location,
                    avatar_url: p.avatar_url,
                    role: p.role,
                    metrics: metric ? {
                        total_score: metric.total_score
                    } : null,
                    marketValue: {
                        current: 150000 + Math.random() * 850000,
                        trend: Math.random() * 20 - 5
                    },
                    biometrics: {
                        label: "Sprint Speed",
                        value: "34 km/h",
                        percentile: 85 + Math.random() * 14
                    },
                    contract: {
                        status: Math.random() > 0.5 ? "signed" : "free_agent",
                        expiry: "2025"
                    },
                    league: "Premier League",
                    languages: [
                        "en",
                        "es"
                    ],
                    subscriptionPlan: Math.random() > 0.7 ? "Elite" : "Pro"
                };
            });
        }
        // 2. Filter Mock Data (Expanded + Global DB)
        const allMockAthletes = [
            ...__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$packages$2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["EXPANDED_MARKETPLACE_ATHLETES"],
            ...__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$packages$2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GLOBAL_ATHLETE_DB"]
        ];
        const filteredMock = allMockAthletes.filter((a)=>{
            if (filters.sport && filters.sport !== "All Sports" && a.sport !== filters.sport) return false;
            if (filters.search) {
                const q = filters.search.toLowerCase();
                return a.name.toLowerCase().includes(q) || a.sport && a.sport.toLowerCase().includes(q) || a.league && a.league.toLowerCase().includes(q) || a.handle && a.handle.toLowerCase().includes(q);
            }
            return true;
        }).map((a)=>({
                id: a.id,
                full_name: a.name,
                username: a.handle.replace('@', ''),
                sport: a.sport,
                location: a.countryCode || 'Global',
                avatar_url: a.avatar,
                role: 'athlete',
                metrics: {
                    total_score: Math.floor(60 + Math.random() * 39)
                },
                // mock_data_ref removed to prevent serialization errors
                // Enhanced Mock Data
                marketValue: {
                    current: (a.marketValue || 50000) + Math.random() * 50000,
                    trend: Math.random() * 30 - 10
                },
                biometrics: {
                    label: "Endurance",
                    value: "VO2 Max 65",
                    percentile: 80 + Math.random() * 19
                },
                contract: {
                    status: Math.random() > 0.4 ? "signed" : "free_agent",
                    expiry: "2026"
                },
                league: a.league || (a.sport === 'Football' ? 'La Liga' : 'Pro Circuit'),
                languages: [
                    'en',
                    'fr',
                    'de'
                ].slice(0, 1 + Math.floor(Math.random() * 2)),
                subscriptionPlan: Math.random() > 0.8 ? "Elite" : Math.random() > 0.5 ? "Pro" : "Basic"
            }));
        // 3. Merge Results
        // Prefer Real Athletes first, then filtered mock
        const combined = [
            ...realAthletes,
            ...filteredMock
        ];
        // Sort by score descending
        combined.sort((a, b)=>(b.metrics?.total_score || 0) - (a.metrics?.total_score || 0));
        // Limit for performance if needed, but "Nuclear" asks for everyone.
        return combined.slice(0, 100);
    } catch (err) {
        console.error("Critical Scout API Error:", err);
        return [];
    }
}
async function addToTargets(athleteId, notes) {
    try {
        // 1. Validate if athleteId is a valid UUID (Real vs Mock)
        const isUUID = __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$packages$2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ScoutService"].isValidUUID(athleteId);
        if (!isUUID) {
            // Mock Data - Persist via Cookies
            console.log(`[Mock] Persisting target via cookie for athlete: ${athleteId}`);
            const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
            const existingCookie = cookieStore.get("mock_targets");
            let mockTargets = existingCookie ? JSON.parse(existingCookie.value) : [];
            // Use Shared Service logic to create target object
            const result = __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$packages$2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ScoutService"].createMockTarget(athleteId, notes || "", mockTargets);
            if (!result.success) {
                return {
                    success: false,
                    message: result.message || "Failed to add target."
                };
            }
            // Persistence Layer (Next.js Rule: Cookies stay in Server Action)
            const newTarget = result.data;
            mockTargets.unshift(newTarget);
            cookieStore.set("mock_targets", JSON.stringify(mockTargets), {
                path: '/',
                maxAge: 60 * 60 * 24 * 7
            }); // 7 days
            return {
                success: true,
                message: "Athlete added to targets (Mock)."
            };
        }
        // 2. Real Data - Strict Auth & DB & UUID Validation
        const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("Unauthorized");
        const { error } = await supabase.from("scout_targets").insert({
            scout_id: user.id,
            athlete_id: athleteId,
            status: "contacted",
            notes: notes || ""
        });
        if (error) {
            // Handle unique constraint violation (already targeted)
            if (error.code === '23505') {
                return {
                    success: false,
                    message: "Athlete is already in your targets."
                };
            }
            throw error;
        }
        return {
            success: true,
            message: "Athlete added to targets."
        };
    } catch (error) {
        console.error("Error adding target:", error);
        return {
            success: false,
            error: error.message || "Failed to add target."
        };
    }
}
async function getScoutTargets() {
    try {
        const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
        const { data: { user } } = await supabase.auth.getUser();
        let realTargets = [];
        if (user) {
            const { data: targets, error } = await supabase.from("scout_targets").select(`
                    *,
                    athlete:athlete_id (
                        id,
                        username,
                        full_name,
                        avatar_url,
                        sport,
                        location,
                        role
                    )
                `).order("created_at", {
                ascending: false
            });
            if (!error && targets) {
                realTargets = targets;
            }
        } else {
            console.log("[Mock] No user session found, defaulting to empty real list.");
        }
        // Merge with Mock Cookies
        const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
        const mockCookie = cookieStore.get("mock_targets");
        const mockTargets = mockCookie ? JSON.parse(mockCookie.value) : [];
        return [
            ...mockTargets,
            ...realTargets
        ];
    } catch (error) {
        console.error("Error fetching targets:", error);
        return [];
    }
}
async function updateTargetStatus(targetId, status) {
    try {
        const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
        const { error } = await supabase.from("scout_targets").update({
            status,
            updated_at: new Date().toISOString()
        }).eq("id", targetId);
        if (error) throw error;
        return {
            success: true
        };
    } catch (error) {
        console.error("Error updating target status:", error);
        return {
            success: false,
            error: "Failed to update status"
        };
    }
}
async function removeTarget(targetId) {
    try {
        const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createClient"])();
        const { error } = await supabase.from("scout_targets").delete().eq("id", targetId);
        if (error) throw error;
        return {
            success: true
        };
    } catch (error) {
        console.error("Error removing target:", error);
        return {
            success: false,
            error: "Failed to remove target"
        };
    }
}
async function connectAndMessage(athleteId) {
    try {
        // 1. Add to Targets
        const targetResult = await addToTargets(athleteId, "Initial Connection Request");
        if (!targetResult.success && targetResult.message !== "Athlete is already in your targets.") {
            return {
                success: false,
                error: targetResult.error
            };
        }
        // 2. Create Conversation (Mock)
        // In a real app, this would insert into a 'conversations' table
        const conversationId = `new-conv-${athleteId}-${Date.now()}`;
        return {
            success: true,
            conversationId
        };
    } catch (error) {
        console.error("Error connecting with athlete:", error);
        return {
            success: false,
            error: "Failed to connect."
        };
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    searchAthletes,
    addToTargets,
    getScoutTargets,
    updateTargetStatus,
    removeTarget,
    connectAndMessage
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(searchAthletes, "40c5825e1ba9f2d046e9016e61a50fec0cb555786b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addToTargets, "6023de3291edd58931513b7dbe800a2bba93e9e9d9", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getScoutTargets, "00b86c881ff1fa5c549faee9212786dc021e4681db", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateTargetStatus, "60e699f99376ca0fe1dc0484989518f11a928d0736", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(removeTarget, "40fb6a8a6888b6f3710af9fee62fab13b9afeb635c", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(connectAndMessage, "400b11e039a0c5fe7eaf0c4d6693d224ccea894ce2", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/scout/dashboard/targets/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/actions/scout.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$actions$2f$scout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/actions/scout.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/scout/dashboard/targets/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/actions/scout.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "00b86c881ff1fa5c549faee9212786dc021e4681db",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$actions$2f$scout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getScoutTargets"],
    "400b11e039a0c5fe7eaf0c4d6693d224ccea894ce2",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$actions$2f$scout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["connectAndMessage"],
    "40c5825e1ba9f2d046e9016e61a50fec0cb555786b",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$actions$2f$scout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["searchAthletes"],
    "40fb6a8a6888b6f3710af9fee62fab13b9afeb635c",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$actions$2f$scout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeTarget"],
    "6023de3291edd58931513b7dbe800a2bba93e9e9d9",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$actions$2f$scout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addToTargets"],
    "60e699f99376ca0fe1dc0484989518f11a928d0736",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$actions$2f$scout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateTargetStatus"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f2e$next$2d$internal$2f$server$2f$app$2f$scout$2f$dashboard$2f$targets$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$actions$2f$scout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/scout/dashboard/targets/page/actions.js { ACTIONS_MODULE0 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/actions/scout.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$actions$2f$scout$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/actions/scout.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_gemini_antigravity_playground_athlete-forge_8dd4f733._.js.map