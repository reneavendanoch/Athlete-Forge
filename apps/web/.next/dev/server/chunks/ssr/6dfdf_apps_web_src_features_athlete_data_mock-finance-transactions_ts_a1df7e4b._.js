module.exports = [
"[project]/.gemini/antigravity/playground/athlete-forge/apps/web/src/features/athlete/data/mock-finance-transactions.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
];

//# sourceMappingURL=6dfdf_apps_web_src_features_athlete_data_mock-finance-transactions_ts_a1df7e4b._.js.map