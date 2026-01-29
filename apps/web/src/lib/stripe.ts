import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock_kex_for_demo_12345', {
    apiVersion: '2025-11-17.clover' as any, // Cast to any to avoid version mismatches in demo
    typescript: true,
});
