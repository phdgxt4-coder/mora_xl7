// ===== عدّل بياناتك من هنا =====
const SB = "https://tmxvjezrydvuncpgeidg.supabase.co",
  SKEY = "sb_publishable_q_WmOkLkw02VO1jkmECnjA_uFIbsbD6",
  CACHE = "mora_v2";
const SEED = {
  texts: {
    header: "root@my-world:~#",
    status: "SYSTEM ONLINE",
    name: "اسمك هنا",
    tag: "مش بستنى الفرصة، أنا اللي بصنعها",
    hello: "",
    t_identity: "الهوية",
    s_identity: "identity.sh",
    t_gallery: "معرض الصور",
    s_gallery: "/cameras",
    t_projects: "مشاريعي",
    s_projects: "/projects",
    t_contact: "تواصل معايا",
    s_contact: "/connect",
  },
  photo: "",
  gallery: ["", "", "", "", "", ""],
  projects: [
    ["المشروع الأول", "وصف قصير للمشروع", "#"],
    ["المشروع التاني", "وصف قصير للمشروع", "#"],
    ["المشروع التالت", "وصف قصير للمشروع", "#"],
    ["المشروع الرابع", "وصف قصير للمشروع", "#"],
    ["المشروع الخامس", "وصف قصير للمشروع", "#"],
  ],
  links: [
    ["✈️", "تليجرام", "https://t.me/"],
    ["🎵", "تيك توك", "https://tiktok.com/"],
    ["👥", "فيسبوك", "https://facebook.com/"],
    ["💬", "واتساب", "https://wa.me/"],
  ],
  sections: { identity: true, gallery: true, projects: true, contact: true },
  contact: { photo: "" },
  song: null,
  bugs: null,
};
let ME = SEED;
const $ = (id) => document.getElementById(id),
  C = ["#00ff6a", "#ff1f4b", "#a63dff"],
  calm = matchMedia("(prefers-reduced-motion:reduce)").matches,
  phone = matchMedia("(max-width:760px),(pointer:coarse)").matches;
if (phone) document.documentElement.classList.add("ph");
const art = (i, t) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#10061f"/><path d="M0 250L400 100M0 100L400 260" stroke="${C[i % 3]}" opacity=".5"/><text x="200" y="170" font-family="monospace" font-size="48" fill="${C[i % 3]}" text-anchor="middle">${t}</text></svg>`,
  );
const zoom = (s) => {
  const b = $("box");
  b.firstChild.src = s;
  b.firstChild.style.transform = "";
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  b.showModal();
};
$("box").onclick = (e) => {
  if (e.target === $("box")) $("box").close();
};
$("box").addEventListener("close", () => {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
});
function safeUrl(v) {
  v = String(v == null ? "" : v).trim();
  if (!v || v === "#") return "";
  if (/^https?:\/\//i.test(v)) return v;
  if (/^\/\//.test(v)) return "https:" + v;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return "";
  return "https://" + v.replace(/^\/+/, "");
}
window.__moraSafeUrl = safeUrl;
const BRAND_NAMES = {
  telegram: "تليجرام",
  whatsapp: "واتساب",
  facebook: "فيسبوك",
  tiktok: "تيك توك",
  instagram: "إنستجرام",
  x: "إكس",
  youtube: "يوتيوب",
  github: "جيت هب",
  snapchat: "سناب شات",
  link: "رابط",
};
function looksLink(v) {
  const s = String(v == null ? "" : v).trim();
  return /^https?:\/\//i.test(s) || /^[a-z0-9][a-z0-9-]*(\.[a-z0-9-]+)+(\/|$)/i.test(s);
}
function urlHost(u) {
  try {
    return new URL(u).hostname.replace(/^www\./i, "").toLowerCase();
  } catch (e) {
    return "";
  }
}
function urlPath(u) {
  try {
    return new URL(u).pathname.replace(/\/+$/, "");
  } catch (e) {
    return "";
  }
}
function linkLabel(name, url, brand) {
  let n = String(name == null ? "" : name).trim();
  if (looksLink(n)) n = "";
  if (!n) n = BRAND_NAMES[brand] || urlHost(url) || "رابط";
  return n;
}
window.__moraLinkLabel = linkLabel;
function handleOf(u) {
  try {
    const x = new URL(u);
    return x.hostname.replace(/^www\./i, "") + x.pathname.replace(/\/+$/, "");
  } catch (e) {
    return "";
  }
}
function resolveUrl(link) {
  const raw = safeUrl(link && link[2]);
  const alt = link && looksLink(link[1]) ? safeUrl(link[1]) : "";
  if (alt && urlPath(alt) && (!raw || (urlHost(alt) === urlHost(raw) && !urlPath(raw)))) return alt;
  return raw;
}
function cardLabel(link) {
  const u = resolveUrl(link);
  return linkLabel(link && link[1], u, brandOf(u));
}
window.__moraCardLabel = cardLabel;
const BRANDS = {
  "t.me": "telegram",
  telegram: "telegram",
  "telegram.me": "telegram",
  "wa.me": "whatsapp",
  "whatsapp.com": "whatsapp",
  whatsapp: "whatsapp",
  "facebook.com": "facebook",
  "fb.com": "facebook",
  "fb.me": "facebook",
  facebook: "facebook",
  "tiktok.com": "tiktok",
  tiktok: "tiktok",
  "instagram.com": "instagram",
  instagram: "instagram",
  "x.com": "x",
  "twitter.com": "x",
  twitter: "x",
  "youtube.com": "youtube",
  "youtu.be": "youtube",
  youtube: "youtube",
  "github.com": "github",
  github: "github",
  "snapchat.com": "snapchat",
  snapchat: "snapchat",
};
function brandOf(url) {
  let h = "";
  try {
    h = new URL(url).hostname.replace(/^www\./i, "").toLowerCase();
  } catch (e) {
    h = "";
  }
  return BRANDS[h] || "link";
}
function meCard() {
  const T = ME.texts || {},
    d = document.createElement("div"),
    f = document.createElement("div"),
    im = new Image(),
    t = document.createElement("div"),
    b = document.createElement("b"),
    s = document.createElement("small");
  d.className = "cme";
  f.className = "cshot";
  im.src = (ME.contact && ME.contact.photo) || ME.photo || art(0, "PHOTO");
  im.alt = "صورتي";
  im.decoding = "async";
  im.onclick = () => zoom(im.src);
  f.appendChild(im);
  t.className = "cname";
  b.textContent = T.name || "MORA";
  s.textContent = T.tag || "Xl7";
  t.append(b, s);
  d.append(f, t);
  return d;
}
function linkCard(o, k) {
  const a = document.createElement("a"),
    ic = document.createElement("i"),
    sp = document.createElement("span"),
    b = document.createElement("b"),
    em = document.createElement("em"),
    name = cardLabel(o.l),
    brand = brandOf(o.u);
  a.className = "row lnk";
  a.href = o.u;
  a.target = "_blank";
  a.rel = "noopener";
  a.dataset.i = o.i;
  a.style.setProperty("--c", C[k % 3]);
  a.setAttribute("aria-label", name);
  const svg = new Image();
  svg.src = "assets/" + brand + ".svg";
  svg.alt = "";
  svg.loading = "lazy";
  svg.decoding = "async";
  svg.className = "lic";
  ic.appendChild(svg);
  b.textContent = name;
  sp.append(b);
  em.textContent = "↗";
  const pic = o.l && typeof o.l[3] === "string" ? o.l[3].trim() : "";
  if (pic) {
    const av = document.createElement("span"),
      pim = new Image();
    av.className = "av";
    pim.src = pic;
    pim.alt = name;
    pim.loading = "lazy";
    pim.decoding = "async";
    pim.className = "avimg";
    av.append(pim, ic);
    a.className = "row lnk hasav";
    a.append(av, sp, em);
  } else {
    a.append(ic, sp, em);
  }
  return a;
}
function row(to, i, icon, title, sub, url, hint, idx) {
  const a = document.createElement("a");
  a.className = "row";
  a.href = url;
  if (url !== "#") {
    a.target = "_blank";
    a.rel = "noopener";
  }
  a.dataset.i = idx === undefined ? i : idx;
  a.style.setProperty("--c", C[i % 3]);
  a.innerHTML = "<i></i><span><b></b><small></small></span><em></em>";
  const q = (s) => a.querySelector(s);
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
      y: typeof g.y === "number" ? g.y : 50,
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
    if (Array.isArray(d[k]) || typeof d[k] === "string") {
      if (k === "photo" ? typeof d[k] === "string" : Array.isArray(d[k])) m[k] = d[k];
    }
  }
  if (Array.isArray(d.deleted)) m.deleted = d.deleted;
  if (d.contact && typeof d.contact === "object") m.contact = { photo: String(d.contact.photo || "") };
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
  const tn =
    h.querySelector(".htitle") || (h.firstChild && h.firstChild.nodeType === 3 ? h.firstChild : null);
  if (tn) tn.textContent = t;
  if (sm) sm.textContent = sub;
}
function sec(id, on) {
  const el = $(id);
  if (el) el.style.display = on ? "" : "none";
}
let audioEl = null,
  songUrl = "",
  gestured = false;
function ensureAudio() {
  if (audioEl && document.body.contains(audioEl)) return audioEl;
  audioEl = document.createElement("audio");
  audioEl.id = "song";
  audioEl.loop = true;
  audioEl.preload = "auto";
  audioEl.setAttribute("playsinline", "");
  audioEl.addEventListener("ended", tryPlay);
  audioEl.addEventListener("pause", function () {
    if (!document.hidden && songUrl && gestured) setTimeout(tryPlay, 400);
  });
  document.body.appendChild(audioEl);
  return audioEl;
}
function setupSong(song) {
  const url = song && song.url ? String(song.url) : "";
  if (url === songUrl) return;
  songUrl = url;
  if (!url) {
    if (audioEl) {
      try {
        audioEl.pause();
        audioEl.removeAttribute("src");
        audioEl.load();
      } catch (e) {}
      audioEl.remove();
      audioEl = null;
    }
    return;
  }
  const el = ensureAudio();
  el.src = url;
  el.loop = true;
  el.muted = false;
  tryPlay();
}
function tryPlay() {
  if (!audioEl || !songUrl || document.hidden) return;
  try {
    const pr = audioEl.play();
    if (pr && pr.catch) pr.catch(function () {});
  } catch (e) {}
}
function firstGesture() {
  gestured = true;
  tryPlay();
  ["pointerdown", "touchstart", "keydown"].forEach(function (ev) {
    removeEventListener(ev, firstGesture);
  });
}
["pointerdown", "touchstart", "keydown"].forEach(function (ev) {
  addEventListener(ev, firstGesture, { passive: true });
});
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) tryPlay();
});
function renderAll() {
  const T = ME.texts || {},
    S = ME.sections || {};
  $("hdr").textContent = T.header || "";
  $("st").textContent = T.status || "";
  head("sec-identity", T.t_identity, T.s_identity);
  head("sec-gallery", T.t_gallery, T.s_gallery);
  head("sec-projects", T.t_projects, T.s_projects);
  head("sec-contact", T.t_contact, T.s_contact);
  const h = new Date().getHours();
  $("hello").textContent = T.hello || (h < 12 ? "صباح الفل" : "مساء الفل") + "، نوّرت عالمي 👋";
  $("name").textContent = T.name || "";
  $("tag").textContent = T.tag || "";
  $("me").src = ME.photo || art(0, "PHOTO");
  $("me").onclick = () => zoom($("me").src);
  const g = $("cams");
  g.textContent = "";
  const gal = (ME.gallery || []).map(gnorm);
  gal.forEach((src, i) => {
    const b = document.createElement("button"),
      im = new Image(),
      s = document.createElement("span");
    im.loading = "lazy";
    im.decoding = "async";
    im.src = (src && src.u) || art(i, "IMG_0" + (i + 1));
    im.alt = "صورة " + (i + 1);
    im.style.objectPosition =
      (src && src.x !== undefined ? src.x : 50) + "% " + ((src && src.y !== undefined ? src.y : 50) + "%");
    im.style.setProperty("--z", (src && src.z) || 1);
    s.textContent = "CAM 0" + (i + 1);
    b.dataset.i = i;
    b.append(im, s);
    b.onclick = () => {
      if (window.__moraAdmin) {
        window.__moraAdmin.img(i);
        return;
      }
      zoom(im.src);
    };
    g.append(b);
  });
  const w = $("works");
  w.textContent = "";
  const prj = (ME.projects || [])
    .map((p, i) => ({ p, i }))
    .filter((o) => o.p && (o.p[0] || o.p[1] || o.p[2]));
  prj.forEach((o, k) => row("works", k, "📁", o.p[0] || "", o.p[1] || "", o.p[2] || "#", "OPEN", o.i));
  const lk = $("links");
  lk.textContent = "";
  const lks = (ME.links || [])
    .map((l, i) => ({ l, i, u: resolveUrl(l) }))
    .filter((o) => o.u);
  if (lks.length) {
    lk.classList.add("cards");
    lk.appendChild(meCard());
    lks.forEach((o, k) => lk.appendChild(linkCard(o, k)));
  } else {
    lk.classList.remove("cards");
  }
  sec("sec-identity", S.identity !== false);
  sec("sec-gallery", S.gallery !== false && gal.length > 0);
  sec("sec-projects", S.projects !== false && prj.length > 0);
  sec("sec-contact", S.contact !== false && lks.length > 0);
  setupSong(ME.song);
  try {
    window.__moraBind && window.__moraBind();
  } catch (e) {}
  try {
    window.__moraBugsSync && window.__moraBugsSync();
  } catch (e) {}
}
let lastJson = "";
try {
  const c = localStorage.getItem(CACHE);
  if (c) {
    ME = norm(JSON.parse(c));
    lastJson = c;
  }
} catch (e) {}
renderAll();
function pull() {
  return fetch(SB + "/rest/v1/mora_content?id=eq.1&select=data", {
    headers: { apikey: SKEY, Authorization: "Bearer " + SKEY, Accept: "application/json" },
    cache: "no-store",
  })
    .then((r) => (r.ok ? r.json() : null))
    .then((a) => {
      const d = a && a[0] && a[0].data;
      if (!d || window.__moraNoPoll) return;
      const jj = JSON.stringify(d);
      if (jj === lastJson) return;
      lastJson = jj;
      ME = norm(d);
      try {
        localStorage.setItem(CACHE, JSON.stringify(d));
      } catch (e) {}
      renderAll();
    })
    .catch(() => {});
}
pull();
setInterval(() => {
  if (!document.hidden && !window.__moraNoPoll) pull();
}, 30000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && !window.__moraNoPoll) pull();
});
try {
  fetch("/api/track", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      path: location.pathname + location.search.replace(/[?&]admin\b/, ""),
      referrer: document.referrer || "",
      kind: "page",
    }),
    keepalive: true,
  }).catch(() => {});
} catch (e) {}
setInterval(() => ($("clock").textContent = new Date().toLocaleTimeString("en-GB")), 1000);
addEventListener("pointerdown", (e) => {
  if (calm || $("box").open) return;
  for (let i = 0; i < 6; i++) {
    const s = document.createElement("i");
    s.className = "hit";
    s.textContent = "01"[i % 2];
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${C[i % 3]}`;
    document.body.append(s);
    const a = i * 0.628;
    s.animate(
      [{ opacity: 1 }, { transform: `translate(${Math.cos(a) * 70}px,${Math.sin(a) * 70}px)`, opacity: 0 }],
      600,
    ).onfinish = () => s.remove();
  }
});
const g = $("rain").getContext("2d", { alpha: true });
let drops,
  H,
  last = 0,
  gap = phone ? 28 : 18;
const size = () => {
  $("rain").width = innerWidth;
  H = $("rain").height = innerHeight;
  drops = Array.from({ length: Math.ceil(innerWidth / gap) }, () => Math.random() * H);
};
size();
let rsz;
addEventListener("resize", () => {
  clearTimeout(rsz);
  rsz = setTimeout(() => {
    if (innerWidth !== $("rain").width || innerHeight > H) size();
  }, 200);
});
(function fall(t = 0) {
  requestAnimationFrame(fall);
  if (document.hidden || calm || t - last < (phone ? 130 : 90)) return;
  last = t;
  g.fillStyle = "#04010a33";
  g.fillRect(0, 0, innerWidth, H);
  g.font = "14px monospace";
  drops.forEach((y, i) => {
    g.fillStyle = C[i % 3];
    g.fillText("01{}#>"[(Math.random() * 6) | 0], i * gap, y);
    drops[i] = y > H && Math.random() > 0.97 ? 0 : y + gap;
  });
})();
(() => {
  const c = $("earth"),
    x2 = c.getContext("2d"),
    N = phone ? 120 : 160,
    W = 512,
    H = 256,
    img = new Image();
  c.width = c.height = N;
  img.onload = () => {
    const t = document.createElement("canvas");
    t.width = W;
    t.height = H;
    const q = t.getContext("2d");
    q.drawImage(img, 0, 0);
    const src = q.getImageData(0, 0, W, H).data,
      out = x2.createImageData(N, N),
      px = [];
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const x = ((i + 0.5) / N) * 2 - 1,
          y = 1 - ((j + 0.5) / N) * 2,
          r = x * x + y * y;
        if (r > 1) continue;
        const z = Math.sqrt(1 - r),
          y2 = y * 0.93 + z * 0.37,
          z2 = z * 0.93 - y * 0.37;
        px.push([
          (j * N + i) * 4,
          (Math.atan2(x, z2) / 6.2832 + 0.5) * W,
          Math.min(H - 1, ((0.5 - Math.asin(y2) / 3.1416) * H) | 0),
          0.25 + 0.95 * Math.max(0, -0.45 * x + 0.4 * y + 0.8 * z),
          Math.pow(1 - z, 3),
        ]);
      }
    let spin = 290,
      boost = 0;
    c.onclick = () => (boost = 14);
    (function draw() {
      requestAnimationFrame(draw);
      if (document.hidden) return;
      draw.n = (draw.n | 0) + 1;
      const skip = phone ? 3 : 1;
      if (skip > 1 && draw.n % skip) return;
      if (!calm) {
        spin += 0.6 * skip + boost;
        boost *= 0.95;
      }
      const d = out.data;
      for (const [o, u, v, l, r] of px) {
        const k = (v * W + ((u + spin) % W | 0)) * 4;
        d[o] = src[k] * l + 150 * r;
        d[o + 1] = src[k + 1] * l + 80 * r;
        d[o + 2] = src[k + 2] * l + 255 * r;
        d[o + 3] = 255;
      }
      x2.putImageData(out, 0, 0);
    })();
  };
  img.src = "assets/earth.jpg";
})();

(() => {
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (still) return;
  const svg = (
    c,
    i,
  ) => `<svg viewBox="0 0 80 90"><defs><radialGradient id="v${i}" cx=".35" cy=".3"><stop stop-color="#fff"/><stop offset=".25" stop-color="${c}"/><stop offset="1" stop-color="#14001f"/></radialGradient></defs>
<g fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path class="l" d="M30 36L16 28 8 14M52 46l14 4 10 12M30 56L18 66l-2 16"/><path class="l o" d="M50 36l14-8 8-14M28 46L14 50 4 62M50 56l12 10 2 16"/><path d="M36 18Q28 2 14 4M44 18Q52 2 66 4" stroke-width="1.5"/></g>
<ellipse cx="40" cy="53" rx="17" ry="27" fill="url(#v${i})"/><ellipse cx="40" cy="30" rx="13" ry="10" fill="url(#v${i})"/><circle cx="40" cy="19" r="8" fill="#14001f" stroke="${c}"/>
<path d="M40 36V78M26 46q14 8 28 0M25 60q15 8 30 0" stroke="#04010a" stroke-width="2" fill="none"/><circle cx="36" cy="17" r="2.4" fill="#00ff6a"/><circle cx="44" cy="17" r="2.4" fill="#00ff6a"/></svg>`;
  const bugs = [];
  let bugSig = "";
  function bugSpec() {
    const m = (typeof ME !== "undefined" && ME && ME.bugs) || null;
    if (Array.isArray(m) && m.length)
      return m.map((b, i) => ({
        c: (b && b.c) || ["#ff1f4b", "#a63dff", "#00ff6a"][i % 3],
        w: Math.max(16, Math.min(72, (b && b.w) || 30 + (i % 4) * 11)),
      }));
    const n = phone ? 4 : 5,
      o = [];
    for (let i = 0; i < n; i++)
      o.push({
        c: ["#ff1f4b", "#a63dff", "#00ff6a"][i % 3],
        w: phone ? 26 + (i % 3) * 7 : 30 + (i % 4) * 11,
      });
    return o;
  }
  function aim(b) {
    b.tx = Math.random() * (innerWidth - b.w);
    b.ty = Math.random() * (innerHeight - b.w);
    b.t = 100 + Math.random() * 200;
  }
  function spawnBugs() {
    const spec = bugSpec(),
      sig = JSON.stringify(spec);
    if (sig === bugSig) return;
    bugSig = sig;
    document.querySelectorAll(".bug").forEach(function (e) {
      e.remove();
    });
    bugs.length = 0;
    spec.forEach(function (sp, i) {
      const c = sp.c,
        w = sp.w,
        el = document.createElement("div");
      el.className = "bug";
      el.setAttribute("aria-hidden", "true");
      el.style.cssText = "width:" + w + "px;height:" + w * 1.125 + "px;--c:" + c;
      el.innerHTML = svg(c, i);
      document.body.append(el);
      bugs.push({
        el: el,
        w: w,
        c: c,
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        a: Math.random() * 6.28,
        v: 1 + Math.random() * 1.6,
        pause: 0,
        run: 0,
        tx: 0,
        ty: 0,
        t: 0,
        legs: [].slice.call(el.querySelectorAll(".l")),
        ls: "",
      });
    });
    bugs.forEach(aim);
  }
  window.__moraBugsSync = spawnBugs;
  spawnBugs();
  addEventListener("pointerdown", (e) => {
    for (const b of bugs) {
      const dx = b.x - e.clientX,
        dy = b.y - e.clientY;
      if (Math.hypot(dx, dy) < 170) {
        b.a = Math.atan2(dy, dx);
        b.run = 60;
        b.pause = 0;
        b.tx = b.x + dx * 4;
        b.ty = b.y + dy * 4;
        b.t = 60;
      }
    }
  });
  (function walk() {
    requestAnimationFrame(walk);
    if (document.hidden) return;
    walk.n = (walk.n | 0) + 1;
    if (phone && walk.n & 1) return;
    const W = innerWidth,
      H = innerHeight;
    for (const b of bugs) {
      if (--b.t < 0 || Math.hypot(b.tx - b.x, b.ty - b.y) < 30) {
        aim(b);
        if (Math.random() < 0.3) b.pause = 30 + Math.random() * 60;
      }
      if (b.pause > 0) b.pause--;
      else {
        let d = Math.atan2(b.ty - b.y, b.tx - b.x) - b.a;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        b.a += d * 0.07 + (Math.random() - 0.5) * 0.35;
        const v = b.run > 0 ? (b.run--, 6) : b.v;
        b.x = Math.max(-10, Math.min(W - b.w + 10, b.x + Math.cos(b.a) * v));
        b.y = Math.max(-10, Math.min(H - b.w + 10, b.y + Math.sin(b.a) * v));
      }
      b.el.style.transform = `translate(${b.x}px,${b.y}px) rotate(${b.a + 1.5708}rad)`;
      const lst = b.pause > 0 ? "paused" : "running";
      if (b.ls !== lst) {
        b.ls = lst;
        for (const l of b.legs) l.style.animationPlayState = lst;
      }
    }
  })();
  const io = new IntersectionObserver((l) =>
    l.forEach((e) => {
      if (e.isIntersecting) {
        e.target.animate(
          [
            { opacity: 0, transform: "translateX(80px) skewX(-12deg)" },
            { opacity: 1, transform: "none" },
          ],
          500,
        );
        io.unobserve(e.target);
      }
    }),
  );
  document.querySelectorAll(".win,.row,.cams button").forEach((e) => io.observe(e));
  const sc = "01<>#$%&@";
  function scramble(el) {
    if (el.busy) return;
    el.busy = true;
    const t = el.textContent;
    let k = 0,
      shown = t;
    const id = setInterval(() => {
      if (el.textContent !== shown) {
        clearInterval(id);
        el.busy = false;
        return;
      }
      k += 0.6;
      el.textContent = [...t]
        .map((c, i) => (i < k || c === " " ? c : sc[(Math.random() * sc.length) | 0]))
        .join("");
      shown = el.textContent;
      if (k >= t.length) {
        clearInterval(id);
        el.textContent = t;
        el.busy = false;
      }
    }, 50);
  }
  window.__moraBind = () => {
    document.querySelectorAll(".win,.row,.cams button").forEach((e) => {
      if (!e.__ob) {
        e.__ob = 1;
        io.observe(e);
      }
    });
    document.querySelectorAll("h1,#tag,.row b").forEach((el) => {
      if (!el.__sb) {
        el.__sb = 1;
        el.addEventListener("pointerdown", () => scramble(el));
      }
    });
  };
  window.__moraBind();
  setTimeout(() => scramble(document.getElementById("name")), 2600);
})();

(() => {
  const $ = (id) => document.getElementById(id),
    still = matchMedia("(prefers-reduced-motion:reduce)").matches,
    main = document.querySelector("main");
  $("up").onclick = () => scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  let scT;
  addEventListener(
    "scroll",
    () => {
      if (scT) return;
      scT = requestAnimationFrame(() => {
        scT = 0;
        $("bar").style.width =
          (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 100 + "%";
      });
    },
    { passive: true },
  );
  if (still) return;
  let timer;
  const say = (t) => {
    $("toast").textContent = t;
    $("toast").classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(() => $("toast").classList.remove("on"), 2600);
  };
  const msgs = [
    "[!] virus on the move",
    "[+] firewall: active",
    "[!] new visitor detected",
    "[+] connection encrypted",
    "[!] signal intercepted",
  ];
  let m = 0;
  setInterval(() => say(msgs[m++ % msgs.length]), 9000);
  const glitch = () => {
    main.classList.add("glitch");
    setTimeout(() => main.classList.remove("glitch"), 300);
  };
  setInterval(glitch, 16000);
  let k = 0;
  setInterval(
    () => {
      if (document.hidden) return;
      const d = document.createElement("i");
      d.className = "drop";
      d.textContent = ["0xFF", "{ }", "</>", "1010", "#!"][k % 5];
      d.style.left = Math.random() * 90 + "%";
      d.style.color = ["#00ff6a", "#ff1f4b", "#a63dff"][k++ % 3];
      document.body.append(d);
      d.animate(
        [
          { transform: "none", opacity: 0.9 },
          { transform: "translateY(105vh) rotate(360deg)", opacity: 0.2 },
        ],
        5000,
      ).onfinish = () => d.remove();
    },
    phone ? 2200 : 1100,
  );
  document.querySelector("h1").addEventListener("click", glitch);
  addEventListener("pointerdown", (e) => {
    const l = document.createElement("i");
    l.className = "lock";
    l.style.left = e.clientX + "px";
    l.style.top = e.clientY + "px";
    document.body.append(l);
    l.animate(
      [
        { transform: "scale(2) rotate(0)", opacity: 0 },
        { transform: "scale(1) rotate(90deg)", opacity: 1 },
        { transform: "scale(.6) rotate(180deg)", opacity: 0 },
      ],
      600,
    ).onfinish = () => l.remove();
  });
  if (!phone)
    setInterval(() => {
      if (document.hidden) return;
      for (const b of document.querySelectorAll(".bug")) {
        const r = b.getBoundingClientRect(),
          d = document.createElement("i");
        d.className = "slime";
        d.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${b.style.getPropertyValue("--c")}`;
        document.body.append(d);
        d.animate([{ opacity: 0.7 }, { opacity: 0, scale: 0.2 }], 900).onfinish = () => d.remove();
      }
    }, 420);
})();

(() => {
  const $ = (id) => document.getElementById(id);
  // صورة واحدة مكبرة: تتقفل بالدوس أو بالسحب لتحت
  const box = $("box"),
    pic = box.firstChild;
  let y0 = null,
    dy = 0;
  pic.draggable = false;
  pic.style.touchAction = "none";
  pic.onpointerdown = (e) => {
    y0 = e.clientY;
    dy = 0;
    pic.style.transition = "none";
    if (pic.setPointerCapture) pic.setPointerCapture(e.pointerId);
  };
  pic.onpointermove = (e) => {
    if (y0 === null) return;
    dy = e.clientY - y0;
    if (dy > 0) pic.style.transform = "translateY(" + dy + "px) scale(" + Math.max(0.75, 1 - dy / 700) + ")";
  };
  pic.onpointerup = () => {
    const d = dy;
    y0 = null;
    pic.style.transition = "";
    pic.style.transform = "";
    if (d > 70) box.close();
  };
  pic.onpointercancel = () => {
    y0 = null;
    pic.style.transform = "";
  };
})();
