"use client";

import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export default function CheckoutButton({ items }) {
  const handleCheckout = async () => {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify( {
        appointmentName : "Yalakala nithin",
        amount : 500

      } ),
    });

    const data = await res.json();

    const stripe = await stripePromise; // ✅ await inside function
    await stripe.redirectToCheckout({ sessionId: data.id });
  };

  return (
    <button
      onClick={handleCheckout}
      className="px-4 py-2 bg-black text-white rounded-lg"
    >
      Checkout
    </button>
  );
}
