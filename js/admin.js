/* mora_xl7 — admin mode for the site itself. Loaded only when the URL has ?admin */
(function () {
  "use strict";
  if (!/[?&]admin\b/.test(location.search)) return;
  var SB = "https://tmxvjezrydvuncpgeidg.supabase.co";
  var KEY = "sb_publishable_q_WmOkLkw02VO1jkmECnjA_uFIbsbD6";
  var EMAIL = "mora-admin@mora-xl7.local";
  var $ = function (id) {
    return document.getElementById(id);
  };
  var AUTH = null,
    tmr = null,
    busy = false;
  if (typeof ME === "undefined" || !ME) return;
  window.__moraNoPoll = true;
  if (!ME.deleted) ME.deleted = [];
  if (!ME.contact || typeof ME.contact !== "object") ME.contact = { photo: "" };

  var CSS =
    "" +
    "#mtb{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;gap:5px;align-items:center;background:#0b0416f5;border:1px solid #00ff6a;border-radius:10px;padding:6px 8px;max-width:97vw;overflow-x:auto;font:12px/1 Cairo,sans-serif;direction:rtl;box-shadow:0 6px 24px #000}" +
    "#mtb button{background:#120a1e;border:1px solid #a63dff99;color:#e6dcff;border-radius:6px;padding:6px 9px;font:12px Cairo,sans-serif;cursor:pointer;white-space:nowrap}" +
    "#mtb button:hover{border-color:#00ff6a;color:#00ff6a}" +
    "#mtb .mst{color:#00ff6a;font-size:11px;padding:0 4px;white-space:nowrap}" +
    '[contenteditable="true"]{outline:1px dashed #00ff6a66;outline-offset:3px;border-radius:3px;min-width:10px;cursor:text}' +
    '[contenteditable="true"]:focus{outline:2px solid #00ff6a;background:#00ff6a14}' +
    ".msec{position:absolute;top:3px;left:5px;z-index:14;display:flex;gap:4px}" +
    ".msec button{width:25px;height:25px;border:1px solid #a63dff;background:#0b0416e8;color:#d9c8ff;border-radius:5px;font-size:12px;line-height:1;cursor:pointer;padding:0}" +
    ".msec button:hover{border-color:#00ff6a;color:#00ff6a}" +
    ".win{position:relative}" +
    ".mimg{position:absolute;left:4px;bottom:4px;display:flex;gap:3px;z-index:4}" +
    ".mimg button{width:24px;height:24px;border:1px solid #00ff6a;background:#04010ad9;color:#00ff6a;border-radius:4px;font-size:12px;padding:0;cursor:pointer}" +
    ".mrow{position:absolute;left:4px;bottom:4px;display:flex;gap:3px;z-index:4}" +
    ".mav{position:absolute;right:4px;bottom:4px;display:flex;gap:4px;z-index:9}" +
    ".mav button{width:44px;height:44px;border:1px solid #00ff6a;background:#04010aee;color:#00ff6a;border-radius:8px;font-size:18px;line-height:1;padding:0;cursor:pointer;touch-action:manipulation;pointer-events:auto}" +
    ".mrow button{width:24px;height:24px;border:1px solid #a63dff;background:#04010ad9;color:#d9c8ff;border-radius:4px;font-size:12px;padding:0;cursor:pointer}" +
    ".row{position:relative}" +
    "#msheet{position:fixed;inset:0;z-index:70;background:#04010ae8;display:none;align-items:flex-start;justify-content:center;padding:36px 10px;overflow:auto}" +
    "#msheet.on{display:flex}" +
    ".mcard{background:#0b0416;border:1px solid #00ff6a;border-radius:10px;max-width:560px;width:100%;padding:14px;font:14px/1.7 Cairo,sans-serif;color:#eee6ff}" +
    ".mcard h3{color:#00ff6a;font-size:15px;margin:0 0 10px;display:flex;justify-content:space-between;align-items:center;gap:8px}" +
    ".mcard .r2{display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px dashed #a63dff44}" +
    ".mcard .r2:last-child{border-bottom:0}" +
    ".mcard .grow{flex:1;min-width:0}" +
    ".mcard input{width:100%;background:#120a1e;border:1px solid #a63dff66;color:#eee6ff;padding:8px;border-radius:5px;font:13px Cairo,sans-serif;margin-top:4px}" +
    ".mcard button{background:#120a1e;border:1px solid #00ff6a;color:#00ff6a;padding:7px 11px;border-radius:6px;cursor:pointer;font:13px Cairo,sans-serif}" +
    ".mcard button.red{border-color:#ff1f4b;color:#ff1f4b}" +
    ".mcard button.x{border:0;background:none;color:#ff1f4b;font-size:16px;padding:2px 6px}" +
    ".mcard .sw{width:46px;height:26px;border-radius:14px;border:1px solid #a63dff66;background:#120a1e;position:relative;cursor:pointer;flex:none}" +
    ".mcard .sw i{position:absolute;top:3px;right:3px;width:18px;height:18px;border-radius:50%;background:#6b5a86;transition:.15s}" +
    ".mcard .sw.on{border-color:#00ff6a}.mcard .sw.on i{right:25px;background:#00ff6a}" +
    ".mhint{color:#9d90b8;font-size:12px;margin-top:8px;line-height:1.6}" +
    ".mthumb{width:52px;height:52px;object-fit:cover;border:1px solid #a63dff66;flex:none}" +
    "#mlogin{position:fixed;inset:0;z-index:80;background:#04010af7;display:flex;align-items:center;justify-content:center;padding:16px}" +
    "#mlogin .mcard{max-width:360px}" +
    ".merr{color:#ff1f4b;font-size:12px;min-height:16px}" +
    "@media(max-width:600px){#mtb{flex-wrap:wrap;justify-content:center;width:calc(100vw - 12px);overflow:visible}#mtb .mst{width:100%;text-align:center;white-space:normal;line-height:1.5}}" +
    ".win>h2{padding-left:68px!important}" +
    "body.madmin main{padding-bottom:220px!important}body.madmin #up{bottom:calc(150px + env(safe-area-inset-bottom,0px))}body.madmin #toast{display:none}";
  var st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);
  /* keep the site's own pointer effects from firing while editing, and stop row links navigating in admin mode */
  document.addEventListener(
    "pointerdown",
    function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('[contenteditable="true"]')) {
        e.stopPropagation();
      }
    },
    true,
  );
  document.addEventListener(
    "click",
    function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest(".mrow,.msec,.mimg,.mav")) return;
      if (t.closest("#works .row,#links .row,#cams button")) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );

  /* ---------- auth + api ---------- */
  function toast(t, bad) {
    var s = $("mst");
    if (!s) return;
    s.textContent = t;
    s.style.color = bad ? "#ff1f4b" : "#00ff6a";
    clearTimeout(s._t);
    if (bad)
      s._t = setTimeout(function () {
        s.textContent = "جاهز";
        s.style.color = "#00ff6a";
      }, 4000);
  }
  function refresh() {
    return fetch(SB + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: KEY, "content-type": "application/json" },
      body: JSON.stringify({ refresh_token: AUTH.refresh_token }),
    })
      .then(function (r) {
        if (!r.ok) throw new Error("session");
        return r.json();
      })
      .then(function (d) {
        AUTH = Object.assign(AUTH, d);
        localStorage.setItem("mora_auth", JSON.stringify(AUTH));
        return d;
      });
  }
  function login(pw) {
    return fetch(SB + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { apikey: KEY, "content-type": "application/json" },
      body: JSON.stringify({ email: EMAIL, password: pw }),
    }).then(function (r) {
      return r.json().then(function (d) {
        if (!r.ok || !d.access_token) throw new Error(d.error_description || d.msg || "كلمة السر غلط");
        AUTH = {
          access_token: d.access_token,
          refresh_token: d.refresh_token,
          expires_at: Date.now() / 1000 + (d.expires_in || 3600),
        };
        localStorage.setItem("mora_auth", JSON.stringify(AUTH));
      });
    });
  }
  function afetch(url, opt) {
    opt = opt || {};
    if (!AUTH) return Promise.reject(new Error("مش داخل"));
    var go = function () {
      opt.headers = Object.assign(
        { apikey: KEY, Authorization: "Bearer " + AUTH.access_token },
        opt.headers || {},
      );
      return fetch(url, opt);
    };
    if (AUTH.expires_at && Date.now() / 1000 > AUTH.expires_at - 90) return refresh().then(go);
    return go();
  }
  function save() {
    clearTimeout(tmr);
    tmr = setTimeout(function () {
      if (busy) {
        save();
        return;
      }
      busy = true;
      toast("بيتحفظ...");
      afetch(SB + "/rest/v1/mora_content?id=eq.1", {
        method: "PATCH",
        headers: { "content-type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ data: ME, updated_at: new Date().toISOString() }),
      })
        .then(function (r) {
          if (!r.ok)
            return r.text().then(function (t) {
              throw new Error(t.slice(0, 140));
            });
          toast("اتحفظ ✓");
        })
        .catch(function (e) {
          toast("مش اتحفظ: " + e.message, 1);
        })
        .then(function () {
          busy = false;
        });
    }, 350);
  }
  function upload(file, folder) {
    var ext =
      (file.name.split(".").pop() || "bin")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")
        .slice(0, 5) || "bin";
    var path = folder + "/" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7) + "." + ext;
    return afetch(SB + "/storage/v1/object/mora/" + path, {
      method: "POST",
      headers: { "content-type": file.type || "application/octet-stream", "x-upsert": "true" },
      body: file,
    }).then(function (r) {
      if (!r.ok)
        return r.text().then(function (t) {
          throw new Error(t.slice(0, 120));
        });
      return SB + "/storage/v1/object/public/mora/" + path;
    });
  }
  function del(kind, label, data) {
    ME.deleted.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      kind: kind,
      label: label || "",
      at: new Date().toISOString(),
      data: data,
    });
  }
  function reRender() {
    renderAll();
    save();
  }
  function pick(multi) {
    return new Promise(function (res) {
      var i = document.createElement("input");
      i.type = "file";
      i.accept = "image/*";
      if (multi) i.multiple = true;
      i.style.display = "none";
      document.body.appendChild(i);
      i.onchange = function () {
        res([].slice.call(i.files || []));
        i.remove();
      };
      i.click();
    });
  }

  /* ---------- in-place editing ---------- */
  function ed(el, get, set) {
    if (!el) return;
    if (el.__ed) return;
    el.__ed = 1;
    el.setAttribute("contenteditable", "true");
    el.spellcheck = false;
    el.addEventListener("input", function () {
      set(el.textContent);
      save();
    });
    el.addEventListener("blur", function () {
      set(el.textContent);
      var v = get();
      if (el.textContent !== v) el.textContent = v;
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        el.blur();
      }
    });
  }
  function txt(el, key) {
    ed(
      el,
      function () {
        return ME.texts[key] || "";
      },
      function (v) {
        ME.texts[key] = v;
      },
    );
  }

  function sectionTools(secEl, key, addLabel, onAdd) {
    if (!secEl || secEl.querySelector(".msec")) return;
    var d = document.createElement("div");
    d.className = "msec";
    var h = document.createElement("button");
    h.textContent = "👁";
    h.title = "إخفاء القسم";
    h.onclick = function (e) {
      e.stopPropagation();
      ME.sections[key] = false;
      reRender();
      adminRefresh();
      toast("اتخفي — في تبويب مخفيات");
    };
    d.appendChild(h);
    if (onAdd) {
      var a = document.createElement("button");
      a.textContent = "＋";
      a.title = addLabel;
      a.onclick = function (e) {
        e.stopPropagation();
        onAdd();
      };
      d.appendChild(a);
    }
    secEl.appendChild(d);
  }
  function frameSheet(i) {
    var g = ME.gallery[i] || { u: "", z: 1, x: 50, y: 50 };
    var cur = { u: g.u || "", z: g.z || 1, x: g.x === undefined ? 50 : g.x, y: g.y === undefined ? 50 : g.y };
    sheet("الصورة", function (b) {
      b.innerHTML =
        '<div class="mhint">كبّر الصورة أو حرّكها جوه الإطار. اللي تشوفه هنا هو اللي هيظهر على الموقع.</div>';
      var wrap = document.createElement("div");
      wrap.style.cssText =
        "position:relative;width:100%;max-width:260px;aspect-ratio:4/3;overflow:hidden;border:1px solid #00ff6a;margin:8px auto;touch-action:none;background:#120a1e";
      var im = document.createElement("img");
      im.style.cssText =
        "width:100%;height:100%;object-fit:cover;display:block;user-select:none;-webkit-user-drag:none";
      wrap.appendChild(im);
      b.appendChild(wrap);
      var setView = function () {
        im.style.objectPosition = cur.x + "% " + cur.y + "%";
        im.style.transform = "scale(" + cur.z + ")";
      };
      var loadImg = function () {
        im.src = cur.u || art(0, "IMG");
      };
      loadImg();
      setView();
      var px = null,
        py = null;
      wrap.addEventListener("pointerdown", function (e) {
        px = e.clientX;
        py = e.clientY;
        if (wrap.setPointerCapture) wrap.setPointerCapture(e.pointerId);
        e.preventDefault();
      });
      wrap.addEventListener("pointermove", function (e) {
        if (px === null) return;
        var dx = e.clientX - px,
          dy = e.clientY - py;
        px = e.clientX;
        py = e.clientY;
        cur.x = Math.max(0, Math.min(100, cur.x - dx / 2));
        cur.y = Math.max(0, Math.min(100, cur.y - dy / 2));
        setView();
      });
      wrap.addEventListener("pointerup", function () {
        px = null;
      });
      wrap.addEventListener("pointercancel", function () {
        px = null;
      });
      var zl = document.createElement("input");
      zl.type = "range";
      zl.min = "1";
      zl.max = "3";
      zl.step = "0.05";
      zl.value = cur.z;
      zl.oninput = function () {
        cur.z = parseFloat(zl.value);
        setView();
      };
      b.appendChild(zl);
      var f = document.createElement("input");
      f.type = "file";
      f.accept = "image/*";
      f.onchange = function () {
        var file = f.files && f.files[0];
        if (!file) return;
        toast("بيرفع...");
        upload(file, "img")
          .then(function (u) {
            cur.u = u;
            loadImg();
            toast("اترفعت — دوس حفظ");
          })
          .catch(function (e) {
            toast("فشل: " + e.message, 1);
          });
      };
      b.appendChild(f);
      var r = document.createElement("div");
      r.className = "r2";
      r.appendChild(
        btn("حفظ", null, function () {
          var old = ME.gallery[i];
          if (old && old.u && old.u !== cur.u) del("image", "صورة من المعرض", old);
          ME.gallery[i] = { u: cur.u, z: cur.z, x: Math.round(cur.x), y: Math.round(cur.y) };
          save();
          reRender();
          adminRefresh();
          closeSheet();
          toast("اتحفظت ✓");
        }),
      );
      r.appendChild(
        btn("رجّع التوسيط", "red", function () {
          cur.z = 1;
          cur.x = 50;
          cur.y = 50;
          zl.value = 1;
          setView();
        }),
      );
      b.appendChild(r);
    });
  }
  function imgTools(btn, idx) {
    if (!btn || btn.querySelector(".mimg")) return;
    var d = document.createElement("div");
    d.className = "mimg";
    var r = document.createElement("button");
    r.textContent = "✎";
    r.title = "تغيير الصورة وتوسيطها";
    r.onclick = function (e) {
      e.stopPropagation();
      frameSheet(idx);
    };
    var x = document.createElement("button");
    x.textContent = "✕";
    x.title = "حذف الصورة";
    x.onclick = function (e) {
      e.stopPropagation();
      var old = ME.gallery[idx];
      if (old && old.u) del("image", "صورة من المعرض", old);
      ME.gallery.splice(idx, 1);
      reRender();
      adminRefresh();
      toast("راحت المحذوفات");
    };
    d.appendChild(r);
    d.appendChild(x);
    btn.appendChild(d);
  }
  function visitsSheet() {
    sheet("الزيارات", function (b) {
      b.innerHTML =
        '<div class="mhint">الزيارات بتتسجل بـIP والمدينة/الدولة من Vercel والجهاز — من غير GPS ومن غير أي إذن من الزائر. ادخل كلمة سر الإدارة عشان تشوفها.</div>';
      var pw = document.createElement("input");
      pw.type = "password";
      pw.placeholder = "كلمة سر الإدارة";
      b.appendChild(pw);
      var list = document.createElement("div");
      var go = btn("اعرض الزيارات", null, function () {
        list.innerHTML = '<div class="mhint">بيجيب...</div>';
        fetch("/api/visits", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ password: pw.value }),
        })
          .then(function (r) {
            return r.json().then(function (j) {
              return { ok: r.ok, j: j };
            });
          })
          .then(function (o) {
            if (!o.ok || !o.j.ok) {
              list.innerHTML = '<div class="merr">كلمة السر غلط.</div>';
              return;
            }
            if (o.j.error === "read") {
              list.innerHTML =
                '<div class="merr">مفيش قراءة من قاعدة الزيارات دلوقتي (خطأ ' +
                (o.j.status || "?") +
                ') — جرّب تاني بعد شوية.</div>';
              return;
            }
            if (o.j.error) {
              list.innerHTML =
                '<div class="merr">الزيارات متوقفة مؤقتًا — مفيش اتصال بقاعدة الزيارات. هترجع لوحدها بعد أول زيارة.</div>';
              return;
            }
            var v = o.j.visits || [];
            if (!v.length) {
              list.innerHTML = '<div class="mhint">مفيش زيارات لسه.</div>';
              return;
            }
            list.innerHTML = "";
            v.forEach(function (x) {
              var d = document.createElement("div");
              d.className = "r2";
              var t = "";
              try {
                t = new Date(x.ts).toLocaleString("en-GB");
              } catch (e) {}
              d.innerHTML = '<div class="grow"><b></b><small></small></div>';
              d.querySelector("b").textContent =
                (x.city || "?") + " — " + (x.country || "?") + (x.path ? "  " + x.path : "");
              d.querySelector("small").textContent =
                t + " · " + (x.ip || "?") + " · " + String(x.ua || "").slice(0, 40);
              list.appendChild(d);
            });
          })
          .catch(function () {
            list.innerHTML = '<div class="merr">مش قادر أوصل للسيرفر.</div>';
          });
      });
      b.appendChild(go);
      b.appendChild(list);
    });
  }
  function rowTools(rowEl, kind, idx, openSheet) {
    if (!rowEl || rowEl.querySelector(".mrow")) return;
    var d = document.createElement("div");
    d.className = "mrow";
    var e = document.createElement("button");
    e.textContent = "✎";
    e.title = "تعديل";
    e.onclick = function (ev) {
      ev.stopPropagation();
      ev.preventDefault();
      openSheet(idx);
    };
    var x = document.createElement("button");
    x.textContent = "✕";
    x.title = "حذف";
    x.onclick = function (ev) {
      ev.stopPropagation();
      ev.preventDefault();
      if (kind === "project") {
        del("project", "مشروع: " + (ME.projects[idx][0] || ""), ME.projects[idx].slice());
        ME.projects.splice(idx, 1);
      } else {
        del("link", "رابط: " + (ME.links[idx][1] || ""), ME.links[idx].slice());
        ME.links.splice(idx, 1);
      }
      reRender();
      adminRefresh();
      toast("راح المحذوفات");
    };
    d.appendChild(e);
    d.appendChild(x);
    rowEl.appendChild(d);
  }

  function adminRefresh() {
    if (!AUTH) return;
    txt($("hdr"), "header");
    txt($("st"), "status");
    txt($("hello"), "hello");
    txt($("name"), "name");
    txt($("tag"), "tag");
    [
      ["sec-identity", "identity", "t_identity", "s_identity"],
      ["sec-gallery", "gallery", "t_gallery", "s_gallery"],
      ["sec-projects", "projects", "t_projects", "s_projects"],
      ["sec-contact", "contact", "t_contact", "s_contact"],
    ].forEach(function (s) {
      var sec = $(s[0]);
      if (!sec) return;
      var h2 = sec.querySelector("h2");
      if (!h2) return;
      if (h2.firstChild && h2.firstChild.nodeType === 3) {
        var sp = document.createElement("span");
        sp.className = "htitle";
        sp.textContent = h2.firstChild.textContent;
        h2.replaceChild(sp, h2.firstChild);
      }
      txt(h2.querySelector(".htitle"), s[2]);
      txt(h2.querySelector("small"), s[3]);
    });
    sectionTools($("sec-gallery"), "gallery", "إضافة صور", function () {
      pick(true).then(function (fs) {
        if (!fs.length) return;
        toast("بيرفع " + fs.length + " صورة...");
        var ps = fs.map(function (f) {
          return upload(f, "img").catch(function () {
            return null;
          });
        });
        Promise.all(ps).then(function (urls) {
          urls.forEach(function (u) {
            if (u) ME.gallery.push({ u: u, z: 1, x: 50, y: 50 });
          });
          reRender();
          adminRefresh();
          toast("خلص ✓");
        });
      });
    });
    sectionTools($("sec-projects"), "projects", "مشروع جديد", function () {
      ME.projects.push(["مشروع جديد", "وصف قصير", "#"]);
      reRender();
      adminRefresh();
    });
    sectionTools($("sec-contact"), "contact", "رابط جديد", function () {
      ME.links.push(["🔗", "", ""]);
      var ni = ME.links.length - 1;
      reRender();
      adminRefresh();
      linkSheet(ni);
      return;
      reRender();
      adminRefresh();
    });
    (function () {
      var sec = $("sec-contact");
      if (!sec || sec.querySelector(".mphoto")) return;
      var box = sec.querySelector(".msec");
      if (!box) return;
      var b = document.createElement("button");
      b.className = "mphoto";
      b.textContent = "🖼";
      b.title = "صورة قسم تواصل معايا";
      b.onclick = function (ev) {
        ev.stopPropagation();
        pick(false).then(function (fs) {
          if (!fs[0]) return;
          toast("بيرفع الصورة...");
          upload(fs[0], "img")
            .then(function (u) {
              if (!ME.contact) ME.contact = { photo: "" };
              ME.contact.photo = u;
              reRender();
              adminRefresh();
              toast("صورة القسم اتحفظت ✓");
            })
            .catch(function (er) {
              toast("مش اترفعت: " + er.message, 1);
            });
        });
      };
      box.appendChild(b);
      if (ME.contact && ME.contact.photo) {
        var c = document.createElement("button");
        c.textContent = "✕";
        c.title = "مسح صورة القسم";
        c.onclick = function (ev) {
          ev.stopPropagation();
          ME.contact.photo = "";
          reRender();
          adminRefresh();
          toast("صورة القسم اتشالت");
        };
        box.appendChild(c);
      }
    })();
    sectionTools($("sec-identity"), "identity", null, null);
    document.querySelectorAll("#cams>button").forEach(function (b) {
      imgTools(b, parseInt(b.dataset.i || "0", 10));
    });
    document.querySelectorAll("#works .row").forEach(function (r) {
      var i = parseInt(r.dataset.i || "0", 10);
      var p = ME.projects[i];
      if (p) {
        ed(
          r.querySelector("b"),
          function () {
            return p[0] || "";
          },
          function (v) {
            p[0] = v;
          },
        );
        ed(
          r.querySelector("small"),
          function () {
            return p[1] || "";
          },
          function (v) {
            p[1] = v;
          },
        );
      }
      rowTools(r, "project", i, projectSheet);
    });
    document.querySelectorAll("#links .row").forEach(function (r) {
      var i = parseInt(r.dataset.i || "0", 10);
      var l = ME.links[i];
      if (l) {
        ed(
          r.querySelector("b"),
          function () {
            return window.__moraCardLabel ? window.__moraCardLabel(l) : l[1] || "";
          },
          function (v) {
            l[1] = v;
          },
        );
      }
      rowTools(r, "link", i, linkSheet);
      if (l && !r.querySelector(".mav")) {
        var avb = document.createElement("div");
        avb.className = "mav";
        var up = document.createElement("button");
        up.textContent = "🖼";
        up.title = "صورة البروفايل";
        up.onclick = function (ev) {
          ev.stopPropagation();
          ev.preventDefault();
          pick(false).then(function (fs) {
            if (!fs[0]) return;
            toast("بيرفع الصورة...");
            upload(fs[0], "img")
              .then(function (u) {
                l[3] = u;
                save();
                reRender();
                adminRefresh();
                toast("صورة البروفايل اتحفظت ✓");
              })
              .catch(function (e) {
                toast("مش اترفعت: " + e.message, 1);
              });
          });
        };
        avb.appendChild(up);
        if (l[3]) {
          var rm = document.createElement("button");
          rm.textContent = "✕";
          rm.title = "مسح الصورة";
          rm.onclick = function (ev) {
            ev.stopPropagation();
            ev.preventDefault();
            l[3] = "";
            save();
            reRender();
            adminRefresh();
            toast("الصورة اتشالت");
          };
          avb.appendChild(rm);
        }
        r.appendChild(avb);
      }
    });
    var shot = document.querySelector(".shot");
    if (shot && !shot.querySelector(".mimg")) {
      var d = document.createElement("div");
      d.className = "mimg";
      var r = document.createElement("button");
      r.textContent = "✎";
      r.title = "تغيير الصورة الشخصية";
      r.onclick = function () {
        pick(false).then(function (fs) {
          if (!fs[0]) return;
          toast("بيرفع...");
          upload(fs[0], "img")
            .then(function (u) {
              if (ME.photo) del("photo", "الصورة الشخصية", ME.photo);
              ME.photo = u;
              reRender();
              adminRefresh();
              toast("اتغيرت ✓");
            })
            .catch(function (e) {
              toast("فشل: " + e.message, 1);
            });
        });
      };
      var x = document.createElement("button");
      x.textContent = "✕";
      x.title = "حذف الصورة";
      x.onclick = function () {
        if (ME.photo) del("photo", "الصورة الشخصية", ME.photo);
        ME.photo = "";
        reRender();
        adminRefresh();
      };
      d.appendChild(r);
      d.appendChild(x);
      shot.appendChild(d);
    }
  }
  window.__moraAdmin = {
    img: function (i) {
      var b = document.querySelector('#cams button[data-i="' + i + '"]');
      var t = b && b.querySelector(".mimg button");
      if (t) t.click();
    },
  };
  var ob = window.__moraBind;
  window.__moraBind = function () {
    if (ob) ob();
    adminRefresh();
  };

  /* ---------- sheets ---------- */
  function sheet(title, build) {
    var sh = $("msheet");
    $("mtitle").textContent = title;
    var b = $("mbody");
    b.textContent = "";
    build(b);
    sh.classList.add("on");
  }
  function closeSheet() {
    $("msheet").classList.remove("on");
  }
  function btn(t, cls, fn) {
    var b = document.createElement("button");
    b.textContent = t;
    if (cls) b.className = cls;
    b.onclick = fn;
    return b;
  }
  function projectSheet(i) {
    var p = ME.projects[i] || ["", "", ""];
    sheet("المشروع", function (b) {
      b.innerHTML = '<div class="mhint">الاسم والوصف تقدر تعدلهم على الصفحة نفسها. هنا اللينك.</div>';
      var f = document.createElement("input");
      f.value = p[2] || "";
      f.placeholder = "https://...";
      b.appendChild(f);
      var s = document.createElement("div");
      s.className = "r2";
      s.appendChild(
        btn("حفظ", null, function () {
          p[2] = f.value.trim() || "#";
          save();
          reRender();
          closeSheet();
        }),
      );
      s.appendChild(
        btn("مسح اللينك", "red", function () {
          p[2] = "#";
          save();
          reRender();
          closeSheet();
        }),
      );
      b.appendChild(s);
    });
  }
  function linkSheet(i) {
    var l = ME.links[i] || ["🔗", "", ""];
    sheet("تواصل معايا", function (b) {
      b.innerHTML =
        '<div class="mhint">الاسم فوق واللينك تحته. لو اللينك فاضي الرابط مش بيظهر خالص.</div>';
      var nm = document.createElement("input");
      nm.value = l[1] || "";
      nm.placeholder = "الاسم";
      b.appendChild(nm);
      var u = document.createElement("input");
      u.value = l[2] || "";
      u.placeholder = "https://...";
      u.setAttribute("inputmode", "url");
      b.appendChild(u);
      var a = document.createElement("input");
      a.value = l[0] || "";
      a.placeholder = "الأيقونة (إيموجي)";
      b.appendChild(a);
      var pr = document.createElement("div");
      pr.className = "r2";
      var prev = document.createElement("img");
      prev.className = "mthumb";
      if (l[3]) prev.src = l[3];
      else prev.style.display = "none";
      var pb = document.createElement("button");
      pb.textContent = "حط صورة";
      pb.onclick = function () {
        pick(false).then(function (fs) {
          if (!fs[0]) return;
          toast("بيرفع الصورة...");
          upload(fs[0], "img")
            .then(function (u) {
              l[3] = u;
              prev.src = u;
              prev.style.display = "";
              save();
              reRender();
              adminRefresh();
              toast("صورة البروفايل اتحفظت ✓");
            })
            .catch(function (e) {
              toast("مش اترفعت: " + e.message, 1);
            });
        });
      };
      var pclr = document.createElement("button");
      pclr.textContent = "مسح الصورة";
      pclr.className = "red";
      pclr.onclick = function () {
        l[3] = "";
        prev.removeAttribute("src");
        prev.style.display = "none";
        save();
        reRender();
        adminRefresh();
        toast("الصورة اتشالت");
      };
      pr.appendChild(prev);
      pr.appendChild(pb);
      pr.appendChild(pclr);
      b.appendChild(pr);
      var s = document.createElement("div");
      s.className = "r2";
      s.appendChild(
        btn("حفظ", null, function () {
          var raw = u.value.trim();
          var safe = window.__moraSafeUrl ? window.__moraSafeUrl(raw) : raw;
          if (raw && !safe) {
            toast("اللينك لازم يبدأ بـ http أو https", 1);
            return;
          }
          l[1] = nm.value.trim();
          l[0] = a.value.trim() || "🔗";
          l[2] = safe;
          save();
          reRender();
          adminRefresh();
          closeSheet();
        }),
      );
      b.appendChild(s);
    });
  }
  function secSheet() {
    sheet("الأقسام", function (b) {
      [
        ["identity", "الهوية"],
        ["gallery", "معرض الصور"],
        ["projects", "مشاريعي"],
        ["contact", "تواصل معايا"],
      ].forEach(function (s) {
        var on = ME.sections[s[0]] !== false;
        var r = document.createElement("div");
        r.className = "r2";
        var g = document.createElement("div");
        g.className = "grow";
        g.innerHTML = "<b>" + s[1] + '</b><div class="mhint">' + (on ? "ظاهر" : "مخفي") + "</div>";
        var sw = document.createElement("div");
        sw.className = "sw" + (on ? " on" : "");
        sw.innerHTML = "<i></i>";
        sw.onclick = function () {
          ME.sections[s[0]] = !on;
          save();
          reRender();
          adminRefresh();
          secSheet();
        };
        r.appendChild(g);
        r.appendChild(sw);
        b.appendChild(r);
      });
    });
  }
  function delSheet() {
    sheet("المحذوفات", function (b) {
      if (!ME.deleted.length) {
        b.innerHTML = '<div class="mhint">مفيش محذوفات.</div>';
        return;
      }
      ME.deleted.forEach(function (it, i) {
        var r = document.createElement("div");
        r.className = "r2";
        var img = (it.kind === "image" || it.kind === "photo") && typeof it.data === "string" && it.data;
        var g = document.createElement("div");
        g.className = "grow";
        g.innerHTML =
          (img ? '<img class="mthumb" src="' + it.data.replace(/"/g, "&quot;") + '" alt="">' : "") +
          "<b>" +
          (it.label || it.kind) +
          '</b><div class="mhint">' +
          (it.at || "").slice(0, 10) +
          "</div>";
        r.appendChild(g);
        r.appendChild(
          btn("رجّع", null, function () {
            restore(i);
          }),
        );
        b.appendChild(r);
      });
    });
  }
  function hidSheet() {
    sheet("المخفيات", function (b) {
      var hid = [
        ["identity", "الهوية"],
        ["gallery", "معرض الصور"],
        ["projects", "مشاريعي"],
        ["contact", "تواصل معايا"],
      ].filter(function (s) {
        return ME.sections[s[0]] === false;
      });
      if (!hid.length) {
        b.innerHTML = '<div class="mhint">مفيش حاجة مخفية.</div>';
        return;
      }
      hid.forEach(function (s) {
        var r = document.createElement("div");
        r.className = "r2";
        var g = document.createElement("div");
        g.className = "grow";
        g.innerHTML = "<b>" + s[1] + "</b>";
        r.appendChild(g);
        r.appendChild(
          btn("إظهار", null, function () {
            ME.sections[s[0]] = true;
            save();
            reRender();
            adminRefresh();
            hidSheet();
          }),
        );
        b.appendChild(r);
      });
    });
  }
  function songSheet() {
    sheet("أغنية الموقع", function (b) {
      var r = document.createElement("div");
      r.className = "r2";
      var g = document.createElement("div");
      g.className = "grow";
      g.innerHTML = ME.song
        ? "<b>" + (ME.song.title || "أغنية").replace(/</g, "&lt;") + "</b>"
        : '<div class="mhint">مفيش أغنية — الموقع بيفتح في سكوت.</div>';
      if (ME.song) {
        var a = document.createElement("audio");
        a.controls = true;
        a.preload = "none";
        a.src = ME.song.url;
        a.style.width = "100%";
        a.style.marginTop = "6px";
        g.appendChild(a);
      }
      r.appendChild(g);
      if (ME.song)
        r.appendChild(
          btn("حذف", "red", function () {
            del("song", ME.song.title || "أغنية", ME.song);
            ME.song = null;
            save();
            reRender();
            adminRefresh();
            songSheet();
          }),
        );
      b.appendChild(r);
      var f = document.createElement("input");
      f.type = "file";
      f.accept = "audio/*";
      b.appendChild(f);
      b.appendChild(
        btn("ارفع الأغنية", null, function () {
          var file = f.files && f.files[0];
          if (!file) return toast("اختار ملف الأول", 1);
          toast("بيرفع...");
          upload(file, "song")
            .then(function (u) {
              if (ME.song) del("song", ME.song.title || "أغنية", ME.song);
              ME.song = { url: u, title: file.name.replace(/\.[^.]+$/, "") };
              save();
              reRender();
              adminRefresh();
              songSheet();
              toast("الأغنية اتظبطت ✓");
            })
            .catch(function (e) {
              toast("فشل: " + e.message, 1);
            });
        }),
      );
      b.appendChild(
        Object.assign(document.createElement("div"), {
          className: "mhint",
          textContent:
            "بتشتغل أول ما حد يدخل الموقع (أول لمسة أو سكرول) مع زرار كتم. أي أغنية تغيّرها القديمة تروح المحذوفات.",
        }),
      );
    });
  }
  function passSheet() {
    sheet("كلمة السر", function (b) {
      var a = document.createElement("input");
      a.type = "password";
      a.placeholder = "كلمة السر الجديدة";
      b.appendChild(a);
      var c = document.createElement("input");
      c.type = "password";
      c.placeholder = "تأكيدها";
      b.appendChild(c);
      var e = document.createElement("div");
      e.className = "merr";
      b.appendChild(e);
      b.appendChild(
        btn("حفظ", null, function () {
          e.textContent = "";
          if (a.value.length < 8) {
            e.textContent = "8 حروف على الأقل";
            return;
          }
          if (a.value !== c.value) {
            e.textContent = "التأكيد مش زي كلمة السر";
            return;
          }
          afetch(SB + "/auth/v1/user", {
            method: "PUT",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ password: a.value }),
          })
            .then(function (r) {
              if (!r.ok)
                return r.text().then(function (t) {
                  throw new Error(t.slice(0, 120));
                });
              a.value = "";
              c.value = "";
              toast("كلمة السر اتغيرت ✓");
            })
            .catch(function (err) {
              e.textContent = "مش اتحفظت: " + err.message;
            });
        }),
      );
    });
  }
  function restore(i) {
    var it = ME.deleted[i];
    if (!it) return;
    if (it.kind === "image")
      ME.gallery.push(typeof it.data === "string" ? { u: it.data, z: 1, x: 50, y: 50 } : it.data);
    else if (it.kind === "photo") ME.photo = it.data;
    else if (it.kind === "song") {
      if (ME.song) del("song", ME.song.title || "أغنية", ME.song);
      ME.song = it.data;
    } else if (it.kind === "link") ME.links.push(it.data);
    else if (it.kind === "project") ME.projects.push(it.data);
    ME.deleted.splice(i, 1);
    save();
    reRender();
    adminRefresh();
    delSheet();
    toast("رجّع ✓");
  }

  function bugSheet() {
    sheet("الفيروسات", function (b) {
      b.innerHTML =
        '<div class="mhint">الفيروسات اللي بتلف على الشاشة. لو مرجّعتهاش للافتراضي، العدد الافتراضي 4 على الموبايل و5 على الكمبيوتر.</div>';
      if (!Array.isArray(ME.bugs)) {
        var r0 = document.createElement("div");
        r0.className = "r2";
        var g0 = document.createElement("div");
        g0.className = "grow";
        g0.innerHTML = '<b>الافتراضي</b><div class="mhint">' + (phone ? 4 : 5) + " فيروس</div>";
        r0.appendChild(g0);
        r0.appendChild(
          btn("اختار العدد", null, function () {
            var n = phone ? 4 : 5;
            ME.bugs = [];
            for (var i = 0; i < n; i++)
              ME.bugs.push({ c: ["#ff1f4b", "#a63dff", "#00ff6a"][i % 3], w: 30 + (i % 4) * 11 });
            save();
            reRender();
            bugSheet();
          }),
        );
        b.appendChild(r0);
      } else {
        ME.bugs.forEach(function (it, i) {
          var r = document.createElement("div");
          r.className = "r2";
          var g = document.createElement("div");
          g.className = "grow";
          g.innerHTML = "<b>فيروس " + (i + 1) + '</b><div class="mhint">' + it.c + " · " + it.w + "px</div>";
          r.appendChild(g);
          r.appendChild(
            btn("حذف", "red", function () {
              ME.bugs.splice(i, 1);
              if (!ME.bugs.length) ME.bugs = null;
              save();
              reRender();
              bugSheet();
            }),
          );
          b.appendChild(r);
        });
        b.appendChild(
          btn("+ أضف فيروس", null, function () {
            var i = ME.bugs.length;
            ME.bugs.push({ c: ["#ff1f4b", "#a63dff", "#00ff6a"][i % 3], w: 30 + (i % 4) * 11 });
            save();
            reRender();
            bugSheet();
          }),
        );
        b.appendChild(
          btn("رجّع الافتراضي", null, function () {
            ME.bugs = null;
            save();
            reRender();
            bugSheet();
          }),
        );
      }
    });
  }
  function resetSheet() {
    sheet("رجّع الأصل", function (b) {
      b.innerHTML =
        '<div class="mhint">بيرجّع كل الكلام والصور والروابط والأقسام لحالة الملف الأصلي. المحذوفات بتفضل زي ما هي.</div>';
      b.appendChild(
        btn("رجّع المحتوى الأصلي", null, function () {
          fetch("data/defaults.json", { cache: "no-store" })
            .then(function (r) {
              return r.json();
            })
            .then(function (d) {
              var del = ME.deleted || [];
              ME = norm(d);
              ME.deleted = del;
              save();
              reRender();
              adminRefresh();
              closeSheet();
              toast("رجّع الأصل ✓");
            })
            .catch(function (e) {
              toast("فشل: " + e.message, 1);
            });
        }),
      );
    });
  }
  /* ---------- toolbar ---------- */
  function buildToolbar() {
    var t = document.createElement("div");
    t.id = "mtb";
    var s = document.createElement("span");
    s.className = "mst";
    s.id = "mst";
    s.textContent = "جاهز";
    t.appendChild(s);
    var sv = document.createElement("button");
    sv.textContent = "حفظ";
    sv.title = "حفظ كل حاجة دلوقتي";
    sv.style.borderColor = "#00ff6a";
    sv.style.color = "#04010a";
    sv.style.background = "#00ff6a";
    sv.style.fontWeight = "700";
    sv.onclick = function () {
      clearTimeout(tmr);
      save();
      toast("بيتحفظ...");
    };
    t.appendChild(sv);
    [
      ["الأقسام", secSheet],
      ["محذوفات", delSheet],
      ["مخفيات", hidSheet],
      ["أغنية", songSheet],
      ["الفيروسات", bugSheet],
      ["كلمة السر", passSheet],
      ["الزيارات", visitsSheet],
      ["رجّع الأصل", resetSheet],
    ].forEach(function (x) {
      var b = document.createElement("button");
      b.textContent = x[0];
      b.onclick = x[1];
      t.appendChild(b);
    });
    var o = document.createElement("button");
    o.textContent = "خروج";
    o.onclick = function () {
      localStorage.removeItem("mora_auth");
      location.href = location.pathname;
    };
    t.appendChild(o);
    document.body.appendChild(t);
    var sh = document.createElement("div");
    sh.id = "msheet";
    sh.innerHTML =
      '<div class="mcard"><h3><span id="mtitle"></span><button class="x" id="mclose">✕</button></h3><div id="mbody"></div></div>';
    document.body.appendChild(sh);
    $("mclose").onclick = closeSheet;
    sh.addEventListener("click", function (e) {
      if (e.target === sh) closeSheet();
    });
  }
  function showLogin() {
    var d = document.createElement("div");
    d.id = "mlogin";
    d.innerHTML =
      '<div class="mcard"><h3>دخول لوحة التحكم</h3><div class="mhint">كلمة السر بتتحقق على السيرفر.</div>' +
      '<input id="ml-email" value="' +
      EMAIL +
      '" readonly><input id="ml-pass" type="password" placeholder="كلمة السر" autocomplete="current-password">' +
      '<div class="merr" id="ml-err"></div><button id="ml-btn" style="width:100%;margin-top:6px">دخول</button></div>';
    document.body.appendChild(d);
    var go = function () {
      $("ml-err").textContent = "";
      var pw = $("ml-pass").value;
      if (!pw) return;
      $("ml-btn").textContent = "بيدخل...";
      login(pw)
        .then(function () {
          d.remove();
          start();
        })
        .catch(function (e) {
          $("ml-err").textContent = e.message;
          $("ml-btn").textContent = "دخول";
        });
    };
    $("ml-btn").onclick = go;
    $("ml-pass").addEventListener("keydown", function (e) {
      if (e.key === "Enter") go();
    });
  }
  function start() {
    afetch(SB + "/rest/v1/mora_content?id=eq.1&select=data", { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then(function (a) {
        if (!a || !a[0]) throw new Error("empty");
        if (a[0].data) ME = norm(a[0].data);
        if (!ME.deleted) ME.deleted = [];
        document.body.classList.add("madmin");
        buildToolbar();
        renderAll();
        adminRefresh();
        toast("وضع التعديل شغال — دوس على أي كلام وعدّله");
      })
      .catch(function () {
        if (window.confirm("مقدرتش أجيب آخر محتوى من السيرفر. تحاول تاني؟")) start();
      });
  }
  (function boot() {
    try {
      AUTH = JSON.parse(localStorage.getItem("mora_auth") || "null");
    } catch (e) {
      AUTH = null;
    }
    if (AUTH && AUTH.refresh_token) {
      var done = false;
      var fallback = setTimeout(function () {
        if (done) return;
        done = true;
        AUTH = null;
        try {
          localStorage.removeItem("mora_auth");
        } catch (e) {}
        showLogin();
      }, 7000);
      refresh()
        .then(function () {
          if (done) return;
          done = true;
          clearTimeout(fallback);
          start();
        })
        .catch(function () {
          if (done) return;
          done = true;
          clearTimeout(fallback);
          AUTH = null;
          try {
            localStorage.removeItem("mora_auth");
          } catch (e) {}
          showLogin();
        });
    } else showLogin();
  })();
})();
