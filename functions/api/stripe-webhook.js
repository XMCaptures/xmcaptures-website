// Stripe webhook: verify signature, then email the order to XMCaptures
// through the existing Un-static form (owner copy + customer copy).
async function verify(payload, header, secret) {
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  if (!parts.t || !parts.v1) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${parts.t}.${payload}`));
  const hex = [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return hex === parts.v1;
}

export async function onRequestPost({ request, env }) {
  if (!env.STRIPE_WEBHOOK_SECRET) return new Response("Webhook not configured", { status: 503 });
  const payload = await request.text();
  const ok = await verify(payload, request.headers.get("stripe-signature") || "", env.STRIPE_WEBHOOK_SECRET);
  if (!ok) return new Response("Bad signature", { status: 400 });
  const event = JSON.parse(payload);
  if (event.type === "checkout.session.completed") {
    const s = event.data.object;
    const email = s.customer_details?.email || "";
    const name = s.customer_details?.name || "Customer";
    const total = ((s.amount_total || 0) / 100).toFixed(2);
    const presets = Object.keys(s.metadata || {})
      .filter((k) => k.startsWith("print_preset_") || k.startsWith("custom_preset_"))
      .sort()
      .map((k) => {
        try {
          const pr = JSON.parse(s.metadata[k]);
          if (k.startsWith("custom_")) {
            const opts = Object.entries(pr.options || {}).map(([a, b]) => `${a}: ${b}`).join(", ");
            return `${pr.name || pr.productId} (${pr.category || "custom"}), ${opts}, qty ${pr.qty}, file ${pr.fileName || "none"}, upload ${pr.uploadId || "none"} | preset JSON: ${s.metadata[k]}`;
          }
          return `${pr.sizeLabel || pr.sizeId} ${pr.finish || ""}${pr.frame ? ", with " + (pr.frameLabel || "frame") : ", no frame"}, qty ${pr.qty}, file ${pr.fileName}, upload ${pr.uploadId} | preset JSON: ${s.metadata[k]}`;
        } catch { return s.metadata[k]; }
      });
    const message = [
      "XMCAPTURES SHOP ORDER",
      "",
      `Order: ${s.id}`,
      `Total paid: $${total}`,
      `Fulfillment: ${s.metadata?.fulfillment || "pickup"}`,
      "",
      "ITEMS",
      s.metadata?.order_summary || "(see Stripe dashboard)",
      ...(presets.length ? ["", "ORDER DETAILS (size, options, uploaded files)", ...presets] : []),
      "",
      "CUSTOMER",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${s.customer_details?.phone || ""}`,
      "",
      "WHAT HAPPENS NEXT",
      "1. Our designer checks every photo/design. If there is a problem, the XMCaptures Team will reach out. For stickers, we send a proof to approve before printing.",
      s.metadata?.fulfillment === "shipping"
        ? "2. We will email you when it ships."
        : "2. We will email you when it is ready for pickup at Hmong Village Booth #49.",
    ].join("\n");
    await fetch("https://forms.un-static.com/forms/d8b0ffd41d7ff561844c3eea6ab867a229287479/ajax", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email: email || "xmcaptures@gmail.com", message }),
    }).catch(() => {});
  }
  return Response.json({ received: true });
}
