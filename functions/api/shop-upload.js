// Private customer photo upload -> Cloudflare R2 binding SHOP_UPLOADS.
// Photos are never stored in GitHub or served publicly. Owner downloads via
// Cloudflare dashboard / signed tooling using the uploadId in order metadata.
export async function onRequestPost({ request, env }) {
  if (!env.SHOP_UPLOADS) {
    return Response.json({ error: "Photo upload storage is not set up yet. Please message us to order prints." }, { status: 503 });
  }
  const form = await request.formData().catch(() => null);
  const file = form && form.get("photo");
  if (!file || typeof file === "string") return Response.json({ error: "No photo received." }, { status: 400 });
  if (file.size > 30 * 1024 * 1024) return Response.json({ error: "Photo is too large (30 MB max)." }, { status: 413 });
  if (!/^image\//.test(file.type || "")) return Response.json({ error: "Please upload an image file." }, { status: 400 });
  const uploadId = crypto.randomUUID();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "jpg";
  const key = `uploads/${new Date().toISOString().slice(0, 10)}/${uploadId}.${ext}`;
  let preset = {};
  try { preset = JSON.parse(String(form.get("preset") || "{}")); } catch { preset = {}; }
  preset = { ...preset, uploadId, fileName: file.name.slice(0, 120), sizeId: String(form.get("sizeId") || preset.sizeId || "").slice(0, 20) };
  await env.SHOP_UPLOADS.put(key, file.stream(), {
    httpMetadata: { contentType: file.type },
    customMetadata: {
      originalName: file.name.slice(0, 120),
      sizeId: preset.sizeId,
      crop: String(form.get("crop") || JSON.stringify(preset.crop || {})).slice(0, 500),
      preset: JSON.stringify(preset).slice(0, 1000),
    },
  });
  const presetKey = key.replace(/\.[a-z0-9]+$/i, "") + ".preset.json";
  await env.SHOP_UPLOADS.put(presetKey, JSON.stringify({ ...preset, originalKey: key }, null, 2), {
    httpMetadata: { contentType: "application/json" },
  });
  return Response.json({ uploadId, key, presetKey });
}
