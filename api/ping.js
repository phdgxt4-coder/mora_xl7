const SB = "https://vioxcltlcurjbrmeliwa.supabase.co";

module.exports = async (req, res) => {
  res.setHeader("cache-control", "no-store");
  const key = process.env.SUPABASE_SECRET_KEY || "";
  if (!key) {
    res.status(200).json({ ok: false, error: "nokey" });
    return;
  }
  try {
    const r = await fetch(SB + "/rest/v1/visits?select=id&limit=1", {
      headers: { apikey: key, Authorization: "Bearer " + key, Accept: "application/json" },
    });
    res.status(200).json({ ok: r.ok, status: r.status });
  } catch (e) {
    res.status(200).json({ ok: false });
  }
};
