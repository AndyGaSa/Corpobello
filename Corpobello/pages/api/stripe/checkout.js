import Stripe from 'stripe';

// Replaces the abandoned next-stripe package (its published beta is missing
// dist/client and cannot be imported). Only the fixed reservation price can
// be bought through this endpoint; the client cannot choose amounts/prices.
const RESERVE_PRICE_ID = 'price_1JZuJhFXhsus6ZXxbXMOeKsX';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'This endpoint only supports POST' });
  }

  const { success_url: successUrl, cancel_url: cancelUrl } = req.body || {};
  const origin = `https://${req.headers.host}`;
  const isSameOrigin = (url) => {
    try {
      return new URL(url).origin === origin || new URL(url).origin === `http://${req.headers.host}`;
    } catch {
      return false;
    }
  };
  if (!isSameOrigin(successUrl) || !isSameOrigin(cancelUrl)) {
    return res.status(400).json({ message: 'Invalid redirect URL' });
  }

  if (
    !process.env.NEXT_PUBLIC_STRIPE_RESTRICTED_KEY ||
    process.env.NEXT_PUBLIC_STRIPE_RESTRICTED_KEY.startsWith('sk_demo')
  )
    return res.status(200).json({ demo: true, url: successUrl });
  try {
    const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_RESTRICTED_KEY);
    const session = await stripe.checkout.sessions.create({
      success_url: successUrl,
      cancel_url: cancelUrl,
      line_items: [{ price: RESERVE_PRICE_ID, quantity: 1 }],
      payment_method_types: ['card'],
      mode: 'payment',
    });
    return res.status(200).json({ id: session.id, url: session.url });
  } catch (error) {
    return res.status(500).json({ message: 'Could not create checkout session' });
  }
}
