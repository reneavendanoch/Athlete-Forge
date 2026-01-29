import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '@/lib/stripe';
import Stripe from 'stripe';

export async function POST(req: Request) {
    const body = await req.text();
    const signature = (await headers()).get('Stripe-Signature') as string;

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (error) {
        return new NextResponse(`Webhook Error: ${(error as Error).message}`, { status: 400 });
    }

    const session = event.data.object as Stripe.Checkout.Session;

    if (event.type === 'checkout.session.completed') {
        // Retrieve the subscription details from Stripe.
        const subscription = session.subscription;

        // Log the successful payment
        console.log(`💰 Payment successful for Session ID: ${session.id}`);
        console.log(`Metadata:`, session.metadata);

        // TODO: Update database with new subscription or donation
        // await db.users.update({ ... })
    }

    return new NextResponse('Webhook received', { status: 200 });
}
