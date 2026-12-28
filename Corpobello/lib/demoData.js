// Portfolio demo mode: no real Stripe/Mongo credentials are configured.
// Prices are illustrative and checkout is disabled without a test key.
export const demoPrices = [
  {
    id: 'demo_masaje_60',
    unit_amount: 3500,
    currency: 'eur',
    product: { name: 'Masaje terapéutico 60 min (demo)' },
  },
  {
    id: 'demo_masaje_90',
    unit_amount: 5000,
    currency: 'eur',
    product: { name: 'Masaje terapéutico 90 min (demo)' },
  },
];
export const demoEvents = [
  {
    _id: 'demo1',
    title: 'Sesión de masaje relajante',
    description: 'Evento de demostración del portfolio.',
    date: '2026-12-20',
    img: '',
  },
];
export async function getPrices() {
  const key = process.env.NEXT_PUBLIC_STRIPE_RESTRICTED_KEY;
  if (!key || key.startsWith('sk_demo')) return demoPrices;
  try {
    const Stripe = (await import('stripe')).default;
    const stripe = new Stripe(key, { apiVersion: '2020-08-27' });
    const prices = await stripe.prices.list({ active: true, limit: 10, expand: ['data.product'] });
    return prices.data;
  } catch {
    return demoPrices;
  }
}
export async function safeGet(axios, url, fallback) {
  try {
    const { data } = await axios.get(url);
    return Array.isArray(fallback) && !Array.isArray(data) ? fallback : data;
  } catch {
    return fallback;
  }
}
