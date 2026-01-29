(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/athlete/data/mock-finance-transactions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOCK_FINANCE_SUMMARY",
    ()=>MOCK_FINANCE_SUMMARY,
    "MOCK_TRANSACTIONS",
    ()=>MOCK_TRANSACTIONS
]);
const MOCK_TRANSACTIONS = [
    {
        id: "tx-1",
        type: "salary",
        amount: 3750,
        source: "San Diego Mojo",
        date: "2024-12-15T00:00:00Z",
        status: "cleared",
        description: "Bi-weekly Salary Payment"
    },
    {
        id: "tx-2",
        type: "donation",
        amount: 500,
        source: "Michael R.",
        date: "2024-12-14T15:30:00Z",
        status: "cleared",
        description: "Dream Fund: Road to Nationals"
    },
    {
        id: "tx-3",
        type: "subscription",
        amount: 14.99,
        source: "New Subscriber",
        date: "2024-12-14T10:00:00Z",
        status: "pending",
        description: "Tier: Inner Circle"
    },
    {
        id: "tx-4",
        type: "sponsorship",
        amount: 2500,
        source: "Nike",
        date: "2024-12-01T00:00:00Z",
        status: "cleared",
        description: "Q4 Performance Bonus"
    },
    {
        id: "tx-5",
        type: "donation",
        amount: 100,
        source: "Jessica W.",
        date: "2024-12-12T14:30:00Z",
        status: "cleared",
        description: "Dream Fund: Road to Nationals"
    },
    {
        id: "tx-6",
        type: "merch",
        amount: 45.00,
        source: "Shop Sale",
        date: "2024-12-11T09:15:00Z",
        status: "cleared",
        description: "Signed Jersey x1"
    }
];
const MOCK_FINANCE_SUMMARY = {
    totalBalance: 12450.50,
    monthlyRecurring: 8900.00,
    pendingPayouts: 364.99,
    incomeBreakdown: {
        salary: 60,
        sponsorship: 25,
        subscription: 10,
        donation: 4,
        merch: 1
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/athlete/data/social-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BRAND_COLORS",
    ()=>BRAND_COLORS,
    "ICON_MAP",
    ()=>ICON_MAP,
    "MOCK_STORIES",
    ()=>MOCK_STORIES
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$instagram$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Instagram$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/instagram.js [app-client] (ecmascript) <export default as Instagram>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitter$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/twitter.js [app-client] (ecmascript) <export default as Twitter>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/linkedin.js [app-client] (ecmascript) <export default as Linkedin>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$youtube$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Youtube$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/youtube.js [app-client] (ecmascript) <export default as Youtube>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitch$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/twitch.js [app-client] (ecmascript) <export default as Twitch>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$facebook$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Facebook$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/facebook.js [app-client] (ecmascript) <export default as Facebook>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ghost$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ghost$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/ghost.js [app-client] (ecmascript) <export default as Ghost>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-client] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pin$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/pin.js [app-client] (ecmascript) <export default as Pin>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/message-square.js [app-client] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/phone.js [app-client] (ecmascript) <export default as Phone>");
;
const ICON_MAP = {
    "instagram": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$instagram$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Instagram$3e$__["Instagram"],
    "twitter": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitter$3e$__["Twitter"],
    "x": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"],
    "linkedin": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__["Linkedin"],
    "youtube": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$youtube$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Youtube$3e$__["Youtube"],
    "twitch": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitch$3e$__["Twitch"],
    "snapchat": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ghost$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ghost$3e$__["Ghost"],
    "reddit": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"],
    "pinterest": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pin$3e$__["Pin"],
    "facebook": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$facebook$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Facebook$3e$__["Facebook"],
    "tiktok": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"],
    "discord": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"],
    "whatsapp": __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"]
};
const BRAND_COLORS = {
    "instagram": "from-purple-500 via-pink-500 to-orange-500",
    "tiktok": "from-[#00f2ea] to-[#ff0050]",
    "snapchat": "from-yellow-400 to-yellow-300",
    "youtube": "from-red-600 to-red-500",
    "twitter": "from-blue-400 to-blue-500",
    "x": "from-gray-900 to-gray-700",
    "twitch": "from-purple-600 to-purple-400",
    "discord": "from-indigo-500 to-indigo-400",
    "whatsapp": "from-green-500 to-green-400",
    "default": "from-gray-400 to-gray-500"
};
const MOCK_STORIES = [
    {
        id: '1',
        platform: 'instagram',
        type: 'image',
        duration: 5,
        timestamp: '2h ago',
        url: 'https://images.unsplash.com/photo-1611095973763-414019e72400?auto=format&fit=crop&q=80&w=600&h=1000',
        user: {
            name: 'Sarah Jenkins',
            avatar: '/sarah-avatar.png',
            handle: '@sarah.volleyball'
        }
    },
    {
        id: '2',
        platform: 'tiktok',
        type: 'image',
        duration: 5,
        timestamp: '1h ago',
        url: 'https://images.unsplash.com/photo-1593786481097-cf281dd12e9e?auto=format&fit=crop&q=80&w=600&h=1000',
        user: {
            name: 'Sarah Jenkins',
            avatar: '/sarah-avatar.png',
            handle: '@sarahj_volleyball'
        }
    },
    {
        id: '3',
        platform: 'x',
        type: 'image',
        duration: 5,
        timestamp: '30m ago',
        url: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&q=80&w=600&h=1000',
        user: {
            name: 'Sarah Jenkins',
            avatar: '/sarah-avatar.png',
            handle: '@sarah_j_vb'
        }
    },
    {
        id: '4',
        platform: 'snapchat',
        type: 'image',
        duration: 5,
        timestamp: '10m ago',
        url: 'https://images.unsplash.com/photo-1579998625906-8c9df4d27195?auto=format&fit=crop&q=80&w=600&h=1000',
        user: {
            name: 'Sarah Jenkins',
            avatar: '/sarah-avatar.png',
            handle: '@sarah.snap'
        }
    },
    {
        id: '5',
        platform: 'whatsapp',
        type: 'image',
        duration: 5,
        timestamp: '5m ago',
        url: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&q=80&w=600&h=1000',
        user: {
            name: 'Sarah Jenkins',
            avatar: '/sarah-avatar.png',
            handle: '+1 555...'
        }
    },
    {
        id: '6',
        platform: 'twitch',
        type: 'image',
        duration: 5,
        timestamp: 'Live now',
        url: 'https://images.unsplash.com/photo-1547043812-706f9778216c?auto=format&fit=crop&q=80&w=600&h=1000',
        user: {
            name: 'Sarah Jenkins',
            avatar: '/sarah-avatar.png',
            handle: 'sarah_gaming'
        }
    },
    {
        id: '7',
        platform: 'youtube',
        type: 'image',
        duration: 5,
        timestamp: '1d ago',
        url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600&h=1000',
        user: {
            name: 'Sarah Jenkins',
            avatar: '/sarah-avatar.png',
            handle: 'Sarah Vlogs'
        }
    },
    {
        id: '8',
        platform: 'discord',
        type: 'image',
        duration: 5,
        timestamp: 'Now',
        url: 'https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?auto=format&fit=crop&q=80&w=600&h=1000',
        user: {
            name: 'Sarah Jenkins',
            avatar: '/sarah-avatar.png',
            handle: 'Sarah#1234'
        }
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/athlete/data/achievement-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/athlete/data/shop-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AFFILIATES",
    ()=>AFFILIATES,
    "PRODUCTS",
    ()=>PRODUCTS
]);
const AFFILIATES = [
    {
        id: '1',
        brand: 'Nike',
        code: 'SARAH20',
        discount: '20% OFF',
        logo: 'bg-slate-900',
        url: '#',
        isActive: true,
        expirationDate: '2025-12-31'
    },
    {
        id: '2',
        brand: 'GymShark',
        code: 'PRO-SJ',
        discount: '15% OFF',
        logo: 'bg-blue-600',
        url: '#',
        isActive: true,
        expirationDate: '2025-06-30'
    },
    {
        id: '3',
        brand: 'Whoop',
        code: 'SARAH-FREE',
        discount: '1 Mo Free',
        logo: 'bg-red-600',
        url: '#',
        isActive: true
    },
    {
        id: '4',
        brand: '1st Phorm',
        code: 'JENKINS',
        discount: 'Free Ship',
        logo: 'bg-purple-600',
        url: '#',
        isActive: true,
        expirationDate: '2025-03-15'
    },
    {
        id: '5',
        brand: 'Lululemon',
        code: 'SARAH-LULU',
        discount: '10% OFF',
        logo: 'bg-red-500',
        url: '#',
        isActive: false
    }
];
const PRODUCTS = [
    {
        id: '1',
        name: 'Elite Pro Volleyball Knee Pads',
        category: 'Gear',
        price: 45,
        tags: [
            'best-seller',
            'top-ten'
        ],
        rating: 4.9,
        image: '/products/knee-pads.png',
        isActive: true,
        stock: 154,
        purchaseUrl: 'https://www.dickssportinggoods.com/f/volleyball-knee-pads'
    },
    {
        id: '2',
        name: 'Performance Compression Leggings',
        category: 'Apparel',
        price: 85,
        salePrice: 65,
        tags: [
            'sale'
        ],
        rating: 4.7,
        image: '/products/leggings.png',
        isActive: true,
        stock: 42
    },
    {
        id: '3',
        name: 'Recovery Whey Protein - Chocolate',
        category: 'Nutrition',
        price: 55,
        tags: [
            'best-seller'
        ],
        rating: 4.8,
        image: '/products/whey.png',
        isActive: true,
        stock: 200
    },
    {
        id: '4',
        name: 'Tactical Weighted Vest 20lb',
        category: 'Training',
        price: 120,
        salePrice: 99,
        tags: [
            'sale',
            'top-ten'
        ],
        rating: 4.6,
        image: '/products/vest.png',
        isActive: true,
        stock: 15
    },
    {
        id: '5',
        name: 'Official Team Jersey 2025',
        category: 'Apparel',
        price: 90,
        tags: [
            'new'
        ],
        rating: 5.0,
        image: '/products/jersey.png',
        isActive: true,
        stock: 88
    },
    {
        id: '6',
        name: 'Hydro-Grip Water Bottle',
        category: 'Accessories',
        price: 25,
        tags: [
            'top-ten'
        ],
        rating: 4.5,
        image: '/products/bottle.png',
        isActive: false,
        stock: 0
    },
    {
        id: '7',
        name: 'Pro-Control Volleyball (Match)',
        category: 'Gear',
        price: 60,
        tags: [
            'best-seller'
        ],
        rating: 4.9,
        image: '/products/volleyball.png',
        isActive: true,
        stock: 300
    },
    {
        id: '8',
        name: 'Agility Ladder System',
        category: 'Training',
        price: 35,
        salePrice: 28,
        tags: [
            'sale'
        ],
        rating: 4.4,
        image: '/products/ladder.png',
        isActive: true,
        stock: 55
    },
    {
        id: '9',
        name: 'Matchday Backpack 40L',
        category: 'Accessories',
        price: 110,
        tags: [
            'top-ten'
        ],
        rating: 4.8,
        image: '/products/backpack.png',
        isActive: true,
        stock: 24
    },
    {
        id: '10',
        name: 'Athletic Finger Tape (6-Pack)',
        category: 'Accessories',
        price: 15,
        tags: [
            'best-seller'
        ],
        rating: 4.7,
        image: '/products/tape.png',
        isActive: true,
        stock: 500
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/athlete/data/mock-campaigns.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOCK_CAMPAIGNS",
    ()=>MOCK_CAMPAIGNS,
    "getCategoryIcon",
    ()=>getCategoryIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hand$2d$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HandHeart$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/hand-heart.js [app-client] (ecmascript) <export default as HandHeart>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plane$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/plane.js [app-client] (ecmascript) <export default as Plane>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/trophy.js [app-client] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/lucide-react/dist/esm/icons/dumbbell.js [app-client] (ecmascript) <export default as Dumbbell>");
;
const MOCK_CAMPAIGNS = [
    {
        id: "c1",
        title: "Road to Nationals 2025",
        description: "Help cover travel and accommodation costs for the National Championship in Chicago. Every contribution gets me closer to gold!",
        goal: 5000,
        raised: 3250,
        deadline: "2025-06-15T00:00:00Z",
        category: 'travel',
        image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop",
        donors: [
            {
                id: "d1",
                name: "Michael R.",
                amount: 500,
                message: "Go get 'em Sarah!",
                date: "2024-12-10T10:00:00Z"
            },
            {
                id: "d2",
                name: "Jessica W.",
                amount: 100,
                message: "Proud of you!",
                date: "2024-12-12T14:30:00Z"
            },
            {
                id: "d3",
                name: "Anonymous",
                amount: 2000,
                date: "2024-12-05T09:00:00Z"
            },
            {
                id: "d4",
                name: "Coach Dave",
                amount: 250,
                message: "Hard work pays off.",
                date: "2024-12-15T16:45:00Z"
            }
        ]
    },
    {
        id: "c2",
        title: "New Pro-Grade Gear",
        description: "Upgrading my training equipment to professional standards including new knee pads and recovery boots.",
        goal: 1500,
        raised: 450,
        deadline: "2025-02-01T00:00:00Z",
        category: 'equipment',
        donors: [
            {
                id: "d5",
                name: "Mom & Dad",
                amount: 200,
                message: "Happy Birthday early!",
                date: "2024-11-20T10:00:00Z"
            },
            {
                id: "d6",
                name: "Alex T.",
                amount: 50,
                message: "Keep grinding.",
                date: "2024-12-01T11:20:00Z"
            }
        ]
    }
];
const getCategoryIcon = (category)=>{
    switch(category){
        case 'travel':
            return __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plane$3e$__["Plane"];
        case 'equipment':
            return __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__["Dumbbell"];
        case 'medical':
            return __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hand$2d$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HandHeart$3e$__["HandHeart"];
        case 'training':
            return __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"];
        default:
            return __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"];
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=2078d_playground_athlete-forge_apps_web_src_features_athlete_data_18eb06a7._.js.map