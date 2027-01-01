// Stripe Checkout for XMCaptures Shop.
// Prices are validated server-side from /content.json — client prices are ignored.
// Requires Pages env: STRIPE_SECRET_KEY (secret). Webhook: STRIPE_WEBHOOK_SECRET.

export function validateCart(items, shop) {
  if (!Array.isArray(items) || !items.length || items.length > 50) throw new Error("Cart is empty.");
  const lines = [];
  for (const item of items) {
    const qty = Math.max(1, Math.min(99, parseInt(item.qty, 10) || 1));
    if (item.type === "print") {
      const size = (shop.printSizes || []).find((s) => s.id === item.sizeId);
      if (!size) throw new Error("Unknown print size.");
      let cents = Math.round((+size.price || 0) * 100);
      const finishes = String(shop.finishesText || "Glossy\nMatte").split("\n").map((x) => x.trim()).filter(Boolean);
      const finish = finishes.includes(item.finish) ? item.finish : (finishes[0] || "Glossy");
      let name = `Photo print ${size.label} (${finish})`;
      let frame = null;
      if (item.frame) {
        frame = (shop.frameAddons || []).find((f) => f.sizeId === size.id);
        if (!frame) throw new Error("Frame not available for that size.");
        cents += Math.round((+frame.price || 0) * 100);
        name += ` with ${frame.label}`;
      }
      if (!item.uploadId) throw new Error("Print photo upload missing.");
      const pr = item.preset || {};
      const preset = {
        sizeId: size.id, sizeLabel: size.label,
        finish,
        frame: !!item.frame, frameLabel: item.frame ? (frame?.label || "") : "",
        qty, fileName: String(pr.fileName || item.fileName || "").slice(0, 120),
        uploadId: item.uploadId,
      };
      lines.push({ name, cents, qty, preset, meta: `print preset:${JSON.stringify(preset)}`.slice(0, 480) });
    } else if (item.type === "frame") {
      const fp = shop.frameProduct || {};
      const sizes = (Array.isArray(fp.sizes) && fp.sizes.length) ? fp.sizes
        : (shop.frameAddons || []).filter((a) => a.sizeId !== "5x7").map((a) => ({ id: a.sizeId, label: a.sizeId, price: a.price }));
      const size = sizes.find((s) => s.id === item.sizeId);
      if (!size) throw new Error("Unknown frame size.");
      const colors = String(fp.colorsText || "Black\nWhite").split("\n").map((x) => x.trim()).filter(Boolean);
      const color = colors.includes(item.color) ? item.color : (colors[0] || "Black");
      const preset = { productId: "custom-frame", name: fp.name || "Custom Frame", category: "Custom Frames",
        options: { "Frame size": size.label, "Frame color": color }, qty, fileName: "", uploadId: "" };
      lines.push({ name: `${fp.name || "Custom Frame"} ${size.label} — ${color}`,
        cents: Math.round((+size.price || 0) * 100), qty,
        preset, presetKind: "custom", meta: `custom preset:${JSON.stringify(preset)}`.slice(0, 480) });
    } else if (item.type === "custom") {
      const DEFS = {
        shirt: { key: "shirtProduct", cat: "Custom T-Shirts", sizeLabel: "Shirt size",
          opts: [["Shirt color", "colorsText"], ["Placement", "placementsText"]] },
        sticker: { key: "stickerProduct", cat: "Custom Stickers", sizeLabel: "Sticker size", tiers: true,
          opts: [["Shape", "shapesText"], ["Finish", "finishesText"]] },
        button: { key: "buttonProduct", cat: "Custom Buttons", sizeLabel: "Button size",
          opts: [["Shape", "shapesText"], ["Finish", "finishesText"]] },
      };
      const def = DEFS[item.kind];
      if (!def) throw new Error("Unknown custom product.");
      const p = shop[def.key] || {};
      if (p.hidden === true) throw new Error("That product is not available.");
      const size = (p.sizes || []).find((s) => s.id === item.sizeId);
      if (!size) throw new Error("Unknown size.");
      if (!item.uploadId) throw new Error(`Please upload your picture for ${p.name || def.cat}.`);
      const cqty = Math.max(1, Math.min(999, parseInt(item.qty, 10) || 1));
      const chosen = { [def.sizeLabel]: size.label };
      for (const [label, field] of def.opts) {
        const vals = String(p[field] || "").split("\n").map((x) => x.trim()).filter(Boolean);
        const v = item.options && item.options[label];
        chosen[label] = vals.includes(v) ? v : (vals[0] || "");
      }
      let cents = Math.round((+size.price || 0) * 100);
      if (def.tiers) {
        let disc = 0;
        for (const t of p.tiers || []) if (cqty >= (+t.minQty || 1)) disc = Math.max(disc, +t.discount || 0);
        cents = Math.round(cents * (1 - disc / 100));
      }
      const detail = Object.entries(chosen).map(([k, v]) => `${k}: ${v}`).join(" · ");
      const preset = { productId: item.kind, name: p.name || def.cat, category: def.cat, options: chosen,
        qty: cqty, fileName: String(item.fileName || "").slice(0, 120), uploadId: item.uploadId };
      lines.push({ name: `${p.name || def.cat} — ${detail}`, cents, qty: cqty,
        preset, presetKind: "custom", meta: `custom preset:${JSON.stringify(preset)}`.slice(0, 480) });
    } else if (item.type === "product") {
      const p = (shop.products || []).find((x) => x.id === item.productId && x.hidden !== true);
      if (!p) throw new Error("Unknown product.");
      const optionDefs = String(p.optionsText || "").split("\n").map((line) => {
        const i = line.indexOf(":"); if (i < 0) return null;
        const label = line.slice(0, i).trim();
        const values = line.slice(i + 1).split("|").map((v) => v.trim()).filter(Boolean);
        return label && values.length ? { label, values } : null;
      }).filter(Boolean);
      if (!optionDefs.length) {
        const variants = String(p.variantsText || "").split("\n").map((x) => x.trim()).filter(Boolean);
        if (variants.length) optionDefs.push({ label: "Choose", values: variants });
      }
      const chosen = {};
      for (const def of optionDefs) {
        const v = item.options && item.options[def.label];
        chosen[def.label] = def.values.includes(v) ? v : def.values[0];
      }
      if (p.uploadArt && !item.uploadId) throw new Error(`Please upload your picture for ${p.name}.`);
      const detail = Object.entries(chosen).map(([k, v]) => `${k}: ${v}`).join(" · ");
      const preset = { productId: p.id, name: p.name, category: p.category || "", options: chosen, qty,
        fileName: String(item.fileName || "").slice(0, 120), uploadId: item.uploadId || "" };
      lines.push({ name: p.name + (detail ? ` — ${detail}` : ""), cents: Math.round((+p.price || 0) * 100), qty,
        preset, presetKind: "custom", meta: `custom preset:${JSON.stringify(preset)}`.slice(0, 480) });
    } else {
      throw new Error("Unknown cart item.");
    }
  }
  return lines;
}

export async function createCheckoutSession({ env, origin, items, fulfillment, shop, fetchImpl = fetch }) {
  const lines = validateCart(items, shop);
  const subtotal = lines.reduce((a, l) => a + l.cents * l.qty, 0);
  const shipping = fulfillment === "shipping" && subtotal < Math.round((+shop.freeShippingOver || 75) * 100)
    ? Math.round((+shop.shippingFlat || 6.95) * 100) : 0;
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${origin}/?shop=success#shop`);
  params.set("cancel_url", `${origin}/?shop=cancel#shop`);
  params.set("phone_number_collection[enabled]", "true");
  if (fulfillment === "shipping") params.set("shipping_address_collection[allowed_countries][0]", "US");
  lines.forEach((l, i) => {
    params.set(`line_items[${i}][quantity]`, String(l.qty));
    params.set(`line_items[${i}][price_data][currency]`, "usd");
    params.set(`line_items[${i}][price_data][unit_amount]`, String(l.cents));
    params.set(`line_items[${i}][price_data][product_data][name]`, l.name);
    params.set(`line_items[${i}][price_data][product_data][metadata][xm]`, l.meta);
  });
  if (shipping > 0) {
    const i = lines.length;
    params.set(`line_items[${i}][quantity]`, "1");
    params.set(`line_items[${i}][price_data][currency]`, "usd");
    params.set(`line_items[${i}][price_data][unit_amount]`, String(shipping));
    params.set(`line_items[${i}][price_data][product_data][name]`, "Shipping");
  }
  params.set("metadata[fulfillment]", fulfillment === "shipping" ? "shipping" : "pickup");
  params.set("metadata[order_summary]", lines.map((l) => `${l.qty}x ${l.name} [${l.meta}]`).join("; ").slice(0, 480));
  lines.filter((l) => l.preset).slice(0, 20).forEach((l, i) => {
    params.set(`metadata[${l.presetKind === "custom" ? "custom" : "print"}_preset_${i + 1}]`, JSON.stringify(l.preset).slice(0, 480));
  });
  const res = await fetchImpl("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) throw new Error(data?.error?.message || "Stripe checkout could not start.");
  return data;
}

export async function onRequestPost({ request, env }) {
  if (!env.STRIPE_SECRET_KEY) {
    return Response.json({ error: "Online checkout is being set up. Please message us and the XMCaptures Team will help you order." }, { status: 503 });
  }
  const body = await request.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid cart." }, { status: 400 });
  const origin = new URL(request.url).origin;
  const content = await fetch(`${origin}/content.json`).then((r) => r.json()).catch(() => null);
  if (!content?.shop) return Response.json({ error: "Shop is not available." }, { status: 503 });
  try {
    const session = await createCheckoutSession({ env, origin, items: body.items, fulfillment: body.fulfillment, shop: content.shop });
    return Response.json({ url: session.url });
  } catch (e) {
    return Response.json({ error: e.message || "Checkout failed." }, { status: 400 });
  }
}
