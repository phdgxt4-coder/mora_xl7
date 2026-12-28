const SB = "https://vioxcltlcurjbrmeliwa.supabase.co";
const KEY = process.env.SUPABASE_ANON_KEY || "";
const crypto = require("crypto");

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

module.exports = async (req, res) => {
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method" });
    return;
  }
  try {
    const body = typeof req.body === "object" && req.body ? req.body : {};
    const h = req.headers || {};
    const ip = String(h["x-forwarded-for"] || "").split(",")[0].trim() || String(h["x-real-ip"] || "");
    const ua = String(h["user-agent"] || "").slice(0, 400);
    let city = h["x-vercel-ip-city"] || null;
    if (city) {
      try {
        city = decodeURIComponent(city);
      } catch (e) {}
    }
    const row = {
      ip: ip || null,
      ip_hash: ip ? crypto.createHash("sha256").update(ip + "|" + ua).digest("hex").slice(0, 32) : null,
      country: h["x-vercel-ip-country"] || null,
      city: city,
      region: h["x-vercel-ip-country-region"] || null,
      lat: num(h["x-vercel-ip-latitude"]),
      lon: num(h["x-vercel-ip-longitude"]),
      ua: ua || null,
      path: String(body.path || "/").slice(0, 300),
      referrer: body.referrer ? String(body.referrer).slice(0, 400) : null,
      kind: String(body.kind || "page").slice(0, 20),
    };
    const r = await fetch(SB + "/rest/v1/visits", {
      method: "POST",
      headers: {
        apikey: KEY,
        Authorization: "Bearer " + KEY,
        "content-type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });
    if (!r.ok) {
      let t = "";
      try {
        t = (await r.text()).slice(0, 200);
      } catch (e) {}
      res.status(502).json({ ok: false, s: r.status, e: t });
      return;
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(200).json({ ok: false });
  }
};
