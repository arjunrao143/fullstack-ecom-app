import Stripe from 'stripe';

// Initialize Stripe only if key is provided and valid
const stripeKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeKey && stripeKey !== 'sk_test_your_stripe_key' 
  ? new Stripe(stripeKey) 
  : null;

export default stripe;
