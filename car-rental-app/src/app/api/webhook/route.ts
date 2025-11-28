import { NextRequest } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = request.headers.get('stripe-signature')!;
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

  let event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return Response.json({ error: 'Webhook signature verification failed' }, { status: 400 });
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      
      // Update booking status to confirmed
      const bookingId = session.metadata?.bookingId;
      
      if (bookingId) {
        const { error } = await supabase
          .from('bookings')
          .update({ 
            status: 'confirmed',
            payment_intent_id: session.payment_intent,
            payment_status: 'paid'
          })
          .eq('id', bookingId);

        if (error) {
          console.error('Error updating booking status:', error);
          return Response.json({ error: 'Failed to update booking status' }, { status: 500 });
        }

        // Send confirmation email
        await sendConfirmationEmail(session.customer_details?.email, bookingId);
      }
      break;
      
    case 'payment_intent.payment_failed':
      const paymentIntent = event.data.object;
      console.log(`Payment failed for payment intent ${paymentIntent.id}`);
      // Handle failed payment
      break;
      
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return Response.json({ received: true });
}

// Function to send confirmation email
async function sendConfirmationEmail(email: string | undefined, bookingId: string) {
  if (!email) {
    console.error('No email provided for confirmation');
    return;
  }

  try {
    // In a real application, you would use Resend to send the email
    // For now, we'll just log the action
    console.log(`Confirmation email sent to ${email} for booking ${bookingId}`);
    
    // Example of how you would use Resend in a real app:
    /*
    await resend.emails.send({
      from: 'onboarding@resend.dev', // Replace with your domain
      to: email,
      subject: 'Your Car Rental Confirmation',
      html: `<p>Thank you for your booking! Your booking ID is ${bookingId}.</p>`,
    });
    */
  } catch (error) {
    console.error('Error sending confirmation email:', error);
  }
}