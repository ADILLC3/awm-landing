import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  // Thrown only when a checkout is actually attempted without configuration,
  // not at build time, so the site still builds without Stripe keys set.
  console.warn(
    "STRIPE_SECRET_KEY no está configurada. El checkout no funcionará hasta que la agregues en .env.local"
  );
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2024-06-20",
});
