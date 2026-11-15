import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const body = await req.json();
    const { items } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return Response.json({ error: 'No items provided' }, { status: 400 });
    }

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) {
      console.error('STRIPE_SECRET_KEY not set');
      return Response.json({ error: 'Payment not configured' }, { status: 500 });
    }

    const origin = req.headers.get("origin") || req.headers.get("referer")?.replace(/\/$/, "") || "http://localhost:3000";

    const params = new URLSearchParams();
    params.append("mode", "payment");
    params.append("success_url", `${origin}/?checkout=success`);
    params.append("cancel_url", `${origin}/?checkout=cancelled`);
    params.append("metadata[base44_app_id]", Deno.env.get("BASE44_APP_ID") || "");

    items.forEach((item, i) => {
      params.append(`line_items[${i}][price]`, item.priceId);
      params.append(`line_items[${i}][quantity]`, String(item.qty));
    });

    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${stripeKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params,
    });

    const sessionData = await response.json();

    if (sessionData.error) {
      console.error('Stripe error:', sessionData.error);
      return Response.json({ error: sessionData.error.message }, { status: 500 });
    }

    return Response.json({ url: sessionData.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});