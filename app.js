(() => {
  "use strict";

  const KEY = "hazeri_v1";
  const THEME_KEY = "hazeri_theme";
  const FB_CDN = "https://www.gstatic.com/firebasejs/10.14.1/";
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyBIEgmZwATReQ2L9_1Bm-c0xnN6iWiPEX0",
    authDomain: "data-304c9.firebaseapp.com",
    projectId: "data-304c9",
    appId: "1:359005151326:web:bbb149e0f4b79dcbe554cf"
  };
  const CLOUD_COLLECTION = "hazeri_v1";
  const STATUS = {
    p: { label: "حاضر", letter: "ح" },
    l: { label: "دیرآمده", letter: "د" },
    a: { label: "غایب", letter: "غ" },
    e: { label: "رخصت", letter: "ر" }
  };
  const SEG_KEYS = ["p", "l", "a", "e", "u"];
  const J_MONTHS = ["حمل", "ثور", "جوزا", "سرطان", "اسد", "سنبله", "میزان", "عقرب", "قوس", "جدی", "دلو", "حوت"];
  const J_DAYS = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه"];
  const NAV = [
    { id: "dashboard", label: "داشبورد", short: "داشبورد", icon: "dash", title: "داشبورد", sub: "خلاصه حاضری امروز و وضعیت صنف‌ها" },
    { id: "daily", label: "ثبت حاضری", short: "حاضری", icon: "check", title: "ثبت حاضری روزانه", sub: "حضور، غیاب، رخصت و ساعت ورود و خروج" },
    { id: "monthly", label: "گزارش ماهانه", short: "گزارش", icon: "chart", title: "گزارش ماهانه", sub: "ماتریس حاضری و خلاصه ماه" },
    { id: "classes", label: "صنف‌ها و شاگردان", short: "صنف‌ها", icon: "users", title: "صنف‌ها و شاگردان", sub: "مدیریت صنف‌ها، معلمان و فهرست شاگردان" },
    { id: "settings", label: "تنظیمات", short: "تنظیمات", icon: "gear", title: "تنظیمات و پشتیبان", sub: "نام مکتب، پشتیبان‌گیری و بازیابی" }
  ];
  const ICON = {
    dash: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    check: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.7c1.6.9 2.6 2.7 2.9 5.3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    print: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
    chevR: '<path d="M9 6l6 6-6 6"/>',
    chevL: '<path d="M15 6l-6 6 6 6"/>'
  };

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fa = v => String(v ?? "").replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const pctText = n => (n == null ? "—" : fa(n.toFixed(1).replace(".", "٫")) + "٪");
  const uid = () => "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const icon = (n, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ""}</svg>`;
  const initial = name => esc(String(name || "").trim().charAt(0));

  /* ---------- calendar (Solar Hijri, Dari month names) ---------- */
  const pad = n => String(n).padStart(2, "0");
  const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const dateOf = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d, 12); };
  const todayISO = () => isoOf(new Date());
  const addDays = (iso, n) => { const d = dateOf(iso); d.setDate(d.getDate() + n); return isoOf(d); };

  const JFMT = new Intl.DateTimeFormat("en-u-ca-persian-nu-latn", { year: "numeric", month: "numeric", day: "numeric" });
  const cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
  function gToJ(date) {
    const p = {};
    JFMT.formatToParts(date).forEach(x => { p[x.type] = x.value; });
    return [Number(p.year), Number(p.month), Number(p.day)];
  }
  const isoToJ = iso => gToJ(dateOf(iso));
  function jToISO(jy, jm, jd) {
    const off = (jm <= 6 ? (jm - 1) * 31 : 186 + (jm - 7) * 30) + (jd - 1);
    const d = new Date(jy + 621, 2, 21, 12);
    d.setDate(d.getDate() + off);
    const want = [jy, jm, jd];
    for (let i = 0; i < 12; i++) {
      const c = cmp(gToJ(d), want);
      if (!c) break;
      d.setDate(d.getDate() + (c < 0 ? 1 : -1));
    }
    return isoOf(d);
  }
  function jMonthDays(jy, jm) {
    const days = [];
    for (let jd = 1; jd <= 31; jd++) {
      const iso = jToISO(jy, jm, jd);
      const [y, m, d] = isoToJ(iso);
      if (y !== jy || m !== jm || d !== jd) break;
      days.push(iso);
    }
    return days;
  }
  const fmtJ = iso => { const [jy, jm, jd] = isoToJ(iso); return `${J_DAYS[(dateOf(iso).getDay() + 1) % 7]}، ${fa(jd)} ${J_MONTHS[jm - 1]} ${fa(jy)}`; };
  const fmtJShort = iso => { const [, jm, jd] = isoToJ(iso); return `${fa(jd)} ${J_MONTHS[jm - 1]}`; };
  function shiftMonth(delta) {
    let { jy, jm } = ui.month;
    jm += delta;
    while (jm < 1) { jm += 12; jy--; }
    while (jm > 12) { jm -= 12; jy++; }
    ui.month = { jy, jm };
  }

  /* ---------- storage ---------- */
  const EMPTY = () => ({ inst: { name: "مکتب شما", sub: "سامانه حاضری" }, classes: [] });
  function load() {
    try {
      const o = JSON.parse(localStorage.getItem(KEY) || "null");
      if (o && Array.isArray(o.classes)) return o;
    } catch (e) { /* damaged cache: start fresh */ }
    return EMPTY();
  }
  const cloud = { A: null, F: null, auth: null, db: null, ref: null, timer: null, unsub: null, lastJson: "" };
  const AUTH_ERR = {
    "auth/network-request-failed": "اتصال به اینترنت برقرار نیست.",
    "auth/too-many-requests": "تلاش‌های ناموفق زیاد بوده است؛ چند دقیقه بعد دوباره امتحان کنید."
  };
  function setSync(state) {
    const el = $("#syncState");
    if (!el) return;
    el.className = "sync" + (state === "err" ? " err" : "");
    el.textContent = state === "saving" ? "در حال ذخیره…" : state === "err" ? "ذخیره نشد" : "ذخیره شد";
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch (e) { toast("حافظه دستگاه پر است. لطفاً پشتیبان بگیرید.", "bad"); }
    if (!cloud.ref) return;
    setSync("saving");
    clearTimeout(cloud.timer);
    cloud.timer = setTimeout(flushCloud, 600);
  }
  async function flushCloud() {
    cloud.timer = null;
    if (!cloud.ref) return;
    const json = JSON.stringify(data);
    try {
      await cloud.F.setDoc(cloud.ref, { json, updatedAt: Date.now() }, { merge: true });
      cloud.lastJson = json;
      setSync("ok");
    } catch (e) {
      console.error(e);
      setSync("err");
      toast("ذخیره ابری انجام نشد. اتصال اینترنت را بررسی کنید.", "bad");
    }
  }
  function applyRemote(json) {
    let next;
    try { next = normalize(JSON.parse(json)); } catch (e) { return; }
    data = next;
    cloud.lastJson = json;
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* cache is optional */ }
    render();
  }
  function normalize(o) {
    const base = EMPTY();
    return {
      inst: { ...base.inst, ...(o.inst || {}) },
      classes: o.classes.map(c => ({
        id: c.id || uid(),
        name: String(c.name || "صنف"),
        teacher: String(c.teacher || ""),
        time: String(c.time || ""),
        subject: String(c.subject || ""),
        students: Array.isArray(c.students) ? c.students.map(s => ({
          id: s.id || uid(),
          name: String(s.name || ""),
          father: String(s.father || ""),
          code: String(s.code || ""),
          phone: String(s.phone || "")
        })) : [],
        att: c.att && typeof c.att === "object" ? c.att : {}
      }))
    };
  }

  /* ---------- state ---------- */
  let data = load();
  const ui = {
    view: "dashboard",
    classId: null,
    date: todayISO(),
    search: "",
    month: (() => { const [jy, jm] = gToJ(new Date()); return { jy, jm }; })()
  };

  const currentClass = () => {
    let c = data.classes.find(x => x.id === ui.classId);
    if (!c && data.classes.length) { c = data.classes[0]; ui.classId = c.id; }
    return c || null;
  };
  const getRec = (cls, iso, sid) => (cls.att[iso] && cls.att[iso][sid]) || {};
  function setRec(cls, iso, sid, patch) {
    cls.att[iso] = cls.att[iso] || {};
    const r = { ...getRec(cls, iso, sid), ...patch };
    Object.keys(r).forEach(k => { if (r[k] === "" || r[k] == null) delete r[k]; });
    if (Object.keys(r).length) cls.att[iso][sid] = r;
    else delete cls.att[iso][sid];
    save();
  }
  function statsFor(classes, iso) {
    const c = { p: 0, l: 0, a: 0, e: 0, u: 0, total: 0 };
    classes.forEach(cls => cls.students.forEach(s => {
      c.total++;
      const v = getRec(cls, iso, s.id).s;
      if (v) c[v]++; else c.u++;
    }));
    c.marked = c.total - c.u;
    c.rate = c.marked ? ((c.p + c.l) / c.total) * 100 : null;
    return c;
  }
  function monthStats(cls, days, sid) {
    const today = todayISO();
    const c = { p: 0, l: 0, a: 0, e: 0 };
    const marks = days.map(iso => {
      if (iso > today) return null;
      const v = getRec(cls, iso, sid).s || "";
      if (v) c[v]++;
      return v;
    });
    const marked = c.p + c.l + c.a + c.e;
    return { marks, c, rate: marked ? ((c.p + c.l) / marked) * 100 : null };
  }

  /* ---------- small components ---------- */
  function segBar(c) {
    if (!c.total) return '<div class="seg-bar"></div>';
    const label = `حاضر ${fa(c.p)}، دیرآمده ${fa(c.l)}، غایب ${fa(c.a)}، رخصت ${fa(c.e)}، ثبت‌نشده ${fa(c.u)}`;
    return `<div class="seg-bar" role="img" aria-label="${esc(label)}">${SEG_KEYS.filter(k => c[k] > 0).map(k => `<span class="seg seg-${k}" style="flex:${c[k]}"></span>`).join("")}</div>`;
  }
  const chip = (k, n) => `<span class="chip"><i class="dot seg-${k}"></i>${k === "u" ? "ثبت‌نشده" : STATUS[k].label} <b>${fa(n)}</b></span>`;
  const chips = c => SEG_KEYS.map(k => chip(k, c[k])).join("");
  const emptyBox = (title, text, action = "") => `<div class="empty"><span class="empty-ic">${icon("users", 26)}</span><h3>${esc(title)}</h3><p>${esc(text)}</p>${action}</div>`;
  const noClasses = () => emptyBox("هنوز صنفی ثبت نشده است", "برای شروع، یک صنف بسازید و فهرست شاگردان همان صنف را وارد کنید.", '<button type="button" class="btn primary" data-action="add-class">' + icon("plus", 16) + " صنف جدید</button>");
  const classOptions = sel => data.classes.map(c => `<option value="${c.id}" ${c.id === sel ? "selected" : ""}>${esc(c.name)}</option>`).join("");

  /* ---------- views ---------- */
  function viewDashboard() {
    if (!data.classes.length) return noClasses();
    const all = data.classes;
    const today = todayISO();
    const st = statsFor(all, today);

    const absent = [];
    all.forEach(cls => cls.students.forEach(s => {
      if (getRec(cls, today, s.id).s === "a") absent.push({ cls, s });
    }));

    const trend = [];
    for (let i = 13; i >= 0; i--) {
      const iso = addDays(today, -i);
      trend.push({ iso, rate: statsFor(all, iso).rate });
    }
    const trendHtml = trend.map(t => {
      const h = t.rate == null ? 4 : Math.max(6, t.rate);
      return `<div class="trend-col" title="${esc(fmtJShort(t.iso))}: ${esc(pctText(t.rate))}"><div class="trend-track"><div class="trend-bar${t.rate == null ? " none" : ""}" style="height:${h}%"></div></div><span>${esc(fa(isoToJ(t.iso)[2]))}</span></div>`;
    }).join("");

    const absentHtml = absent.length
      ? `<div class="list">${absent.slice(0, 8).map(({ cls, s }) => `<div class="list-row"><span class="avatar sm">${initial(s.name)}</span><div class="grow"><strong>${esc(s.name)}</strong><small>${esc(cls.name)}</small></div></div>`).join("")}</div>`
      : '<p class="muted">امروز غایبی ثبت نشده است.</p>';

    const cards = all.map(cls => {
      const c = statsFor([cls], today);
      return `<article class="cls-card">
        <div><h3>${esc(cls.name)}</h3><p>${esc(cls.teacher || "معلم ثبت نشده")}${cls.time ? " · " + esc(fa(cls.time)) : ""}</p></div>
        ${segBar(c)}
        <div class="cls-tally"><span>حاضر <b>${esc(fa(c.p))}</b></span><span>دیرآمده <b>${esc(fa(c.l))}</b></span><span>غایب <b>${esc(fa(c.a))}</b></span><span>ثبت‌نشده <b>${esc(fa(c.u))}</b></span></div>
        <button type="button" class="btn sm" data-go="daily" data-class="${cls.id}">ثبت حاضری</button>
      </article>`;
    }).join("");

    return `
      <section class="hero">
        <div>
          <p class="hero-date">${esc(fmtJ(today))}</p>
          <h2 class="hero-title">حاضری امروز</h2>
          <p class="hero-num">${st.rate == null ? "—" : esc(fa(st.rate.toFixed(1).replace(".", "٫"))) + "<small>٪</small>"}</p>
          <p class="hero-note">${st.total ? (st.marked ? `${esc(fa(st.marked))} از ${esc(fa(st.total))} شاگرد ثبت شده` : "هنوز حاضری امروز ثبت نشده است") : "هنوز شاگردی ثبت نشده است"}</p>
        </div>
        <div>
          ${segBar(st)}
          <div class="chips">${chips(st)}</div>
        </div>
      </section>

      <section class="grid-2">
        <div class="card">
          <div class="card-h"><div><h2>روند ۱۴ روزه</h2><p>درصد حاضری روزانه در همه صنف‌ها</p></div></div>
          <div class="trend">${trendHtml}</div>
        </div>
        <div class="card">
          <div class="card-h"><div><h2>غایبان امروز</h2><p>${esc(fa(absent.length))} شاگرد</p></div></div>
          ${absentHtml}
        </div>
      </section>

      <section class="card">
        <div class="card-h"><div><h2>صنف‌ها</h2><p>برای ثبت حاضری، روی هر صنف بزنید</p></div></div>
        <div class="cls-grid">${cards}</div>
      </section>`;
  }

  function viewDaily() {
    if (!data.classes.length) return noClasses();
    const cls = currentClass();
    const iso = ui.date;
    const today = todayISO();
    const st = statsFor([cls], iso);
    const q = ui.search.trim().toLowerCase();
    const list = cls.students.filter(s => !q || s.name.toLowerCase().includes(q) || String(s.code || "").toLowerCase().includes(q));

    const rows = list.map(s => rowHtml(cls, iso, s)).join("");
    let body;
    if (!cls.students.length) {
      body = emptyBox("این صنف شاگرد ندارد", "از بخش صنف‌ها و شاگردان، شاگرد اضافه کنید.", `<button type="button" class="btn primary" data-go="classes" data-class="${cls.id}">افزودن شاگرد</button>`);
    } else if (!rows) {
      body = '<p class="muted center">شاگردی با این جستجو پیدا نشد.</p>';
    } else {
      body = rows;
    }

    return `
      <div class="toolbar">
        <select class="input select" data-change="class" aria-label="انتخاب صنف">${classOptions(cls.id)}</select>
        <div class="date-nav">
          <button type="button" class="icon-btn sm" data-action="day-prev" aria-label="روز قبل">${icon("chevR", 16)}</button>
          <strong>${esc(fmtJ(iso))}</strong>
          <button type="button" class="icon-btn sm" data-action="day-next" aria-label="روز بعد">${icon("chevL", 16)}</button>
        </div>
        ${iso !== today ? '<button type="button" class="btn sm ghost" data-action="day-today">امروز</button>' : ""}
      </div>

      <section class="card">
        <div class="summary">
          <div class="summary-top">
            <span><strong>${esc(fa(st.marked))} از ${esc(fa(st.total))}</strong> شاگرد ثبت شده · نرخ حاضری <strong>${esc(pctText(st.rate))}</strong></span>
            <button type="button" class="btn sm" data-action="mark-all" ${st.u && cls.students.length ? "" : "disabled"}>همه بدون وضعیت را حاضر ثبت کن</button>
          </div>
          ${segBar(st)}
          <div class="chips">${chips(st)}</div>
        </div>
      </section>

      <div class="search-row"><input class="input" type="search" data-search placeholder="جستجوی نام یا کد شاگرد" value="${esc(ui.search)}" aria-label="جستجوی شاگرد"></div>
      <div class="att-list">${body}</div>`;
  }

  function rowHtml(cls, iso, s) {
    const r = getRec(cls, iso, s.id);
    const cur = r.s || "u";
    const btns = Object.keys(STATUS).map(k => `<button type="button" class="st-btn${cur === k ? " on-" + k : ""}" aria-pressed="${cur === k}" data-action="status" data-sid="${s.id}" data-s="${k}">${STATUS[k].label}</button>`).join("");
    const meta = [s.father ? "نام پدر: " + esc(s.father) : "", s.code ? "کد: " + esc(fa(s.code)) : ""].filter(Boolean).join(" · ");
    return `<article class="att-row st-${cur}">
      <div class="stu"><span class="avatar">${initial(s.name)}</span><div><strong>${esc(s.name)}</strong><small>${meta}</small></div></div>
      <div class="st-group" role="group" aria-label="وضعیت ${esc(s.name)}">${btns}</div>
      <div class="times">
        <label>ورود<input class="time" type="time" value="${esc(r.in || "")}" data-time="in" data-sid="${s.id}" aria-label="ساعت ورود ${esc(s.name)}"></label>
        <label>خروج<input class="time" type="time" value="${esc(r.out || "")}" data-time="out" data-sid="${s.id}" aria-label="ساعت خروج ${esc(s.name)}"></label>
      </div>
    </article>`;
  }

  function viewMonthly() {
    if (!data.classes.length) return noClasses();
    const cls = currentClass();
    const { jy, jm } = ui.month;
    const toolbar = `
      <div class="toolbar no-print">
        <select class="input select" data-change="class" aria-label="انتخاب صنف">${classOptions(cls.id)}</select>
        <div class="date-nav">
          <button type="button" class="icon-btn sm" data-action="month-prev" aria-label="ماه قبل">${icon("chevR", 16)}</button>
          <strong>${J_MONTHS[jm - 1]} ${esc(fa(jy))}</strong>
          <button type="button" class="icon-btn sm" data-action="month-next" aria-label="ماه بعد">${icon("chevL", 16)}</button>
        </div>
        <span class="spacer"></span>
        <button type="button" class="btn" data-action="csv">${icon("download", 16)} فایل CSV</button>
        <button type="button" class="btn primary" data-action="print">${icon("print", 16)} چاپ</button>
      </div>`;
    if (!cls.students.length) {
      return toolbar + emptyBox("این صنف شاگرد ندارد", "از بخش صنف‌ها و شاگردان، شاگرد اضافه کنید.");
    }

    const days = jMonthDays(jy, jm);
    const totals = { p: 0, l: 0, a: 0, e: 0 };
    const rows = cls.students.map((s, i) => {
      const m = monthStats(cls, days, s.id);
      ["p", "l", "a", "e"].forEach(k => { totals[k] += m.c[k]; });
      const cells = m.marks.map(v => {
        if (v === null) return '<td><span class="cell"></span></td>';
        return `<td><span class="cell ${v ? "c-" + v : "c-u"}">${v ? STATUS[v].letter : "–"}</span></td>`;
      }).join("");
      return `<tr><td class="name">${esc(fa(i + 1))}. ${esc(s.name)}</td><td class="num">${esc(fa(m.c.p))}</td><td class="num">${esc(fa(m.c.l))}</td><td class="num">${esc(fa(m.c.a))}</td><td class="num">${esc(fa(m.c.e))}</td><td class="rate">${esc(pctText(m.rate))}</td>${cells}</tr>`;
    }).join("");

    const tMarked = totals.p + totals.l + totals.a + totals.e;
    const tRate = tMarked ? ((totals.p + totals.l) / tMarked) * 100 : null;
    const head = days.map(iso => `<th>${esc(fa(isoToJ(iso)[2]))}</th>`).join("");

    return `${toolbar}
      <section class="kpis">
        <div class="kpi"><span>حاضر</span><strong>${esc(fa(totals.p))}</strong></div>
        <div class="kpi"><span>دیرآمده</span><strong>${esc(fa(totals.l))}</strong></div>
        <div class="kpi"><span>غایب</span><strong>${esc(fa(totals.a))}</strong></div>
        <div class="kpi"><span>رخصت</span><strong>${esc(fa(totals.e))}</strong></div>
        <div class="kpi"><span>نرخ حاضری ماه</span><strong>${esc(pctText(tRate))}</strong></div>
      </section>
      <section class="card report">
        <div class="report-head">
          <h2>${esc(data.inst.name)}</h2>
          <p>${esc(cls.name)} · معلم: ${esc(cls.teacher || "—")} · ${J_MONTHS[jm - 1]} ${esc(fa(jy))}</p>
        </div>
        <p class="legend">ح: حاضر · د: دیرآمده · غ: غایب · ر: رخصت · –: ثبت‌نشده</p>
        <div class="matrix-wrap">
          <table class="matrix">
            <thead><tr><th class="name">نام شاگرد</th><th>حاضر</th><th>دیرآمده</th><th>غایب</th><th>رخصت</th><th>نرخ</th>${head}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>`;
  }

  function viewClasses() {
    const cls = currentClass();
    const items = data.classes.map(c => `<button type="button" class="class-item${cls && c.id === cls.id ? " active" : ""}" data-action="pick-class" data-class="${c.id}">
        <span class="ci-main"><strong>${esc(c.name)}</strong><small>${esc(c.teacher || "معلم ثبت نشده")} · ${esc(fa(c.students.length))} شاگرد</small></span>
      </button>`).join("");
    const side = `<section class="card">
      <div class="card-h"><h2>صنف‌ها</h2><button type="button" class="btn sm primary" data-action="add-class">${icon("plus", 16)} صنف جدید</button></div>
      ${items ? `<div class="class-list">${items}</div>` : '<p class="muted">هنوز صنفی ثبت نشده است.</p>'}
    </section>`;
    if (!cls) return `<div class="classes-layout">${side}${emptyBox("صنفی انتخاب نشده", "یک صنف جدید بسازید.")}</div>`;

    const rows = cls.students.map((s, i) => `<tr>
        <td>${esc(fa(i + 1))}</td>
        <td><strong>${esc(s.name)}</strong></td>
        <td>${esc(s.father)}</td>
        <td>${esc(fa(s.code))}</td>
        <td dir="ltr">${esc(fa(s.phone))}</td>
        <td class="actions">
          <button type="button" class="icon-btn sm" data-action="edit-student" data-sid="${s.id}" aria-label="ویرایش ${esc(s.name)}">${icon("edit", 15)}</button>
          <button type="button" class="icon-btn sm danger" data-action="del-student" data-sid="${s.id}" aria-label="حذف ${esc(s.name)}">${icon("trash", 15)}</button>
        </td>
      </tr>`).join("");

    const main = `<section class="card">
      <div class="card-h">
        <div><h2>${esc(cls.name)}</h2><p>${esc(cls.teacher || "معلم ثبت نشده")} · ${esc(cls.time || "زمان درس ثبت نشده")}${cls.subject ? " · " + esc(cls.subject) : ""}</p></div>
        <div class="row-gap">
          <button type="button" class="btn sm" data-action="edit-class">${icon("edit", 15)} ویرایش صنف</button>
          <button type="button" class="btn sm danger" data-action="del-class">${icon("trash", 15)} حذف صنف</button>
        </div>
      </div>
      <div class="card-h">
        <h3>فهرست شاگردان (${esc(fa(cls.students.length))})</h3>
        <button type="button" class="btn sm primary" data-action="add-student">${icon("plus", 15)} شاگرد جدید</button>
      </div>
      ${cls.students.length
        ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ردیف</th><th>نام و تخلص</th><th>نام پدر</th><th>کد</th><th>شماره تماس</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
        : emptyBox("شاگردی ثبت نشده", "برای شروع، اولین شاگرد این صنف را اضافه کنید.")}
    </section>`;
    return `<div class="classes-layout">${side}<div>${main}</div></div>`;
  }

  function viewSettings() {
    return `
      <section class="card">
        <div class="card-h"><div><h2>نام مکتب</h2><p>این نام در داشبورد و گزارش‌های چاپی نمایش داده می‌شود.</p></div></div>
        <form id="instForm" class="form">
          <label class="field"><span>نام مکتب</span><input class="input" name="name" value="${esc(data.inst.name)}" required></label>
          <label class="field"><span>توضیح کوتاه</span><input class="input" name="sub" value="${esc(data.inst.sub)}"></label>
          <div><button type="submit" class="btn primary">ذخیره</button></div>
        </form>
      </section>
      <section class="card">
        <div class="card-h"><div><h2>پشتیبان‌گیری و بازیابی</h2><p>داده‌ها در Firestore ذخیره می‌شوند. هفته‌وار یک پشتیبان فایل هم بگیرید.</p></div></div>
        <div class="tools">
          <div class="tool">
            <strong>ذخیره پشتیبان</strong>
            <p>یک فایل JSON با همه صنف‌ها، شاگردان و حاضری‌ها.</p>
            <button type="button" class="btn" data-action="export">${icon("download", 16)} دانلود پشتیبان</button>
          </div>
          <div class="tool">
            <strong>بازیابی پشتیبان</strong>
            <p>فایل پشتیبان را انتخاب کنید. داده‌های فعلی با آن جایگزین می‌شوند.</p>
            <button type="button" class="btn" data-action="import">${icon("upload", 16)} انتخاب فایل</button>
          </div>
          <div class="tool">
            <strong>پاک‌کردن همه داده‌ها</strong>
            <p>این کار برگشت‌ناپذیر است. پیش از آن پشتیبان بگیرید.</p>
            <button type="button" class="btn danger" data-action="reset">پاک‌کردن</button>
          </div>
          <div class="tool">
            <strong>خروج از حساب</strong>
            <p>برای استفاده در دستگاه دیگر یا در دستگاه مشترک.</p>
            <button type="button" class="btn" data-action="logout">خروج</button>
          </div>
        </div>
      </section>`;
  }

  /* ---------- render ---------- */
  const navBtn = (n, cur, cls, full) => `<button type="button" class="${cls}${n.id === cur.id ? " active" : ""}" data-go="${n.id}"${n.id === cur.id ? ' aria-current="page"' : ""}>${icon(n.icon, full ? 18 : 22)}<span>${esc(full ? n.label : n.short)}</span></button>`;

  function render() {
    const view = NAV.find(n => n.id === ui.view) || NAV[0];
    const views = { dashboard: viewDashboard, daily: viewDaily, monthly: viewMonthly, classes: viewClasses, settings: viewSettings };
    $("#main").innerHTML = views[view.id]();
    $("#pageTitle").textContent = view.title;
    $("#pageSub").textContent = view.sub;
    $("#brandName").textContent = data.inst.name;
    $("#brandSub").textContent = data.inst.sub;
    document.title = `${data.inst.name} · سامانه حاضری`;
    $("#nav").innerHTML = NAV.map(n => navBtn(n, view, "nav-item", true)).join("");
    $("#bottomNav").innerHTML = NAV.map(n => navBtn(n, view, "bn", false)).join("");
  }

  /* ---------- modal, toast, files ---------- */
  function toast(msg, type = "ok") {
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    $("#toasts").appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }
  function closeModal() { $("#modalRoot").innerHTML = ""; }
  function openForm({ title, fields, onSave }) {
    const root = $("#modalRoot");
    root.innerHTML = `<div class="modal-back">
      <form class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}" novalidate>
        <div class="modal-head"><h3>${esc(title)}</h3><button type="button" class="icon-btn sm" data-action="close-modal" aria-label="بستن">${icon("x", 16)}</button></div>
        <div class="modal-body">${fields.map(f => `<label class="field"><span>${esc(f.label)}</span><input class="input" name="${f.key}" value="${esc(f.value || "")}"${f.ltr ? ' dir="ltr"' : ""} autocomplete="off"></label>`).join("")}</div>
        <div class="modal-foot"><button type="button" class="btn ghost" data-action="close-modal">انصراف</button><button type="submit" class="btn primary">ذخیره</button></div>
      </form>
    </div>`;
    const back = $(".modal-back", root);
    const form = $("form", root);
    back.addEventListener("click", e => { if (e.target === back) closeModal(); });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const v = {};
      fields.forEach(f => { v[f.key] = form.elements.namedItem(f.key).value.trim(); });
      if (onSave(v) !== false) closeModal();
    });
    const first = form.querySelector("input");
    if (first) first.focus();
  }
  const classFields = (c = {}) => [
    { key: "name", label: "نام صنف", value: c.name },
    { key: "teacher", label: "نام معلم", value: c.teacher },
    { key: "time", label: "زمان درس", value: c.time },
    { key: "subject", label: "مضمون", value: c.subject }
  ];
  const studentFields = (s = {}) => [
    { key: "name", label: "نام و تخلص", value: s.name },
    { key: "father", label: "نام پدر", value: s.father },
    { key: "code", label: "کد یا شماره ثبت", value: s.code, ltr: true },
    { key: "phone", label: "شماره تماس", value: s.phone, ltr: true }
  ];
  function download(name, type, text) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const csvCell = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  function reportCsv(cls) {
    const { jy, jm } = ui.month;
    const days = jMonthDays(jy, jm);
    const lines = [["ردیف", "نام", "نام پدر", "کد", "شماره تماس", ...days.map(iso => isoToJ(iso)[2]), "حاضر", "دیرآمده", "غایب", "رخصت", "نرخ حاضری"]];
    cls.students.forEach((s, i) => {
      const m = monthStats(cls, days, s.id);
      const cells = m.marks.map(v => (v === null ? "" : v ? STATUS[v].letter : "-"));
      lines.push([i + 1, s.name, s.father, s.code, s.phone, ...cells, m.c.p, m.c.l, m.c.a, m.c.e, m.rate == null ? "" : m.rate.toFixed(1)]);
    });
    return lines.map(r => r.map(csvCell).join(",")).join("\r\n");
  }

  /* ---------- actions (data-action) ---------- */
  const ACTIONS = {
    theme() { applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); },
    "close-modal": closeModal,
    "pick-class"(el) { ui.classId = el.dataset.class; render(); },
    status(el) {
      const cls = currentClass();
      if (!cls) return;
      const sid = el.dataset.sid;
      const s = el.dataset.s;
      const cur = getRec(cls, ui.date, sid).s;
      setRec(cls, ui.date, sid, { s: cur === s ? undefined : s });
      render();
    },
    "mark-all"() {
      const cls = currentClass();
      if (!cls) return;
      cls.att[ui.date] = cls.att[ui.date] || {};
      const day = cls.att[ui.date];
      cls.students.forEach(s => {
        const r = day[s.id] || {};
        if (!r.s) day[s.id] = { ...r, s: "p" };
      });
      save();
      render();
      toast("شاگردانی که وضعیت نداشتند، حاضر ثبت شدند.");
    },
    "day-prev"() { ui.date = addDays(ui.date, -1); render(); },
    "day-next"() {
      if (addDays(ui.date, 1) > todayISO()) return;
      ui.date = addDays(ui.date, 1);
      render();
    },
    "day-today"() { ui.date = todayISO(); render(); },
    "month-prev"() { shiftMonth(-1); render(); },
    "month-next"() { shiftMonth(1); render(); },
    print() { window.print(); },
    csv() {
      const cls = currentClass();
      if (!cls) return;
      const { jy, jm } = ui.month;
      download(`hazeri-${cls.name}-${jy}-${pad(jm)}.csv`, "text/csv;charset=utf-8", "\uFEFF" + reportCsv(cls));
    },
    "add-class"() {
      openForm({
        title: "صنف جدید",
        fields: classFields(),
        onSave(v) {
          if (!v.name) { toast("نام صنف را وارد کنید.", "bad"); return false; }
          const c = { id: uid(), ...v, students: [], att: {} };
          data.classes.push(c);
          ui.classId = c.id;
          ui.view = "classes";
          save();
          render();
          toast("صنف ثبت شد.");
        }
      });
    },
    "edit-class"() {
      const cls = currentClass();
      if (!cls) return;
      openForm({
        title: "ویرایش صنف",
        fields: classFields(cls),
        onSave(v) {
          if (!v.name) { toast("نام صنف را وارد کنید.", "bad"); return false; }
          Object.assign(cls, v);
          save();
          render();
          toast("صنف ویرایش شد.");
        }
      });
    },
    "del-class"() {
      const cls = currentClass();
      if (!cls || !confirm(`صنف «${cls.name}» و همه شاگردان و حاضری‌های آن حذف شود؟`)) return;
      data.classes = data.classes.filter(c => c.id !== cls.id);
      ui.classId = null;
      save();
      render();
      toast("صنف حذف شد.");
    },
    "add-student"() {
      const cls = currentClass();
      if (!cls) return;
      openForm({
        title: "شاگرد جدید",
        fields: studentFields(),
        onSave(v) {
          if (!v.name) { toast("نام شاگرد را وارد کنید.", "bad"); return false; }
          cls.students.push({ id: uid(), ...v });
          save();
          render();
          toast("شاگرد اضافه شد.");
        }
      });
    },
    "edit-student"(el) {
      const cls = currentClass();
      const s = cls && cls.students.find(x => x.id === el.dataset.sid);
      if (!s) return;
      openForm({
        title: "ویرایش شاگرد",
        fields: studentFields(s),
        onSave(v) {
          if (!v.name) { toast("نام شاگرد را وارد کنید.", "bad"); return false; }
          Object.assign(s, v);
          save();
          render();
          toast("اطلاعات شاگرد ویرایش شد.");
        }
      });
    },
    "del-student"(el) {
      const cls = currentClass();
      const s = cls && cls.students.find(x => x.id === el.dataset.sid);
      if (!s || !confirm(`شاگرد «${s.name}» حذف شود؟`)) return;
      cls.students = cls.students.filter(x => x.id !== s.id);
      save();
      render();
      toast("شاگرد حذف شد.");
    },
    async logout() {
      if (!cloud.auth) return;
      if (cloud.timer) await flushCloud();
      await cloud.A.signOut(cloud.auth);
    },
    export() {
      download(`hazeri-backup-${todayISO()}.json`, "application/json", JSON.stringify(data, null, 2));
    },
    import() { $("#importFile").click(); },
    reset() {
      if (!confirm("همه صنف‌ها، شاگردان و حاضری‌ها پاک شوند؟ این کار برگشت ندارد.")) return;
      data = EMPTY();
      ui.classId = null;
      save();
      render();
      toast("همه داده‌ها پاک شد.");
    }
  };

  /* ---------- events ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-go],[data-action]");
    if (!el) return;
    if (el.dataset.go) {
      ui.view = el.dataset.go;
      if (el.dataset.class) ui.classId = el.dataset.class;
      render();
      window.scrollTo(0, 0);
      return;
    }
    const fn = ACTIONS[el.dataset.action];
    if (fn) fn(el);
  });

  document.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.change === "class") {
      ui.classId = t.value;
      render();
      return;
    }
    if (t.dataset.time) {
      const cls = currentClass();
      if (!cls) return;
      setRec(cls, ui.date, t.dataset.sid, { [t.dataset.time]: t.value });
      render();
    }
  });

  document.addEventListener("input", e => {
    if (!e.target.hasAttribute("data-search")) return;
    ui.search = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const el = $("[data-search]");
    if (el) { el.focus(); el.setSelectionRange(pos, pos); }
  });

  document.addEventListener("submit", e => {
    if (e.target.id !== "instForm") return;
    e.preventDefault();
    const f = e.target.elements;
    data.inst = { name: f.namedItem("name").value.trim() || "مکتب شما", sub: f.namedItem("sub").value.trim() };
    save();
    render();
    toast("تنظیمات ذخیره شد.");
  });

  $("#importFile").addEventListener("change", e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      let next = null;
      try {
        const o = JSON.parse(String(reader.result));
        if (!o || !Array.isArray(o.classes)) throw new Error("invalid");
        next = normalize(o);
      } catch (err) {
        toast("فایل پشتیبان معتبر نیست.", "bad");
        return;
      }
      if (!confirm("داده‌های فعلی با این پشتیبان جایگزین می‌شوند. ادامه می‌دهید؟")) return;
      data = next;
      ui.classId = null;
      save();
      render();
      toast("پشتیبان بازیابی شد.");
    };
    reader.readAsText(file);
  });

  /* ---------- login and cloud boot ---------- */
  function showLogin(msg = "") {
    $("#appView").hidden = true;
    $("#loginView").hidden = false;
    $("#loginErr").textContent = msg;
  }
  function showApp() {
    $("#loginView").hidden = true;
    $("#appView").hidden = false;
  }
  function onUser(user) {
    if (cloud.unsub) { cloud.unsub(); cloud.unsub = null; }
    clearTimeout(cloud.timer);
    cloud.timer = null;
    if (!user) {
      cloud.ref = null;
      cloud.lastJson = "";
      localStorage.removeItem(KEY);
      data = EMPTY();
      ui.classId = null;
      showLogin();
      return;
    }
    cloud.ref = cloud.F.doc(cloud.db, CLOUD_COLLECTION, user.uid);
    data = EMPTY();
    ui.classId = null;
    showApp();
    render();
    let first = true;
    cloud.unsub = cloud.F.onSnapshot(cloud.ref, snap => {
      if (first) {
        if (!snap.exists() && snap.metadata.fromCache) return;
        first = false;
        if (snap.exists() && typeof snap.data().json === "string") applyRemote(snap.data().json);
        else save();
        return;
      }
      if (snap.metadata.hasPendingWrites || cloud.timer || !snap.exists()) return;
      const json = snap.data().json;
      if (typeof json === "string" && json !== cloud.lastJson) applyRemote(json);
    }, err => {
      console.error(err);
      setSync("err");
    });
  }
  async function boot() {
    $("#loginForm").addEventListener("submit", async e => {
      e.preventDefault();
      const f = e.target.elements;
      const btn = $("#loginBtn");
      const email = f.namedItem("email").value.trim();
      const password = f.namedItem("password").value;
      if (!email || !password) { $("#loginErr").textContent = "ایمیل و رمز عبور را وارد کنید."; return; }
      if (!cloud.auth) { $("#loginErr").textContent = "اتصال به سرور برقرار نیست."; return; }
      btn.disabled = true;
      $("#loginErr").textContent = "";
      try {
        await cloud.A.signInWithEmailAndPassword(cloud.auth, email, password);
        f.namedItem("password").value = "";
      } catch (err) {
        $("#loginErr").textContent = AUTH_ERR[err && err.code] || "ایمیل یا رمز عبور اشتباه است.";
      } finally {
        btn.disabled = false;
      }
    });
    window.addEventListener("pagehide", () => { if (cloud.timer) flushCloud(); });

    let appMod, A, F;
    try {
      [appMod, A, F] = await Promise.all([
        import(FB_CDN + "firebase-app.js"),
        import(FB_CDN + "firebase-auth.js"),
        import(FB_CDN + "firebase-firestore.js")
      ]);
    } catch (err) {
      console.error(err);
      showLogin("اتصال به سرور برقرار نشد. اینترنت را بررسی کرده و صفحه را تازه کنید.");
      return;
    }
    const app = appMod.initializeApp(FIREBASE_CONFIG);
    Object.assign(cloud, { A, F, auth: A.getAuth(app), db: F.getFirestore(app) });
    A.onAuthStateChanged(cloud.auth, onUser);
  }

  /* ---------- theme and start ---------- */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* theme is optional */ }
    $("#themeBtn").innerHTML = icon(t === "dark" ? "sun" : "moon", 18);
  }
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
  applyTheme(savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  render();
  boot();
})();
