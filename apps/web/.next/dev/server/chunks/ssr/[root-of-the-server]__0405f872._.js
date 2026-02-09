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
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-transactions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"009643e9770151b6a9ada88e3a6ed523cbb0250575":"getPayouts","00a199258b5b75dad071c33446005717a1082fc7bd":"getAdminTransactions","00f158b9881b65be0a363fc59bfdecce76703715a4":"getAdminSubscriptions","40d625972d38398e81496b7fa680a16118c81daa6f":"refundTransaction","60e6e3b4fed73400ba5862eb12098d9579832a5d49":"manageSubscription","70d4da0dd3da80f571044d8029e5b825806dccdddf":"markPayoutComplete"},"",""] */ __turbopack_context__.s([
    "getAdminSubscriptions",
    ()=>getAdminSubscriptions,
    "getAdminTransactions",
    ()=>getAdminTransactions,
    "getPayouts",
    ()=>getPayouts,
    "manageSubscription",
    ()=>manageSubscription,
    "markPayoutComplete",
    ()=>markPayoutComplete,
    "refundTransaction",
    ()=>refundTransaction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/lib/stripe.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function getAdminTransactions() {
    try {
        const charges = await __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stripe"].charges.list({
            limit: 50
        }); // Increased limit for better simulation
        return charges.data.map((c)=>({
                id: c.id,
                amount: c.amount,
                currency: c.currency,
                status: c.status,
                created: c.created,
                customer_email: c.billing_details.email || 'unknown@user.com',
                description: c.description,
                beneficiary: c.metadata?.beneficiary_name ? {
                    name: c.metadata.beneficiary_name,
                    id: c.metadata.beneficiary_id,
                    role: c.metadata.beneficiary_role || 'athlete'
                } : undefined
            }));
    } catch (error) {
        console.warn("Stripe fetch failed, returning mock transactions:", error);
        return generateMockTransactions(50);
    }
}
async function refundTransaction(transactionId) {
    try {
        if (transactionId.startsWith('mock_')) {
            // Mock success
            return {
                success: true,
                message: "Mock refund processed successfully"
            };
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stripe"].refunds.create({
            charge: transactionId
        });
        return {
            success: true
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}
async function getPayouts() {
    // In a real scenario, this would aggregate Connect account balances.
    // Here, we aggregate the transactions manually for the audit view.
    const transactions = await getAdminTransactions();
    const payoutMap = new Map();
    transactions.forEach((tx)=>{
        if (!tx.beneficiary || tx.status !== 'succeeded') return;
        const role = tx.beneficiary.role;
        const existing = payoutMap.get(tx.beneficiary.id) || {
            beneficiaryId: tx.beneficiary.id,
            beneficiaryName: tx.beneficiary.name,
            role: role,
            totalVolume: 0,
            platformFee: 0,
            netPayout: 0,
            transactionCount: 0,
            status: 'pending',
            payoutMethod: Math.random() > 0.1 ? 'stripe_connect' : 'none' // 10% have no method
        };
        existing.totalVolume += tx.amount;
        existing.transactionCount += 1;
        payoutMap.set(tx.beneficiary.id, existing);
    });
    // Calculate Fees & Net based on Role
    return Array.from(payoutMap.values()).map((p)=>{
        let feePercentage = 0.20; // Default Athlete
        if (p.role === 'scout') feePercentage = 0.15;
        if (p.role === 'club') feePercentage = 0.10;
        const fee = Math.round(p.totalVolume * feePercentage);
        return {
            ...p,
            platformFee: fee,
            netPayout: p.totalVolume - fee,
            status: p.payoutMethod === 'none' ? 'unpayable' : Math.random() > 0.5 ? 'paid' : 'pending'
        };
    });
}
async function getAdminSubscriptions() {
    try {
        const subs = await __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stripe"].subscriptions.list({
            limit: 20,
            expand: [
                'data.customer'
            ]
        });
        return subs.data.map((s)=>{
            const customer = s.customer;
            const price = s.items.data[0].price;
            return {
                id: s.id,
                status: s.status,
                current_period_end: s.current_period_end,
                customer_email: customer.email || 'unknown@user.com',
                plan_interval: price.recurring?.interval || 'month',
                plan_amount: price.unit_amount || 0,
                product_name: 'Premium Subscription' // In real app, fetch product details
            };
        });
    } catch (error) {
        console.warn("Stripe fetch failed, returning mock subscriptions:", error);
        return generateMockSubscriptions(20);
    }
}
async function manageSubscription(subscriptionId, action) {
    try {
        if (subscriptionId.startsWith('mock_')) {
            return {
                success: true,
                message: `Mock subscription ${action} successful`
            };
        }
        if (action === 'cancel') {
            await __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stripe"].subscriptions.cancel(subscriptionId);
        } else if (action === 'pause') {
            await __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stripe"].subscriptions.update(subscriptionId, {
                pause_collection: {
                    behavior: 'void'
                }
            });
        } else if (action === 'resume') {
            await __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$lib$2f$stripe$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stripe"].subscriptions.update(subscriptionId, {
                pause_collection: null
            });
        }
        return {
            success: true
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}
async function markPayoutComplete(beneficiaryId, method, reference) {
    // In a real app, this would write to the DB.
    // For this demo, we verify the inputs and return success.
    try {
        if (!method || !reference) throw new Error("Method and Reference are required");
        console.log(`[Admin Audit] Manual Payout processed for ${beneficiaryId} via ${method} (Ref: ${reference})`);
        return {
            success: true
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}
// --- Mocks ---
function generateMockTransactions(count) {
    const beneficiaries = [
        {
            name: "Sarah Connor",
            id: "ath_01",
            role: 'athlete'
        },
        {
            name: "James Rodriguez",
            id: "ath_02",
            role: 'athlete'
        },
        {
            name: "Serena Williams",
            id: "ath_03",
            role: 'athlete'
        },
        {
            name: "Talent Spotter Inc.",
            id: "scout_01",
            role: 'scout'
        },
        {
            name: "Elite Scouts UK",
            id: "scout_02",
            role: 'scout'
        },
        {
            name: "Manchester Academy",
            id: "club_01",
            role: 'club'
        },
        {
            name: "Real Madrid Youth",
            id: "club_02",
            role: 'club'
        },
        {
            name: "None (Platform)",
            id: "platform",
            role: 'athlete'
        } // Fallback
    ];
    return Array.from({
        length: count
    }).map((_, i)=>{
        const isDirectSupport = Math.random() > 0.2; // 80% are actionable
        const beneficiary = isDirectSupport ? beneficiaries[Math.floor(Math.random() * 7)] : beneficiaries[7];
        return {
            id: `mock_tx_${Math.random().toString(36).substr(2, 9)}`,
            amount: [
                499,
                1499,
                4999,
                19900,
                59900,
                99900
            ][Math.floor(Math.random() * 6)],
            currency: 'usd',
            status: [
                'succeeded',
                'succeeded',
                'succeeded',
                'failed',
                'refunded'
            ][Math.floor(Math.random() * 5)],
            created: Math.floor(Date.now() / 1000) - Math.floor(Math.random() * 86400 * 7),
            customer_email: `user_${i}@example.com`,
            description: isDirectSupport ? `${beneficiary.role === 'athlete' ? 'Fan Support' : 'Agency Fee'} for ${beneficiary.name}` : [
                'Athlete Pro',
                'Scout Agency'
            ][Math.floor(Math.random() * 2)],
            beneficiary: beneficiary.id !== 'platform' ? beneficiary : undefined
        };
    }).sort((a, b)=>b.created - a.created);
}
function generateMockSubscriptions(count) {
    return Array.from({
        length: count
    }).map((_, i)=>({
            id: `mock_sub_${Math.random().toString(36).substr(2, 9)}`,
            status: [
                'active',
                'active',
                'active',
                'past_due',
                'canceled'
            ][Math.floor(Math.random() * 5)],
            current_period_end: Math.floor(Date.now() / 1000) + Math.floor(Math.random() * 86400 * 30),
            customer_email: `subscriber_${i}@example.com`,
            plan_interval: Math.random() > 0.8 ? 'year' : 'month',
            plan_amount: [
                1499,
                4999,
                19900,
                59900,
                99900
            ][Math.floor(Math.random() * 5)],
            product_name: [
                'Athlete Pro',
                'Athlete World Class',
                'Scout Independent',
                'Club Pro'
            ][Math.floor(Math.random() * 4)]
        }));
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getAdminTransactions,
    refundTransaction,
    getPayouts,
    getAdminSubscriptions,
    manageSubscription,
    markPayoutComplete
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAdminTransactions, "00a199258b5b75dad071c33446005717a1082fc7bd", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(refundTransaction, "40d625972d38398e81496b7fa680a16118c81daa6f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getPayouts, "009643e9770151b6a9ada88e3a6ed523cbb0250575", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getAdminSubscriptions, "00f158b9881b65be0a363fc59bfdecce76703715a4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(manageSubscription, "60e6e3b4fed73400ba5862eb12098d9579832a5d49", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(markPayoutComplete, "70d4da0dd3da80f571044d8029e5b825806dccdddf", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-communication.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"00874e78bdd634a23ec257e1b82292e92ff00cb3d5":"getCommunicationTemplates","78dd9bce0751fc831cb0cda1e7d125d48a5fe20369":"sendAdminMessage"},"",""] */ __turbopack_context__.s([
    "getCommunicationTemplates",
    ()=>getCommunicationTemplates,
    "sendAdminMessage",
    ()=>sendAdminMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
async function getCommunicationTemplates() {
    return [
        {
            id: 'payout_issue',
            label: 'Payout Method Issue',
            subject: 'Action Required: Update Payout Information',
            body: 'Hi {{name}},\n\nWe attempted to process your payout but failed because no valid payout method is connected. Please update your banking or PayPal details in your settings immediately.\n\nBest,\nAdmin Team'
        },
        {
            id: 'payout_sent',
            label: 'Manual Payout Sent',
            subject: 'Payment Notification',
            body: 'Hi {{name}},\n\nWe have manually processed your payout via {{method}}. You should receive the funds shortly.\n\nReference: {{ref}}\n\nBest,\nAdmin Team'
        },
        {
            id: 'account_alert',
            label: 'Account Alert',
            subject: 'Important Account Notice',
            body: 'Hi {{name}},\n\nWe noticed unusual activity on your account. Please contact support or verify your recent transactions.\n\nBest,\nSecurity Team'
        },
        {
            id: 'general',
            label: 'General Message',
            subject: '',
            body: 'Hi {{name}},\n\n[Write your message here]\n\nBest,\nAdmin Team'
        }
    ];
}
async function sendAdminMessage(recipientId, subject, body, type = 'email') {
    // Mock Implementation
    console.log(`[Admin Communication] Sending ${type} to ${recipientId}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${body}`);
    await new Promise((resolve)=>setTimeout(resolve, 800)); // Simulate network delay
    return {
        success: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getCommunicationTemplates,
    sendAdminMessage
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCommunicationTemplates, "00874e78bdd634a23ec257e1b82292e92ff00cb3d5", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(sendAdminMessage, "78dd9bce0751fc831cb0cda1e7d125d48a5fe20369", null);
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/admin/dashboard/transactions/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-transactions.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-communication.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$transactions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-transactions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$communication$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-communication.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
}),
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/admin/dashboard/transactions/page/actions.js { ACTIONS_MODULE0 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-transactions.ts [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-communication.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "00874e78bdd634a23ec257e1b82292e92ff00cb3d5",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$communication$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCommunicationTemplates"],
    "009643e9770151b6a9ada88e3a6ed523cbb0250575",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$transactions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPayouts"],
    "00a199258b5b75dad071c33446005717a1082fc7bd",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$transactions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAdminTransactions"],
    "00f158b9881b65be0a363fc59bfdecce76703715a4",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$transactions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAdminSubscriptions"],
    "40d625972d38398e81496b7fa680a16118c81daa6f",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$transactions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["refundTransaction"],
    "60e6e3b4fed73400ba5862eb12098d9579832a5d49",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$transactions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["manageSubscription"],
    "70d4da0dd3da80f571044d8029e5b825806dccdddf",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$transactions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["markPayoutComplete"],
    "78dd9bce0751fc831cb0cda1e7d125d48a5fe20369",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$communication$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendAdminMessage"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f2e$next$2d$internal$2f$server$2f$app$2f$admin$2f$dashboard$2f$transactions$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$transactions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE1__$3d3e$__$225b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$communication$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.gemini/antigravity/playground/athlete-forge/apps/web/.next-internal/server/app/admin/dashboard/transactions/page/actions.js { ACTIONS_MODULE0 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-transactions.ts [app-rsc] (ecmascript)", ACTIONS_MODULE1 => "[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-communication.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$transactions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-transactions.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$gemini$2f$antigravity$2f$playground$2f$athlete$2d$forge$2f$apps$2f$web$2f$src$2f$app$2f$actions$2f$admin$2d$communication$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/app/actions/admin-communication.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0405f872._.js.map