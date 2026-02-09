module.exports = [
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/scout-portfolio.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"004316da860337bbd63d228b0de4f973643278ffad":"getRevenueHistory","005b41537b95e351f301c53a421fb1fc861543a1a6":"getPortfolioStats","0076c714e734d935dde847ccbb88100d5951d98b7a":"getPortfolioPositions","00e379b4efa3f3a067ee0b69cf9af45cb948ac294f":"getContractDistribution","00e3920e2ac647a39f0a11ce52a97980cb92a70d3a":"getMarketOverview"},"",""] */ __turbopack_context__.s([
    "getContractDistribution",
    ()=>getContractDistribution,
    "getMarketOverview",
    ()=>getMarketOverview,
    "getPortfolioPositions",
    ()=>getPortfolioPositions,
    "getPortfolioStats",
    ()=>getPortfolioStats,
    "getRevenueHistory",
    ()=>getRevenueHistory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
async function getPortfolioStats() {
    return {
        totalRevenue: 245850.00,
        revenueGrowth: 12.5,
        totalAthletes: 14,
        athletesGrowth: 2,
        activeContracts: 8,
        contractsGrowth: 0,
        avgCommission: 8.5
    };
}
async function getPortfolioPositions() {
    return [
        {
            id: "ath-001",
            athleteName: "Sarah Jenkins",
            athleteImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
            username: "sarahj_tennis",
            profileUrl: "/athlete/sarahj_tennis",
            subscriptionPlan: "Elite",
            sport: "Tennis",
            salary: 4500000,
            otherIncome: 12000000,
            tradedMarketValue: 16500000,
            positionValue: 250000,
            pnl: 63750,
            pnlPercent: 50.0,
            marketCap: 12000000,
            outcome: "Active",
            metrics: {
                total_score: 94,
                trend: 5.2
            },
            biometrics: {
                label: "Serve Speed",
                value: "118 mph",
                percentile: 98
            }
        },
        {
            id: "ath-002",
            athleteName: "Marcus Rodriquez",
            athleteImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
            username: "mrod_hoops",
            profileUrl: "/athlete/mrod_hoops",
            subscriptionPlan: "Pro",
            sport: "Basketball",
            salary: 8200000,
            otherIncome: 2500000,
            tradedMarketValue: 10700000,
            positionValue: 180000,
            pnl: -31000,
            pnlPercent: -15.8,
            marketCap: 45000000,
            outcome: "Active",
            metrics: {
                total_score: 87,
                trend: -2.1
            },
            biometrics: {
                label: "Vert Leap",
                value: "42\"",
                percentile: 94
            }
        },
        {
            id: "ath-003",
            athleteName: "David Chen",
            athleteImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
            username: "chen_gaming",
            profileUrl: "/athlete/chen_gaming",
            subscriptionPlan: "Basic",
            sport: "Esports",
            salary: 950000,
            otherIncome: 3500000,
            tradedMarketValue: 4450000,
            positionValue: 105000,
            pnl: 92500,
            pnlPercent: 176.2,
            marketCap: 5800000,
            outcome: "Pending",
            metrics: {
                total_score: 91,
                trend: 12.5
            },
            biometrics: {
                label: "APM",
                value: "320",
                percentile: 99
            }
        },
        {
            id: "ath-004",
            athleteName: "Aisha Mokoena",
            athleteImage: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop",
            username: "aisha_run",
            profileUrl: "/athlete/aisha_run",
            subscriptionPlan: "Standard",
            sport: "Track & Field",
            salary: 120000,
            otherIncome: 850000,
            tradedMarketValue: 970000,
            positionValue: 15000,
            pnl: 250,
            pnlPercent: 3.3,
            marketCap: 1550000,
            outcome: "Option",
            metrics: {
                total_score: 78,
                trend: 1.1
            },
            biometrics: {
                label: "VO2 Max",
                value: "62",
                percentile: 85
            }
        },
        {
            id: "ath-005",
            athleteName: "Liam O'Connor",
            athleteImage: "https://images.unsplash.com/photo-1522075469751-3a3694c2dd81?w=100&h=100&fit=crop",
            username: "liam_oc",
            profileUrl: "/athlete/liam_oc",
            subscriptionPlan: "Pro",
            sport: "Soccer",
            salary: 3500000,
            otherIncome: 500000,
            tradedMarketValue: 4000000,
            positionValue: 210000,
            pnl: -18000,
            pnlPercent: -8.3,
            marketCap: 16500000,
            outcome: "Active",
            metrics: {
                total_score: 82,
                trend: -0.5
            },
            biometrics: {
                label: "Sprint (40m)",
                value: "4.8s",
                percentile: 88
            }
        },
        {
            id: "ath-006",
            athleteName: "Elena Volkov",
            athleteImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
            username: "elena_v",
            profileUrl: "/athlete/elena_v",
            subscriptionPlan: "Elite",
            sport: "Tennis",
            salary: 2800000,
            otherIncome: 4500000,
            tradedMarketValue: 7300000,
            positionValue: 80000,
            pnl: 9600,
            pnlPercent: 12.0,
            marketCap: 9000000,
            outcome: "Active",
            metrics: {
                total_score: 89,
                trend: 3.4
            },
            biometrics: {
                label: "First Serve",
                value: "112 mph",
                percentile: 92
            }
        }
    ];
}
async function getMarketOverview() {
    return {
        totalContractValue: 12500000,
        tradeGrowth: 117100,
        tradeGrowthPercent: 12.4,
        avgRevenueShare: 8.5,
        totalAthletes: 14
    };
}
async function getRevenueHistory() {
    return [
        {
            date: "Jan",
            amount: 12500
        },
        {
            date: "Feb",
            amount: 15200
        },
        {
            date: "Mar",
            amount: 18900
        },
        {
            date: "Apr",
            amount: 14500
        },
        {
            date: "May",
            amount: 21000
        },
        {
            date: "Jun",
            amount: 24500
        },
        {
            date: "Jul",
            amount: 23200
        },
        {
            date: "Aug",
            amount: 28900
        },
        {
            date: "Sep",
            amount: 31500
        },
        {
            date: "Oct",
            amount: 29800
        },
        {
            date: "Nov",
            amount: 34500
        },
        {
            date: "Dec",
            amount: 38200
        }
    ];
}
async function getContractDistribution() {
    return [
        {
            status: "Active",
            count: 8,
            fill: "#3b82f6"
        },
        {
            status: "Pending",
            count: 3,
            fill: "#eab308"
        },
        {
            status: "Ended",
            count: 3,
            fill: "#64748b"
        }
    ];
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getPortfolioStats,
    getPortfolioPositions,
    getMarketOverview,
    getRevenueHistory,
    getContractDistribution
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPortfolioStats, "005b41537b95e351f301c53a421fb1fc861543a1a6", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPortfolioPositions, "0076c714e734d935dde847ccbb88100d5951d98b7a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getMarketOverview, "00e3920e2ac647a39f0a11ce52a97980cb92a70d3a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getRevenueHistory, "004316da860337bbd63d228b0de4f973643278ffad", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getContractDistribution, "00e379b4efa3f3a067ee0b69cf9af45cb948ac294f", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/scout/dashboard/portfolio/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/scout-portfolio.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$scout$2d$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/scout-portfolio.ts [app-rsc] (ecmascript)");
;
;
;
;
;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/scout/dashboard/portfolio/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/scout-portfolio.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "004316da860337bbd63d228b0de4f973643278ffad",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$scout$2d$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRevenueHistory"],
    "005b41537b95e351f301c53a421fb1fc861543a1a6",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$scout$2d$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPortfolioStats"],
    "0076c714e734d935dde847ccbb88100d5951d98b7a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$scout$2d$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPortfolioPositions"],
    "00e379b4efa3f3a067ee0b69cf9af45cb948ac294f",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$scout$2d$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getContractDistribution"],
    "00e3920e2ac647a39f0a11ce52a97980cb92a70d3a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$scout$2d$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMarketOverview"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f2e$next$2d$internal$2f$server$2f$app$2f$scout$2f$dashboard$2f$portfolio$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$scout$2d$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/scout/dashboard/portfolio/page/actions.js { ACTIONS_MODULE0 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/scout-portfolio.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$scout$2d$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/scout-portfolio.ts [app-rsc] (ecmascript)");
}),
"[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/* eslint-disable import/no-extraneous-dependencies */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "registerServerReference", {
    enumerable: true,
    get: function() {
        return _server.registerServerReference;
    }
});
const _server = __turbopack_context__.r("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)"); //# sourceMappingURL=server-reference.js.map
}),
"[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// This function ensures that all the exported values are valid server actions,
// during the runtime. By definition all actions are required to be async
// functions, but here we can only check that they are functions.
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ensureServerEntryExports", {
    enumerable: true,
    get: function() {
        return ensureServerEntryExports;
    }
});
function ensureServerEntryExports(actions) {
    for(let i = 0; i < actions.length; i++){
        const action = actions[i];
        if (typeof action !== 'function') {
            throw Object.defineProperty(new Error(`A "use server" file can only export async functions, found ${typeof action}.\nRead more: https://nextjs.org/docs/messages/invalid-use-server-value`), "__NEXT_ERROR_CODE", {
                value: "E352",
                enumerable: false,
                configurable: true
            });
        }
    }
} //# sourceMappingURL=action-validate.js.map
}),
];

//# sourceMappingURL=_gemini_antigravity_playground_athlete-forge_0747dfc1._.js.map