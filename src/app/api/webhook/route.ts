import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { API } from "@/utils";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16'
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: Request) {
  console.log('Webhook endpoint hit');

  try {
    const body = await req.text();
    const headersList = await headers();
    const sig = headersList.get('stripe-signature');

    if (!sig) {
      console.error('No Stripe signature found');
      return NextResponse.json({ error: 'No signature found' }, { status: 400 });
    }

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return NextResponse.json({ error: err.message }, { status: 400 });
    }

    // Handle the event
    switch (event.type) {
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log("Payment succeeded:", paymentIntent.amount);
        
        // Determine plan based on amount
        let plan;
        let planType;
        switch (paymentIntent.amount) {
          case 200: // $2.00
            plan = 'spark';
            planType = 'BASIC_CREDITS';
            break;
          case 500: // $5.00
            plan = 'ignite';
            planType = 'MIDDLE_CREDITS';
            break;
          case 1000: // $10.00
            plan = 'blaze';
            planType = 'HIGH_CREDITS';
            break;
        }

        if (plan && global.paymentEventController) {
          // Send event for UI update
          const encoder = new TextEncoder();
          const eventData = `data: ${JSON.stringify({ 
            plan,
            planType,
            isNewPlan: true,
            creditType: planType
          })}\n\n`;
          console.log('Sending event:', eventData);
          global.paymentEventController.enqueue(encoder.encode(eventData));
          console.log(`Plan ${plan} activated`);

          // Update backend with plan type
          try {
            const authToken = global.authToken;
            console.log('Using auth token from global:', authToken);

            if (!authToken) {
              console.error('No auth token found in global');
              return NextResponse.json({ error: 'No auth token found' }, { status: 400 });
            }

            // Send credit_type as query parameter
            const response = await fetch(`${API.backendBase}/update/price/plan?credit_type=${planType}`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
              }
            });

            const responseText = await response.text();
            console.log('Backend plan update response:', responseText);
            try {
              const data = JSON.parse(responseText);
              if (data.data?.generationLeft) {
                // Store generations count in localStorage
                try {
                  global.paymentEventController.enqueue(
                    encoder.encode(`data: ${JSON.stringify({ 
                      plan,
                      generationsLeft: data.data.generationLeft 
                    })}\n\n`)
                  );
                } catch (error) {
                  // Silently handle closed controller error
                  console.log('Controller closed before sending generations update');
                }
              }
            } catch (error) {
              console.error('Error parsing response:', error);
            }
          } catch (error) {
            console.error('Error updating backend plan:', error);
          }
        } else {
          console.log('Missing plan or controller:', { plan, hasController: !!global.paymentEventController });
        }
        return NextResponse.json({ received: true });

      case "payment_intent.payment_failed":
        const failedPayment = event.data.object as Stripe.PaymentIntent;
        console.log("Payment failed:", {
          amount: failedPayment.amount,
          error: failedPayment.last_payment_error?.message
        });
        return NextResponse.json({ received: true });

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error('Error:', err);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
} 