// mora_xl7 — site runtime (optimized)
const SB = "https://tmxvjezrydvuncpgeidg.supabase.co";
const SKEY = "sb_publishable_q_WmOkLkw02VO1jkmECnjA_uFIbsbD6";
const CACHE = "mora_v2";
const SEED = {
  texts: {
    header: "root@my-world:~#", status: "SYSTEM ONLINE", name: "اسمك هنا",
    tag: "مش بستنى الفرصة، أنا اللي بصنعها", hello: "",
    t_identity: "الهوية", s_identity: "identity.sh",
    t_gallery: "معرض الصور", s_gallery: "/cameras",
    t_projects: "مشاريعي", s_projects: "/projects",
    t_contact: "تواصل معايا", s_contact: "/connect"
  },
  photo: "", gallery: ["", "", "", "", "", ""],
  projects: [
    ["المشروع الأول", "وصف قصير للمشروع", "#"],
    ["المشروع التاني", "وصف قصير للمشروع", "#"],
    ["المشروع التالت", "وصف قصير للمشروع", "#"],
    ["المشروع الرابع", "وصف قصير للمشروع", "#"],
    ["المشروع الخامس", "وصف قصير للمشروع", "#"]
  ],
  links: [
    ["✈️", "تليجرام", "https://t.me/"],
    ["🎵", "تيك توك", "https://tiktok.com/"],
    ["👥", "فيسبوك", "https://facebook.com/"],
    ["💬", "واتساب", "https://wa.me/"]
  ],
  sections: { identity: true, gallery: true, projects: true, contact: true },
  song: null, bugs: null
};

let ME = SEED;
const $ = id => document.getElementById(id);
const C = ["#00ff6a", "#ff1f4b", "#a63dff"];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = () => innerWidth < 600;

const art = (i, t) =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"400\" height=\"300\"><rect width=\"400\" height=\"300\" fill=\"#10061f\"/><path d=\"M0 250L400 100M0 100L400 260\" stroke=\"${C[i % 3]}\" opacity=\".5\"/><text x=\"200\" y=\"170\" font-family=\"monospace\" font-size=\"48\" fill=\"${C[i % 3]}\" text-anchor=\"middle\">${t}</text></svg>`
  );

/* ---- lightbox ---- */
const zoom = s => {
  const b = $("box");
  b.firstChild.src = s;
  b.firstChild.style.transform = "";
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  b.showModal();
};
$("box").onclick = e => { if (e.target === $("box")) $("box").close(); };
$("box").addEventListener("close", () => {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
});

/* ---- helpers ---- */
function row(to, i, icon, title, sub, url, hint, idx) {
  const a = document.createElement("a");
  a.className = "row";
  a.href = url;
  if (url !== "#") { a.target = "_blank"; a.rel = "noopener"; }
  a.dataset.i = idx === undefined ? i : idx;
  a.style.setProperty("--c", C[i % 3]);
  a.innerHTML = "<i></i><span><b></b><small></small></span><em></em>";
  const q = s => a.querySelector(s);
  q("i").textContent = icon;
  q("b").textContent = title;
  q("small").textContent = sub;
  q("em").textContent = hint;
  $(to).append(a);
}

function gnorm(g) {
  if (g && typeof g === "object")
    return {
      u: g.u || "",
      z: typeof g.z === "number" && g.z > 0 ? g.z : 1,
      x: typeof g.x === "number" ? g.x : 50,
      y: typeof g.y === "number" ? g.y : 50
    };
  return { u: (typeof g === "string" ? g : "") || "", z: 1, x: 50, y: 50 };
}

function norm(d) {
  const m = JSON.parse(JSON.stringify(SEED));
  if (!d || typeof d !== "object") return m;
  for (const k of ["texts", "sections"]) {
    if (d[k] && typeof d[k] === "object") Object.assign(m[k], d[k]);
  }
  for (const k of ["photo", "gallery", "projects", "links"]) {
    if (k === "photo" ? typeof d[k] === "string" : Array.isArray(d[k])) m[k] = d[k];
  }
  if (Array.isArray(d.deleted)) m.deleted = d.deleted;
  if (Array.isArray(d.gallery)) m.gallery = d.gallery.map(gnorm);
  if (Array.isArray(d.bugs)) m.bugs = d.bugs;
  else if (d.bugs === null) m.bugs = null;
  m.song = d.song && d.song.url ? { url: d.song.url, title: d.song.title || "" } : null;
  return m;
}

function head(id, t, sub) {
  const el = $(id);
  if (!el) return;
  const h = el.querySelector("h2");
  if (!h) return;
  const sm = h.querySelector("small");
  const tn = h.querySelector(".htitle") || (h.firstChild && h.firstChild.nodeType === 3 ? h.firstChild : null);
  if (tn) tn.textContent = t;
  if (sm) sm.textContent = sub;
}

function sec(id, on) {
  const el = $(id);
  if (el) el.style.display = on ? "" : "none";
}

/* ---- audio ---- */
let audioEl = null, songUrl = "", muted = false;
try { muted = localStorage.getItem("mora_mute") === "1"; } catch (_) {}

function setupSong(song) {
  const btn = $("mute");
  const url = song && song.url ? song.url : "";
  if (url === songUrl) {
    if (btn) btn.classList.toggle("on", !!url);
    return;
  }
  songUrl = url;
  const el = $("song");
  if (!url) {
    try { el.pause(); el.removeAttribute("src"); } catch (_) {}
    audioEl = null;
    if (btn) btn.classList.remove("on");
    return;
  }
  audioEl = el;
  el.src = url;
  el.loop = true;
  el.preload = "auto";
  el.muted = muted;
  if (btn) {
    btn.classList.add("on");
    btn.textContent = muted ? "🔇" : "🔊";
    btn.onclick = () => {
      muted = !muted;
      audioEl.muted = muted;
      btn.textContent = muted ? "🔇" : "🔊";
      try { localStorage.setItem("mora_mute", muted ? "1" : "0"); } catch (_) {}
      if (!muted) audioEl.play().catch(() => {});
    };
  }
  const go = () => {
    if (audioEl && audioEl.paused && !document.hidden) audioEl.play().catch(() => {});
  };
  go();
  ["pointerdown", "touchstart", "keydown", "scroll"].forEach(ev =>
    addEventListener(ev, go, { passive: true, once: true })
  );
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { try { audioEl && audioEl.pause(); } catch (_) {} }
    else go();
  });
}

/* ---- render ---- */
function renderAll() {
  const T = ME.texts || {}, S = ME.sections || {};
  $("hdr").textContent = T.header || "";
  $("st").textContent = T.status || "";
  head("sec-identity", T.t_identity, T.s_identity);
  head("sec-gallery", T.t_gallery, T.s_gallery);
  head("sec-projects", T.t_projects, T.s_projects);
  head("sec-contact", T.t_contact, T.s_contact);
  const h = new Date().getHours();
  $("hello").textContent = T.hello || ((h < 12 ? "صباح الفل" : "مساء الفل") + "، نوّرت عالمي 👋");
  $("name").textContent = T.name || "";
  $("tag").textContent = T.tag || "";
  $("me").src = ME.photo || art(0, "PHOTO");
  $("me").onclick = () => zoom($("me").src);

  const g = $("cams");
  g.textContent = "";
  const gal = (ME.gallery || []).map(gnorm);
  gal.forEach((src, i) => {
    const b = document.createElement("button");
    const im = new Image();
    const s = document.createElement("span");
    im.loading = "lazy";
    im.decoding = "async";
    im.src = (src && src.u) || art(i, "IMG_0" + (i + 1));
    im.alt = "صورة " + (i + 1);
    im.style.objectPosition = (src && src.x !== undefined ? src.x : 50) + "% " + (src && src.y !== undefined ? src.y : 50) + "%";
    im.style.setProperty("--z", (src && src.z) || 1);
    s.textContent = "CAM 0" + (i + 1);
    b.dataset.i = i;
    b.append(im, s);
    b.onclick = () => {
      if (window.__moraAdmin) { window.__moraAdmin.img(i); return; }
      zoom(im.src);
    };
    g.append(b);
  });

  const w = $("works");
  w.textContent = "";
  const prj = (ME.projects || []).map((p, i) => ({ p, i })).filter(o => o.p && (o.p[0] || o.p[1] || o.p[2]));
  prj.forEach((o, k) => row("works", k, "📁", o.p[0] || "", o.p[1] || "", o.p[2] || "#", "OPEN", o.i));

  const lk = $("links");
  lk.textContent = "";
  const lks = (ME.links || []).map((l, i) => ({ l, i })).filter(o => o.l && o.l[2] && String(o.l[2]).trim());
  lks.forEach((o, k) => row("links", k, o.l[0] || "🔗", o.l[1] || "", "", String(o.l[2]).trim(), "CONNECT", o.i));

  sec("sec-identity", S.identity !== false);
  sec("sec-gallery", S.gallery !== false && gal.length > 0);
  sec("sec-projects", S.projects !== false && prj.length > 0);
  sec("sec-contact", S.contact !== false && lks.length > 0);
  setupSong(ME.song);
  try { window.__moraBind && window.__moraBind(); } catch (_) {}
  try { window.__moraBugsSync && window.__moraBugsSync(); } catch (_) {}
}

/* ---- data load ---- */
try {
  const c = localStorage.getItem(CACHE);
  if (c) ME = norm(JSON.parse(c));
} catch (_) {}
renderAll();

let lastJson = "";
function pull() {
  return fetch(SB + "/rest/v1/mora_content?id=eq.1&select=data", {
    headers: { apikey: SKEY, Authorization: "Bearer " + SKEY, Accept: "application/json" },
    cache: "no-store"
  })
    .then(r => (r.ok ? r.json() : null))
    .then(a => {
      const d = a && a[0] && a[0].data;
      if (!d) return;
      const jj = JSON.stringify(d);
      if (jj === lastJson) return;
      lastJson = jj;
      ME = norm(d);
      try { localStorage.setItem(CACHE, JSON.stringify(d)); } catch (_) {}
      renderAll();
    })
    .catch(() => {});
}
pull();
setInterval(() => { if (!document.hidden && !window.__moraNoPoll) pull(); }, 25000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && !window.__moraNoPoll) pull();
});

/* ---- clock ---- */
const clockEl = $("clock");
setInterval(() => { clockEl.textContent = new Date().toLocaleTimeString("en-GB"); }, 1000);

/* ---- click particles ---- */
addEventListener("pointerdown", e => {
  if (calm || $("box").open) return;
  for (let i = 0; i < 8; i++) {
    const s = document.createElement("i");
    s.className = "hit";
    s.textContent = "01"[i % 2];
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${C[i % 3]}`;
    document.body.append(s);
    const a = i * 0.785;
    s.animate(
      [{ opacity: 1 }, { transform: `translate(${Math.cos(a) * 60}px,${Math.sin(a) * 60}px)`, opacity: 0 }],
      500
    ).onfinish = () => s.remove();
  }
}, { passive: true });
