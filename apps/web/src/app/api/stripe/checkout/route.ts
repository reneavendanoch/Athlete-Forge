import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

export async function POST(req: Request) {
    try {
        const { tier_id, price, athlete_id, tier_name, type, amount, campaign_title } = await req.json();

        // Default to 'subscription' if not specified, but flexible for donations
        const mode = type === 'donation' ? 'payment' : 'subscription';

        let line_items;

        if (mode === 'subscription') {
            // For subscriptions, we typically use a price ID. 
            // For this demo, we'll create a price on the fly or use the mocked amount.
            // In production, you'd use a real Price ID from Stripe.
            line_items = [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `Athlete Forge: ${tier_name} Tier`,
                            description: `Monthly subscription to ${athlete_id}`,
                        },
                        unit_amount: Math.round(price * 100), // Stripe expects cents
                        recurring: {
                            interval: 'month',
                        },
                    },
                    quantity: 1,
                },
            ];
        } else {
            // One-time donation (Dream Fund)
            line_items = [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `Dream Fund: ${campaign_title}`,
                            description: `Contribution to ${athlete_id}'s goal`,
                        },
                        unit_amount: Math.round(amount * 100),
                    },
                    quantity: 1,
                },
            ];
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items,
            mode,
            success_url: `${BASE_URL}/athlete/${athlete_id}?success=true&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${BASE_URL}/athlete/${athlete_id}?canceled=true`,
            metadata: {
                athlete_id,
                tier_id: tier_id || 'donation',
                type: type || 'subscription',
            },
        });

        return NextResponse.json({ url: session.url });
    } catch (err) {
        console.error('Stripe Checkout Error:', err);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}
