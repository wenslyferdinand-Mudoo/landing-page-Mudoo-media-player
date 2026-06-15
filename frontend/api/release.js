// Vercel serverless function — proxy for the Firebase-hosted version JSON
// Used as a CORS-safe fallback by the frontend's useRelease hook.

const VERSION_URL =
  process.env.MUDOO_VERSION_URL ||
  "https://mudoo-7535e.web.app/mudoo-version.json";

const setCors = (res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");
};

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") {
    return res.status(405).json({ success: false, error: "method_not_allowed" });
  }

  try {
    const upstream = await fetch(`${VERSION_URL}?ts=${Date.now()}`, {
      headers: { Accept: "application/json" },
    });
    if (!upstream.ok) {
      return res
        .status(502)
        .json({ success: false, error: `upstream_${upstream.status}` });
    }
    const json = await upstream.json();
    return res.status(200).json(json);
  } catch (err) {
    console.error("[release] upstream fail:", err);
    return res.status(502).json({ success: false, error: "upstream_unreachable" });
  }
}
