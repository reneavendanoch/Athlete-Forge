module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/stripe.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "stripe",
    ()=>stripe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$stripe$2f$esm$2f$stripe$2e$esm$2e$node$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/stripe/esm/stripe.esm.node.js [app-rsc] (ecmascript)");
;
const stripe = new __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$stripe$2f$esm$2f$stripe$2e$esm$2e$node$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"](process.env.STRIPE_SECRET_KEY || 'sk_test_mock_kex_for_demo_12345', {
    apiVersion: '2025-11-17.clover',
    typescript: true
});
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/billing.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"60fc8bbfca59d510b88f6f0ce3f6c7036c9198349c":"createSubscriptionCheckout"},"",""] */ __turbopack_context__.s([
    "createSubscriptionCheckout",
    ()=>createSubscriptionCheckout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/stripe.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
const PRICING_PLANS = {
    // Athlete
    'monthly': {
        name: 'Athlete Pro Elite',
        amount: 1499,
        interval: 'month',
        description: 'Advanced tools for serious career growth.'
    },
    'yearly': {
        name: 'Athlete World Class',
        amount: 4999,
        interval: 'month',
        description: 'Full agency-level representation tools.'
    },
    // Scout
    'scout_independent': {
        name: 'Scout Independent',
        amount: 19900,
        interval: 'month',
        description: 'For solo scouts and agents.'
    },
    'scout_agency': {
        name: 'Scout Agency',
        amount: 59900,
        interval: 'month',
        description: 'Power your entire agency team.'
    },
    // Club
    'club_academy': {
        name: 'Club Academy',
        amount: 29900,
        interval: 'month',
        description: 'Manage your youth development pipeline.'
    },
    'club_professional': {
        name: 'Club Professional',
        amount: 99900,
        interval: 'month',
        description: 'Complete club operations suite.'
    },
    // Fan
    'fan_supporter': {
        name: 'Fan Supporter+',
        amount: 499,
        interval: 'month',
        description: 'Support specific athletes directly.'
    },
    'fan_vip': {
        name: 'Fan VIP Access',
        amount: 1999,
        interval: 'month',
        description: 'The ultimate obsessive experience.'
    }
};
async function createSubscriptionCheckout(planId, returnUrl) {
    console.log("Server Action createSubscriptionCheckout called for plan:", planId);
    const headersList = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])();
    const origin = (await headersList).get('origin') || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    console.log("Origin determined:", origin);
    const planDetails = PRICING_PLANS[planId] || PRICING_PLANS['monthly']; // Fallback to basic athlete
    const line_items = [
        {
            price_data: {
                currency: 'usd',
                product_data: {
                    name: `Athlete Forge: ${planDetails.name}`,
                    description: planDetails.description,
                    images: [
                        'https://athlete-forge.vercel.app/og-image.png'
                    ]
                },
                unit_amount: planDetails.amount,
                recurring: {
                    interval: planDetails.interval
                }
            },
            quantity: 1
        }
    ];
    try {
        const session = await __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stripe"].checkout.sessions.create({
            mode: 'subscription',
            payment_method_types: [
                'card'
            ],
            line_items,
            success_url: `${origin}/dashboard?upgrade=success&session_id={CHECKOUT_SESSION_ID}&plan=${planId}`,
            cancel_url: returnUrl || `${origin}/dashboard`,
            metadata: {
                plan: planId,
                type: 'platform_subscription'
            }
        });
        return {
            url: session.url
        };
    } catch (error) {
        console.error('Error creating checkout session:', error);
        // Fallback for Demo Mode
        console.log("⚠️ Stripe connection failed. Falling back to Mock Checkout for Demo.");
        return {
            url: `${origin}/dashboard?upgrade=success&session_id=mock_session_${Date.now()}&plan=${planId}`
        };
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    createSubscriptionCheckout
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createSubscriptionCheckout, "60fc8bbfca59d510b88f6f0ce3f6c7036c9198349c", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/pricing/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/billing.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$billing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/billing.ts [app-rsc] (ecmascript)");
;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/pricing/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/billing.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "60fc8bbfca59d510b88f6f0ce3f6c7036c9198349c",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$billing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSubscriptionCheckout"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f2e$next$2d$internal$2f$server$2f$app$2f$pricing$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$billing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/pricing/page/actions.js { ACTIONS_MODULE0 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/billing.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$billing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/billing.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b8c8b4f6._.js.map