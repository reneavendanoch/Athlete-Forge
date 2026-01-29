import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
    console.warn('STRIPE_SECRET_KEY is missing. Payments will fail.');
}

// Initialize Stripe with a fallback key to prevent crashes if env var is missing.
// The API route checks process.env.STRIPE_SECRET_KEY before using this instance.
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock_key_for_dev', {
    apiVersion: '2025-01-27.acacia' as any, // Use latest API version available or fallback
    typescript: true,
});
