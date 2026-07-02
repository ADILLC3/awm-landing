import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getPackage } from "@/content/packages";

export async function POST(req: NextRequest) {
  try {
    const { packageId } = await req.json();
    const pkg = getPackage(packageId);

    if (!pkg) {
      return NextResponse.json(
        { error: "Paquete no encontrado." },
        { status: 400 }
      );
    }

    const origin =
      req.headers.get("origin") ??
      process.env.NEXT_PUBLIC_SITE_URL ??
      "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: pkg.priceCents,
            product_data: {
              name: pkg.name,
              description: pkg.desc,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        package_id: pkg.id,
        package_name: pkg.name,
      },
      success_url: `${origin}/gracias?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/#precios`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json(
      { error: "No se pudo iniciar el pago. Intenta de nuevo." },
      { status: 500 }
    );
  }
}
