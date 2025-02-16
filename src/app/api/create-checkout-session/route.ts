import { NextResponse } from 'next/server';

type PlanId = 'spark' | 'ignite' | 'blaze';

const PAYMENT_LINKS: Record<PlanId, string> = {
  spark: 'https://buy.stripe.com/test_bIY172erm2Hp1ZScMM',
  ignite: 'https://buy.stripe.com/test_eVa02Ycje3Lt7kceUV',
  blaze: 'https://buy.stripe.com/test_aEU3fadni81JfQI146'
};

export async function POST(req: Request) {
  const { planId, authToken } = await req.json();
  const typedPlanId = planId as PlanId;

  try {
    console.log('Creating checkout link for:', { planId, authToken });
    
    // Get the correct payment link for the plan
    const checkoutUrl = PAYMENT_LINKS[typedPlanId];
    if (!checkoutUrl) {
      return NextResponse.json({ error: 'Invalid plan ID' }, { status: 400 });
    }

    const successUrl = encodeURIComponent(`${req.headers.get('origin')}/pricing?plan=${planId}`);
    const cancelUrl = encodeURIComponent(`${req.headers.get('origin')}/pricing`);

    const url = `${checkoutUrl}?success_url=${successUrl}&cancel_url=${cancelUrl}`;
    console.log('Checkout URL:', url);

    return NextResponse.json({ url });
  } catch (error: any) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Error creating checkout link' }, { status: 500 });
  }
} 