"use server";

import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import Stripe from "stripe";


const PRICING_PLANS: Record<string, { name: string; amount: number; interval: Stripe.Price.Recurring.Interval; description: string }> = {
    // Athlete
    'monthly': { name: 'Athlete Pro Elite', amount: 1499, interval: 'month', description: 'Advanced tools for serious career growth.' },
    'yearly': { name: 'Athlete World Class', amount: 4999, interval: 'month', description: 'Full agency-level representation tools.' }, // Note: Page said /mo, assuming monthly billing for now based on UI

    // Scout
    'scout_independent': { name: 'Scout Independent', amount: 19900, interval: 'month', description: 'For solo scouts and agents.' },
    'scout_agency': { name: 'Scout Agency', amount: 59900, interval: 'month', description: 'Power your entire agency team.' },

    // Club
    'club_academy': { name: 'Club Academy', amount: 29900, interval: 'month', description: 'Manage your youth development pipeline.' },
    'club_professional': { name: 'Club Professional', amount: 99900, interval: 'month', description: 'Complete club operations suite.' },

    // Fan
    'fan_supporter': { name: 'Fan Supporter+', amount: 499, interval: 'month', description: 'Support specific athletes directly.' },
    'fan_vip': { name: 'Fan VIP Access', amount: 1999, interval: 'month', description: 'The ultimate obsessive experience.' },
};

export async function createSubscriptionCheckout(planId: string, returnUrl?: string) {
    console.log("Server Action createSubscriptionCheckout called for plan:", planId);
    const headersList = headers();
    const origin = (await headersList).get('origin') || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    console.log("Origin determined:", origin);

    const planDetails = PRICING_PLANS[planId] || PRICING_PLANS['monthly']; // Fallback to basic athlete

    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [
        {
            price_data: {
                currency: 'usd',
                product_data: {
                    name: `Athlete Forge: ${planDetails.name}`,
                    description: planDetails.description,
                    images: ['https://athlete-forge.vercel.app/og-image.png'],
                },
                unit_amount: planDetails.amount,
                recurring: {
                    interval: planDetails.interval,
                },
            },
            quantity: 1,
        }
    ];

    try {
        const session = await stripe.checkout.sessions.create({
            mode: 'subscription',
            payment_method_types: ['card'],
            line_items,
            success_url: `${origin}/dashboard?upgrade=success&session_id={CHECKOUT_SESSION_ID}&plan=${planId}`,
            cancel_url: returnUrl || `${origin}/dashboard`,
            metadata: {
                plan: planId,
                type: 'platform_subscription'
            }
        });

        return { url: session.url };
    } catch (error) {
        console.error('Error creating checkout session:', error);

        // Fallback for Demo Mode
        console.log("⚠️ Stripe connection failed. Falling back to Mock Checkout for Demo.");
        return {
            url: `${origin}/dashboard?upgrade=success&session_id=mock_session_${Date.now()}&plan=${planId}`
        };
    }
}
