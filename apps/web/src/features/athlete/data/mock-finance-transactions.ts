export interface Transaction {
    id: string;
    type: 'salary' | 'sponsorship' | 'subscription' | 'donation' | 'merch';
    amount: number;
    source: string; // "San Diego Mojo", "Nike", "Fan: Michael R."
    date: string; // ISO string
    status: 'pending' | 'cleared' | 'processing';
    description?: string;
}

export interface FinanceSummary {
    totalBalance: number;
    monthlyRecurring: number; // MRR (Salary + Subs)
    pendingPayouts: number;
    incomeBreakdown: {
        salary: number;
        sponsorship: number;
        subscription: number;
        donation: number;
        merch: number;
    };
}

export const MOCK_TRANSACTIONS: Transaction[] = [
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

export const MOCK_FINANCE_SUMMARY: FinanceSummary = {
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
