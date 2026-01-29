"use server";

import { stripe } from "@/lib/stripe";
import Stripe from "stripe";

// Types
export interface AdminTransaction {
    id: string;
    amount: number;
    currency: string;
    status: string;
    created: number;
    customer_email: string | null;
    description: string | null;
    beneficiary?: {
        name: string;
        id: string;
        role: 'athlete' | 'scout' | 'club';
    };
}

export interface AdminSubscription {
    id: string;
    status: string;
    current_period_end: number;
    customer_email: string | null;
    plan_interval: string;
    plan_amount: number;
    product_name: string;
}

export interface AdminPayout {
    beneficiaryId: string;
    beneficiaryName: string;
    role: 'athlete' | 'scout' | 'club';
    totalVolume: number;
    platformFee: number;
    netPayout: number;
    transactionCount: number;
    status: 'pending' | 'paid' | 'unpayable';
    payoutMethod: string;
}

// --- Transactions ---

export async function getAdminTransactions(): Promise<AdminTransaction[]> {
    try {
        const charges = await stripe.charges.list({ limit: 50 }); // Increased limit for better simulation
        return charges.data.map(c => ({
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
                role: (c.metadata.beneficiary_role as any) || 'athlete'
            } : undefined
        }));
    } catch (error) {
        console.warn("Stripe fetch failed, returning mock transactions:", error);
        return generateMockTransactions(50);
    }
}

export async function refundTransaction(transactionId: string) {
    try {
        if (transactionId.startsWith('mock_')) {
            // Mock success
            return { success: true, message: "Mock refund processed successfully" };
        }
        await stripe.refunds.create({ charge: transactionId });
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// --- Payouts (Audit) ---

export async function getPayouts(): Promise<AdminPayout[]> {
    // In a real scenario, this would aggregate Connect account balances.
    // Here, we aggregate the transactions manually for the audit view.
    const transactions = await getAdminTransactions();

    const payoutMap = new Map<string, AdminPayout>();

    transactions.forEach(tx => {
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
    return Array.from(payoutMap.values()).map(p => {
        let feePercentage = 0.20; // Default Athlete
        if (p.role === 'scout') feePercentage = 0.15;
        if (p.role === 'club') feePercentage = 0.10;

        const fee = Math.round(p.totalVolume * feePercentage);

        return {
            ...p,
            platformFee: fee,
            netPayout: p.totalVolume - fee,
            status: p.payoutMethod === 'none' ? 'unpayable' : (Math.random() > 0.5 ? 'paid' : 'pending')
        };
    });
}

// --- Subscriptions ---

export async function getAdminSubscriptions(): Promise<AdminSubscription[]> {
    try {
        const subs = await stripe.subscriptions.list({ limit: 20, expand: ['data.customer'] });
        return subs.data.map(s => {
            const customer = s.customer as Stripe.Customer;
            const price = s.items.data[0].price;
            return {
                id: s.id,
                status: s.status,
                current_period_end: (s as any).current_period_end,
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

export async function manageSubscription(subscriptionId: string, action: 'cancel' | 'pause' | 'resume') {
    try {
        if (subscriptionId.startsWith('mock_')) {
            return { success: true, message: `Mock subscription ${action} successful` };
        }

        if (action === 'cancel') {
            await stripe.subscriptions.cancel(subscriptionId);
        } else if (action === 'pause') {
            await stripe.subscriptions.update(subscriptionId, {
                pause_collection: { behavior: 'void' }
            });
        } else if (action === 'resume') {
            await stripe.subscriptions.update(subscriptionId, {
                pause_collection: null
            });
        }
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function markPayoutComplete(beneficiaryId: string, method: string, reference: string) {
    // In a real app, this would write to the DB.
    // For this demo, we verify the inputs and return success.
    try {
        if (!method || !reference) throw new Error("Method and Reference are required");

        console.log(`[Admin Audit] Manual Payout processed for ${beneficiaryId} via ${method} (Ref: ${reference})`);

        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// --- Mocks ---

function generateMockTransactions(count: number): AdminTransaction[] {
    const beneficiaries = [
        { name: "Sarah Connor", id: "ath_01", role: 'athlete' as const },
        { name: "James Rodriguez", id: "ath_02", role: 'athlete' as const },
        { name: "Serena Williams", id: "ath_03", role: 'athlete' as const },
        { name: "Talent Spotter Inc.", id: "scout_01", role: 'scout' as const },
        { name: "Elite Scouts UK", id: "scout_02", role: 'scout' as const },
        { name: "Manchester Academy", id: "club_01", role: 'club' as const },
        { name: "Real Madrid Youth", id: "club_02", role: 'club' as const },
        { name: "None (Platform)", id: "platform", role: 'athlete' as const } // Fallback
    ];

    return Array.from({ length: count }).map((_, i) => {
        const isDirectSupport = Math.random() > 0.2; // 80% are actionable
        const beneficiary = isDirectSupport ? beneficiaries[Math.floor(Math.random() * 7)] : beneficiaries[7];

        return {
            id: `mock_tx_${Math.random().toString(36).substr(2, 9)}`,
            amount: [499, 1499, 4999, 19900, 59900, 99900][Math.floor(Math.random() * 6)],
            currency: 'usd',
            status: ['succeeded', 'succeeded', 'succeeded', 'failed', 'refunded'][Math.floor(Math.random() * 5)],
            created: Math.floor(Date.now() / 1000) - (Math.floor(Math.random() * 86400 * 7)), // Last 7 days
            customer_email: `user_${i}@example.com`,
            description: isDirectSupport ? `${beneficiary.role === 'athlete' ? 'Fan Support' : 'Agency Fee'} for ${beneficiary.name}` : ['Athlete Pro', 'Scout Agency'][Math.floor(Math.random() * 2)],
            beneficiary: beneficiary.id !== 'platform' ? beneficiary : undefined
        };
    }).sort((a, b) => b.created - a.created);
}

function generateMockSubscriptions(count: number): AdminSubscription[] {
    return Array.from({ length: count }).map((_, i) => ({
        id: `mock_sub_${Math.random().toString(36).substr(2, 9)}`,
        status: ['active', 'active', 'active', 'past_due', 'canceled'][Math.floor(Math.random() * 5)],
        current_period_end: Math.floor(Date.now() / 1000) + (Math.floor(Math.random() * 86400 * 30)),
        customer_email: `subscriber_${i}@example.com`,
        plan_interval: Math.random() > 0.8 ? 'year' : 'month',
        plan_amount: [1499, 4999, 19900, 59900, 99900][Math.floor(Math.random() * 5)],
        product_name: ['Athlete Pro', 'Athlete World Class', 'Scout Independent', 'Club Pro'][Math.floor(Math.random() * 4)]
    }));
}
