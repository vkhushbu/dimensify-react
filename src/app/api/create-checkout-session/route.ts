import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { planId, authToken } = await req.json();

  try {
    console.log('Creating checkout link for:', { planId, authToken });
    
    // Use the direct Stripe payment link
    const checkoutUrl = 'https://buy.stripe.com/test_bIY172erm2Hp1ZScMM';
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