export type SubscriptionPlan = string;

export interface SubscriptionStatus {
    plan: SubscriptionPlan;
    isActive: boolean;
    validUntil: string | null; // ISO Date string
    autoRenew: boolean;
}

export interface Transaction {
    id: string;
    date: string;
    amount: number;
    description: string;
    status: 'paid' | 'pending' | 'failed';
    invoiceUrl: string;
}

const STORAGE_KEY_SUBSCRIPTION = 'athlete_forge_subscription';
const STORAGE_KEY_HISTORY = 'athlete_forge_billing_history';

// Should match server action mapping ideally, but fine to duplicate for demo service
const PLAN_DETAILS: Record<string, { amount: number; description: string; durationMonths: number }> = {
    'monthly': { amount: 14.99, description: 'Athlete Pro Elite (Monthly)', durationMonths: 1 },
    'yearly': { amount: 49.99, description: 'Athlete World Class (Yearly)', durationMonths: 12 },
    'premium_monthly': { amount: 9.99, description: 'Premium (Monthly)', durationMonths: 1 }, // Legacy
    'premium_yearly': { amount: 99.00, description: 'Premium (Yearly)', durationMonths: 12 }, // Legacy

    'scout_independent': { amount: 199.00, description: 'Scout Independent', durationMonths: 1 },
    'scout_agency': { amount: 599.00, description: 'Scout Agency', durationMonths: 1 },

    'club_academy': { amount: 299.00, description: 'Club Academy', durationMonths: 1 },
    'club_professional': { amount: 999.00, description: 'Club Professional', durationMonths: 1 },

    'fan_supporter': { amount: 4.99, description: 'Fan Supporter+', durationMonths: 1 },
    'fan_vip': { amount: 19.99, description: 'Fan VIP Access', durationMonths: 1 },
};

export const SubscriptionService = {
    // Get current status
    getStatus: (): SubscriptionStatus => {
        if (typeof window === 'undefined') return { plan: 'starter', isActive: false, validUntil: null, autoRenew: false };

        const stored = localStorage.getItem(STORAGE_KEY_SUBSCRIPTION);
        if (stored) {
            return JSON.parse(stored);
        }
        return { plan: 'starter', isActive: false, validUntil: null, autoRenew: false };
    },

    // Get transaction history
    getHistory: (): Transaction[] => {
        if (typeof window === 'undefined') return [];

        const stored = localStorage.getItem(STORAGE_KEY_HISTORY);
        return stored ? JSON.parse(stored) : [];
    },

    // Subscribe to a plan
    subscribe: (planId: string): Promise<void> => {
        return new Promise((resolve) => {
            // Mock API delay
            setTimeout(() => {
                const now = new Date();
                const validUntil = new Date();

                const details = PLAN_DETAILS[planId] || { amount: 0, description: `Subscription (${planId})`, durationMonths: 1 };

                validUntil.setMonth(validUntil.getMonth() + details.durationMonths);

                // Update Status
                const newStatus: SubscriptionStatus = {
                    plan: planId,
                    isActive: true,
                    validUntil: validUntil.toISOString(),
                    autoRenew: true
                };
                localStorage.setItem(STORAGE_KEY_SUBSCRIPTION, JSON.stringify(newStatus));

                // Add Transaction
                const newTx: Transaction = {
                    id: `tx_${Math.random().toString(36).substr(2, 9)}`,
                    date: now.toISOString(),
                    amount: details.amount,
                    description: details.description,
                    status: 'paid',
                    invoiceUrl: '#'
                };

                const currentHistory = SubscriptionService.getHistory();
                localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify([newTx, ...currentHistory]));

                resolve();
            }, 1000);
        });
    },

    // Cancel subscription
    cancel: (): Promise<void> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const current = SubscriptionService.getStatus();
                const updated = { ...current, autoRenew: false };
                localStorage.setItem(STORAGE_KEY_SUBSCRIPTION, JSON.stringify(updated));
                resolve();
            }, 500);
        });
    }
};
