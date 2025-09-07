import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  try {
    const { appointmentName, amount } = await req.json(); 
    // appointmentName: "Dr. Smith Consultation"
    // amount: 500 (in INR)

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"], 
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: { name: appointmentName },
            unit_amount: amount * 100, // convert to paise
          },
          quantity: 1, // always 1 appointment
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cancel`,
    });

    return Response.json({ id: session.id });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
