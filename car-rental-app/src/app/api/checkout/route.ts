import { NextRequest } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export async function POST(request: NextRequest) {
  try {
    const { bookingId, customerEmail, amount, vehicleInfo } = await request.json();

    // Validate required fields
    if (!bookingId || !customerEmail || !amount || !vehicleInfo) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Create a Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${vehicleInfo.make} ${vehicleInfo.model}`,
              description: `Rental from ${vehicleInfo.pickupDate} to ${vehicleInfo.returnDate}`,
            },
            unit_amount: amount * 100, // Stripe uses cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${request.nextUrl.origin}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.nextUrl.origin}/booking?bookingId=${bookingId}`,
      customer_email,
      metadata: {
        bookingId: bookingId.toString(),
      },
    });

    return Response.json({ sessionId: session.id });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return Response.json({ error: 'Failed to create checkout session' }, { status: 500 });
  }
}