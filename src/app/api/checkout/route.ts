import { NextResponse } from 'next/server';
import { createCheckout, lemonSqueezySetup } from '@lemonsqueezy/lemonsqueezy.js';

export async function POST(request: Request) {
  const { variantId } = await request.json();
  const storeId = process.env.LEMONSQUEEZY_STORE_ID;
  const apiKey = process.env.LEMONSQUEEZY_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'Lemon Squeezy API key is not configured' }, { status: 500 });
  }

  lemonSqueezySetup({
    apiKey,
    onError: (error) => {
      console.error('Lemon Squeezy Error:', error);
    },
  });

  if (!variantId) {
    return NextResponse.json({ error: 'Variant ID is required' }, { status: 400 });
  }

  if (!storeId) {
    return NextResponse.json({ error: 'Lemon Squeezy store ID is not configured' }, { status: 500 });
  }

  try {
    const { data: checkout, error } = await createCheckout(storeId, variantId, {
      productOptions: {
        redirectUrl: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
      },
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // The checkout object has a `data` property which contains the checkout URL
    return NextResponse.json({ url: checkout.data.attributes.url });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'An unexpected error occurred' }, { status: 500 });
  }
}
