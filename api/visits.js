const VISITS_SB = "https://vioxcltlcurjbrmeliwa.supabase.co";
const OLD_SB = "https://tmxvjezrydvuncpgeidg.supabase.co";
const OLD_KEY = "sb_publishable_q_WmOkLkw02VO1jkmECnjA_uFIbsbD6";
const ADMIN_EMAIL = "mora-admin@mora-xl7.local";

module.exports = async (req, res) => {
  res.setHeader("cache-control", "no-store");
  try {
    const body = typeof req.body === "object" && req.body ? req.body : {};
    const pw = typeof body.password === "string" ? body.password : "";
    if (!pw) {
      res.status(401).json({ ok: false, error: "password" });
      return;
    }
    const auth = await fetch(OLD_SB + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { apikey: OLD_KEY, "content-type": "application/json" },
      body: JSON.stringify({ email: ADMIN_EMAIL, password: pw }),
    });
    if (!auth.ok) {
      res.status(401).json({ ok: false, error: "password" });
      return;
    }
    const key = process.env.SUPABASE_SECRET_KEY || "";
    if (!key) {
      res.status(200).json({ ok: true, paused: true, visits: [] });
      return;
    }
    const r = await fetch(VISITS_SB + "/rest/v1/visits?select=*&order=ts.desc&limit=300", {
      headers: { apikey: key, Authorization: "Bearer " + key, Accept: "application/json" },
    });
    if (!r.ok) {
      res.status(200).json({ ok: true, paused: true, visits: [] });
      return;
    }
    const visits = await r.json();
    res.status(200).json({ ok: true, visits: Array.isArray(visits) ? visits : [] });
  } catch (e) {
    res.status(200).json({ ok: true, paused: true, visits: [], error: String(e).slice(0, 80) });
  }
};
