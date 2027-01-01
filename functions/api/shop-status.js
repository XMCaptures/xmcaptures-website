export async function onRequestGet({ env }) {
  return Response.json({
    stripe: Boolean(env.STRIPE_SECRET_KEY),
    uploads: Boolean(env.SHOP_UPLOADS),
  });
}
