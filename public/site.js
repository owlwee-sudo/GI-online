// GI Open House 2027 — shared site script.
// Renders nav/footer, bilingual copy, content from content.js, the registration form and the pass.
import { EVENT, ABOUT, SCHEDULE, SESSIONS, MAP, FAQ, NEWS } from "/content.js";
import { STR } from "/strings.js";

/* ==========================================================================
   State + helpers
   ========================================================================== */
const PAGE = document.body.dataset.page || "home";
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Thai pages live under /th so search engines can index them; src/seo.js serves them.
const PAGE_PATHS = ["/", "/openhouse", "/about", "/faq", "/newsroom"];

function loadLang() {
  if (/^\/th(\/|$)/.test(location.pathname)) return "th";
  try {
    const v = localStorage.getItem("gi-lang");
    if (v === "en" || v === "th") return v;
  } catch { /* storage blocked: fall back to English */ }
  return "en";
}

const state = {
  lang: loadLang(),
  role: "student",
  newsCategory: "all",
  session: SESSIONS[0].id,
  guests: 1,
  availability: SESSIONS.map((x) => ({ id: x.id, capacity: x.capacity, remaining: x.capacity })),
  issued: null, // { code, name, session, guests }
  wallet: { google: false, samsung: false },
  walletNote: null,
  hint: false,
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const s = (key) => STR[state.lang][key] ?? STR.en[key] ?? "";
const t = (val) => (val && typeof val === "object" && ("en" in val || "th" in val) ? val[state.lang] ?? val.en ?? "" : val ?? "");
const esc = (str) =>
  String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pad2 = (n) => String(n).padStart(2, "0");

function localHref(href) {
  const [, path, tail] = href.match(/^([^?#]*)(.*)$/);
  const bare = path.replace(/^\/th(?=\/|$)/, "") || "/";
  if (!PAGE_PATHS.includes(bare)) return href;
  if (state.lang !== "th") return bare + tail;
  return (bare === "/" ? "/th" : `/th${bare}`) + tail;
}

// Keep the address bar and every internal link on the current language.
function syncUrls() {
  $$('a[href^="/"]').forEach((a) => a.setAttribute("href", localHref(a.getAttribute("href"))));
  const here = location.pathname + location.search + location.hash;
  if (localHref(here) !== here) history.replaceState(history.state, "", localHref(here));
}

/* ==========================================================================
   Chrome: nav, mobile menu, footer
   ========================================================================== */
const NAV = [
  { id: "home", href: "/" },
  { id: "newsroom", href: "/newsroom" },
  { id: "openhouse", href: "/openhouse" },
  { id: "about", href: "/about" },
  { id: "faq", href: "/faq" },
  { id: "resources", href: null }, // not designed yet
];

const langToggle = () => `
  <div class="lang-toggle" role="group" aria-label="Language">
    <button type="button" data-lang="en" aria-pressed="${state.lang === "en"}">EN</button>
    <button type="button" data-lang="th" aria-pressed="${state.lang === "th"}" lang="th">ภาษาไทย</button>
  </div>`;

function renderNav() {
  const el = $("#siteNav");
  if (!el) return;
  const pills = NAV.map((n) =>
    n.href
      ? `<a class="nav-pill" href="${n.href}"${n.id === PAGE ? ' aria-current="page"' : ""}>${esc(s("nav_" + n.id))}</a>`
      : `<span class="nav-pill" aria-disabled="true" title="${esc(s("soon"))}">${esc(s("nav_" + n.id))}</span>`
  ).join("");
  el.innerHTML = `
    <div class="nav-inner">
      <div class="nav-left">
        <button class="menu-btn" type="button" id="menuOpen" aria-label="${esc(s("menuOpen"))}" aria-controls="menuSheet" aria-expanded="false">
          <img src="/assets/icons/menu.svg" width="18" height="18" alt="" />
        </button>
        <a class="wordmark" href="/" aria-label="GI Major SPSM"><img src="/assets/gi-mark.svg" width="36" height="36" alt="" /></a>
        <nav class="nav-pills" aria-label="${esc(s("navLabel"))}">${pills}</nav>
      </div>
      <a class="nav-register" href="/openhouse#register">${esc(s("navRegister"))}</a>
    </div>`;
}

function renderMenu() {
  let sheet = $("#menuSheet");
  if (!sheet) {
    sheet = document.createElement("div");
    sheet.id = "menuSheet";
    sheet.className = "menu-sheet";
    sheet.hidden = true;
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    document.body.appendChild(sheet);
  }
  sheet.setAttribute("aria-label", s("menuTitle"));
  const links = NAV.map((n) =>
    n.href
      ? `<a class="menu-link" href="${n.href}"${n.id === PAGE ? ' aria-current="page"' : ""}>${esc(s("nav_" + n.id))}</a>`
      : `<span class="menu-link" aria-disabled="true">${esc(s("nav_" + n.id))}</span>`
  ).join("");
  sheet.innerHTML = `
    <div class="menu-top">
      <div class="nav-left">
        <button class="menu-btn" type="button" id="menuClose" aria-label="${esc(s("menuClose"))}">
          <img src="/assets/icons/close.svg" width="18" height="18" alt="" />
        </button>
        <span class="wordmark"><img src="/assets/gi-mark.svg" width="32" height="32" alt="GI Major SPSM" /></span>
      </div>
      <a class="nav-register" href="/openhouse#register">${esc(s("navRegister"))}</a>
    </div>
    <nav class="menu-links" aria-label="${esc(s("navLabel"))}">${links}</nav>
    <div class="menu-foot">
      <a class="btn btn-primary" href="/openhouse#register">${esc(s("menuRegister"))}</a>
      ${langToggle()}
    </div>`;
}

function openMenu() {
  const sheet = $("#menuSheet");
  if (!sheet) return;
  sheet.hidden = false;
  document.documentElement.classList.add("menu-open");
  $("#menuOpen")?.setAttribute("aria-expanded", "true");
  $("#menuClose")?.focus();
}
function closeMenu(returnFocus = true) {
  const sheet = $("#menuSheet");
  if (!sheet || sheet.hidden) return;
  sheet.hidden = true;
  document.documentElement.classList.remove("menu-open");
  const opener = $("#menuOpen");
  opener?.setAttribute("aria-expanded", "false");
  if (returnFocus) opener?.focus();
}

function renderFooter() {
  const el = $("#siteFooter");
  if (!el) return;
  el.innerHTML = `
    <div class="footer-top">
      <div class="footer-brand">
        <img class="footer-logo" src="/assets/gi-logo.svg" width="112" height="112" alt="GI Major SPSM, Global Health Innovation Science" />
        <p class="footer-name">${esc(s("footBrand"))}</p>
        <p>${esc(t(EVENT.venue))}</p>
        <p>${esc(t(EVENT.address))}</p>
      </div>
      <nav class="footer-links" aria-label="${esc(s("footLinks"))}">
        <a href="${esc(EVENT.facebook)}" target="_blank" rel="noopener noreferrer">${esc(s("linkFacebook"))}</a>
        <a href="${esc(EVENT.openChat)}" target="_blank" rel="noopener noreferrer">${esc(s("linkOpenChat"))}</a>
        <a href="${esc(EVENT.mapsUrl)}" target="_blank" rel="noopener noreferrer">${esc(s("linkMaps"))}</a>
        <a href="${esc(EVENT.campusMapUrl)}" target="_blank" rel="noopener noreferrer">${esc(s("linkCampus"))}</a>
        ${EVENT.contactEmail ? `<a href="mailto:${esc(EVENT.contactEmail)}">${esc(s("linkContact"))}</a>` : ""}
      </nav>
    </div>
    <div class="footer-bottom">
      <span>${esc(s("copyright"))}</span>
      ${langToggle()}
    </div>`;
}

/* ==========================================================================
   Static copy (data-i18n hooks in the HTML)
   ========================================================================== */
function applyStatic() {
  document.documentElement.lang = state.lang;
  document.title = s("title_" + PAGE);
  $$("[data-i18n]").forEach((el) => { el.textContent = s(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach((el) => { el.innerHTML = s(el.dataset.i18nHtml); });
  $$("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(",").forEach((pair) => {
      const [attr, key] = pair.split(":");
      el.setAttribute(attr.trim(), s(key.trim()));
    });
  });
}

/* ==========================================================================
   Content renderers (driven by content.js)
   ========================================================================== */
function renderStats() {
  $$("[data-stats]").forEach((el) => {
    el.innerHTML = ABOUT.stats
      .map(
        (st, i) =>
          `${i ? '<span class="divider-v" aria-hidden="true"></span>' : ""}
           <div class="stat"><p class="stat-value">${esc(st.value)}</p><p class="stat-label">${esc(t(st.label))}</p></div>`
      )
      .join("");
  });
}

function renderExplore() {
  $$("[data-explore]").forEach((el) => {
    el.innerHTML = ABOUT.highlights
      .map(
        (h, i) => `
        <div class="x-row" data-reveal style="--d:${i * 80}ms">
          <span class="x-num">${pad2(i + 1)}</span>
          <h3 class="x-title">${esc(t(h.title))}</h3>
          <p class="x-desc">${esc(t(h.text))}</p>
        </div>`
      )
      .join("");
  });
}

function renderStudy() {
  $$("[data-study]").forEach((el) => {
    el.innerHTML = ABOUT.highlights
      .map(
        (h, i) => `
        <article class="card" data-reveal style="--d:${i * 80}ms">
          <span class="card-num">${esc(h.num)}</span>
          <h3 class="card-title">${esc(t(h.title))}</h3>
          <p class="card-text">${esc(t(h.text))}</p>
        </article>`
      )
      .join("");
  });
}

function renderShowcases() {
  $$("[data-showcases]").forEach((el) => {
    el.innerHTML = ABOUT.highlights
      .slice(0, 3)
      .map(
        (h, i) => `
        <article class="showcase" data-reveal style="--d:${i * 100}ms">
          <div class="showcase-img">${esc(s("photoSoon"))}</div>
          <span class="chip">${esc(t(h.title))}</span>
          <h3 class="showcase-title">${esc(s("showTba"))}</h3>
          <p class="small muted">${esc(s("showCaption"))}</p>
        </article>`
      )
      .join("");
  });
}

// DECORATION ONLY. These are personal photos, not photos of the GI major, so they must never be
// described or captioned as if they show GI students, labs or work. Hence empty alt text and no labels.
// (Resized 640×800 tiles in /assets/photos/.)
const DECOR_PHOTOS = [
  "hibiscus-on-dictionary",
  "microscope-plant-cells",
  "red-flower",
  "plush-on-book",
];

function renderPhotos() {
  $$("[data-photos]").forEach((el) => {
    if (el.children.length) return; // built once; nothing in here depends on the language
    el.innerHTML = DECOR_PHOTOS.map(
      (file, i) => `
      <figure class="photo" data-reveal style="--d:${i * 70}ms">
        <img src="/assets/photos/${file}.webp" alt="" width="640" height="800" loading="lazy" decoding="async" />
      </figure>`
    ).join("");
  });
}

function renderFacts() {
  const sets = {
    home: [
      [s("factDate"), t(EVENT.shortDate)],
      [s("factEntry"), t(EVENT.timeText)],
      [s("factVenue"), t(EVENT.shortVenue)],
    ],
    openhouse: [
      [s("factDate"), t(EVENT.shortDate)],
      [s("factEntry"), s("factEntryVal")],
      [s("factAdmission"), s("factFree")],
    ],
  };
  $$("[data-facts]").forEach((el) => {
    const rows = sets[el.dataset.facts] || sets.home;
    el.innerHTML = rows
      .map(
        ([label, value], i) =>
          `${i ? '<span class="divider-v" aria-hidden="true"></span>' : ""}
           <div class="fact"><p class="fact-label">${esc(label)}</p><p class="fact-value">${esc(value)}</p></div>`
      )
      .join("");
  });
}

function renderSteps() {
  $$("[data-steps]").forEach((el) => {
    el.innerHTML = SCHEDULE.map((item, i) => {
      const [num, rawTitle] = String(item.time).split(" · ");
      const title = (STR[state.lang].stepTitles || [])[i] || rawTitle || "";
      return `
        <article class="step" data-reveal style="--d:${i * 90}ms">
          <p class="step-num">${esc(num || pad2(i + 1))}</p>
          <h3 class="step-title">${esc(title)}</h3>
          <p class="step-desc">${esc(t(item.title))}</p>
          <p class="step-place">${esc(t(item.place))}</p>
        </article>`;
    }).join("");
  });
}

function renderFaq() {
  $$("[data-faq]").forEach((el) => {
    const openIdx = $$("details", el).findIndex((d) => d.open);
    const keep = openIdx === -1 && !el.children.length ? 0 : openIdx;
    el.innerHTML = FAQ.map(
      (item, i) => `
      <details class="faq" name="faq"${i === keep ? " open" : ""} data-reveal style="--d:${i * 70}ms">
        <summary><span>${esc(t(item.q))}</span><i class="chev" aria-hidden="true"></i></summary>
        <div class="faq-answer">${esc(t(item.a))}</div>
      </details>`
    ).join("");
  });
}

function renderTransit() {
  const el = $("[data-transit]");
  if (!el) return;
  el.innerHTML = (STR[state.lang].transit || [])
    .map(([k, v]) => `<div class="transit-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join("");
  const maps = $("#linkMaps");
  const campus = $("#linkCampus");
  if (maps) maps.href = EVENT.mapsUrl;
  if (campus) campus.href = EVENT.campusMapUrl;
  const school = $(".venue-name");
  const street = $(".venue-info .body");
  if (school) school.textContent = t(EVENT.venue);
  if (street) street.textContent = t(EVENT.address);
}

// Small bits of event data that live inside otherwise-static markup.
function renderEventBits() {
  const where = $("#whereValue");
  if (where) where.textContent = s("whereVal").replace("{venue}", t(EVENT.venue));
  const fb = $("#fbLink");
  if (fb) fb.href = EVENT.facebook;
  const openChat = $("#openChatLink");
  if (openChat) openChat.href = EVENT.openChat;
  const ig = $("#igLink");
  if (ig) ig.href = EVENT.instagram;
}

function renderNews() {
  const filtersEl = $("#newsFilters");
  const featuredEl = $("#newsFeatured");
  const listEl = $("#newsList");
  if (!filtersEl && !featuredEl && !listEl) return;

  const catLabels = s("newsCats") || {};
  const cats = ["all", "openhouse", "major", "community"];
  if (filtersEl) {
    filtersEl.innerHTML = cats
      .map(
        (cat) =>
          `<button type="button" class="pill" data-news-cat="${cat}" aria-pressed="${state.newsCategory === cat}">${esc(catLabels[cat] || cat)}</button>`
      )
      .join("");
  }

  const filtered =
    state.newsCategory === "all" ? NEWS : NEWS.filter((n) => n.category === state.newsCategory);

  let feat = null;
  if (featuredEl) {
    feat = state.newsCategory === "all" ? NEWS.find((n) => n.featured) || null : null;
    if (feat) {
      featuredEl.hidden = false;
      featuredEl.innerHTML = `
        <article class="news-featured-card">
          <div class="news-featured-meta">
            <span class="chip">${esc(s("newsFeatured"))}</span>
            <span class="chip">${esc(catLabels[feat.category] || feat.category)}</span>
            <span class="news-date">${esc(t(feat.date))}</span>
          </div>
          <h2 class="news-featured-title">${esc(t(feat.title))}</h2>
          <p class="news-item-body">${esc(t(feat.summary))}</p>
          ${feat.href && feat.cta ? `<a class="news-link" href="${esc(feat.href)}">${esc(t(feat.cta))}</a>` : ""}
        </article>`;
    } else {
      featuredEl.hidden = true;
      featuredEl.innerHTML = "";
    }
  }

  if (listEl) {
    const listItems = feat ? filtered.filter((n) => n.id !== feat.id) : filtered;
    listEl.innerHTML = listItems.length
      ? listItems
          .map(
            (item) => `
          <article class="news-item">
            <div class="news-meta">
              <span class="news-date">${esc(t(item.date))}</span>
              <span class="chip">${esc(catLabels[item.category] || item.category)}</span>
            </div>
            <div class="news-content">
              <h3 class="news-item-title">${esc(t(item.title))}</h3>
              <p class="news-item-body">${esc(t(item.summary))}</p>
              ${item.href && item.cta ? `<a class="news-link" href="${esc(item.href)}">${esc(t(item.cta))}</a>` : ""}
            </div>
          </article>`
          )
          .join("")
      : `<p class="body muted">${esc(s("newsEmpty"))}</p>`;
  }
}

function initNewsroom() {
  const filtersEl = $("#newsFilters");
  if (!filtersEl) return;
  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-news-cat]");
    if (!btn) return;
    state.newsCategory = btn.dataset.newsCat;
    renderNews();
    syncUrls();
  });
}

function renderMap() {
  const el = $("#campusMap");
  if (!el) return;
  const GRID_W = 100;
  const GRID_H = 60;
  const box = (b, cls, label) =>
    `<div class="map-item ${cls}" style="left:${(b.x / GRID_W) * 100}%;top:${(b.y / GRID_H) * 100}%;width:${(b.w / GRID_W) * 100}%;height:${(b.h / GRID_H) * 100}%">${esc(label)}</div>`;
  const rooms = (MAP.rooms || []).map((r) => box(r, "field", t(r.label))).join("");
  const booths = (MAP.booths || [])
    .map((b) => {
      const isGi = b.cat === "gi";
      return box(b, isGi ? "gi" : "", t(b.shortName) + (isGi ? s("giSuffix") : ""));
    })
    .join("");
  const gate = MAP.entrance ? `<div class="map-gate">↑ ${esc(t(MAP.entrance.label))}</div>` : "";
  el.innerHTML = rooms + booths + gate;
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", s("mapLabel"));
}

/* ==========================================================================
   Registration form + pass
   ========================================================================== */
function renderRoles() {
  const el = $("#rolePills");
  if (!el) return;
  el.innerHTML = STR[state.lang].roles
    .map((r) => {
      const on = state.role === r.id;
      return `<button type="button" class="pill" data-role="${r.id}" aria-pressed="${on}">${esc(r.label)}</button>`;
    })
    .join("");
}

function renderSources() {
  const sel = $("#inputSource");
  if (!sel) return;
  const prev = sel.value;
  sel.innerHTML =
    `<option value="">${esc(s("sourcePh"))}</option>` +
    STR[state.lang].sources.map((o) => `<option value="${o.id}">${esc(o.label)}</option>`).join("");
  sel.value = prev;
  sel.classList.toggle("is-empty", !sel.value);
}

function renderSessions() {
  const el = $("#sessionsGrid");
  if (!el) return;
  const avail = Object.fromEntries(state.availability.map((x) => [x.id, x]));
  el.innerHTML = SESSIONS.map((sess) => {
    const info = avail[sess.id] || { capacity: sess.capacity, remaining: sess.capacity };
    const rem = Math.max(0, Number(info.remaining ?? sess.capacity));
    const cap = Math.max(1, Number(info.capacity ?? sess.capacity));
    const pct = Math.max(4, Math.round((rem / cap) * 100));
    const full = rem <= 0;
    const on = state.session === sess.id;
    const label = full ? s("full") : s("seatsFmt").replace("{rem}", rem).replace("{cap}", cap);
    return `
      <button type="button" class="session" data-session="${esc(sess.id)}" aria-pressed="${on}"${full ? " disabled" : ""}>
        <span class="session-top"><span class="session-radio" aria-hidden="true"></span><span class="session-name">${esc(t(sess.shortLabel))}</span></span>
        <span class="session-track" aria-hidden="true"><span class="session-fill" style="width:${pct}%"></span></span>
        <span class="session-rem">${esc(label)}</span>
      </button>`;
  }).join("");
}

function renderStepper() {
  const count = $("#guestsCount");
  if (!count) return;
  count.textContent = String(state.guests);
  $("#guestsMinus").disabled = state.guests <= 1;
  $("#guestsPlus").disabled = state.guests >= 5;
}

function barcodeSvg(code) {
  const safe = (code || "K7M9XP").toUpperCase();
  const bars = [];
  let x = 2;
  for (let i = 0; i < 34; i++) {
    const ch = safe.charCodeAt(i % safe.length);
    const w = ((ch + i * 7) % 3) + 1.4;
    const h = i % 9 === 0 ? 34 : 28;
    if (i % 2 === 0 || (ch + i) % 5 !== 0) {
      bars.push(`<rect x="${x.toFixed(1)}" y="1" width="${w.toFixed(1)}" height="${h}" rx="0.6" fill="#0a0a0a" />`);
    }
    x += w + (((ch * (i + 1)) % 2) + 1.8);
  }
  return `<svg class="pass-barcode" viewBox="0 0 ${Math.ceil(x + 2)} 36" preserveAspectRatio="none" aria-hidden="true">${bars.join("")}</svg>`;
}

const guestsText = (n) => s(n === 1 ? "guestOne" : "guestMany").replace("{n}", n);

function renderPass() {
  const card = $("#passCard");
  if (!card) return;
  const sess = SESSIONS.find((x) => x.id === (state.issued?.session || state.session)) || SESSIONS[0];
  const guests = state.issued?.guests || state.guests;
  const code = state.issued?.code || "K7M9XP";
  $("#passKicker").textContent = s("passKicker");
  $("#passDate").textContent = t(EVENT.shortDate);
  $("#passSession").textContent = t(sess.shortLabel);
  $("#passGuests").textContent = guestsText(guests);
  $("#passDesk").textContent = s("passDesk");
  $("#passCode").textContent = code;
  $("#passBarcode").innerHTML = barcodeSvg(code);
  $("#passStatus").textContent = state.issued ? s("passConfirmed") : s("passPreview");
  $("#passCopy").textContent = s("passCopy");
  $("#passSave").textContent = s("passSave");
  $("#passCaption").textContent = state.hint && !state.issued ? s("passHint") : s("passCaption");
  const wallet = $("#wallet");
  if (wallet) {
    wallet.classList.toggle("visible", Boolean(state.issued));
    $("#walletGoogle").textContent = s("walletGoogle");
    $("#walletSamsung").textContent = s("walletSamsung");
    const note = $("#walletNote");
    if (state.walletNote) {
      const provider = state.walletNote.provider === "samsung" ? "Samsung Wallet" : "Google Wallet";
      note.textContent = (s(state.walletNote.key) || "").replace("{provider}", provider);
    } else {
      note.textContent = "";
    }
  }
}

function showFeedback(type, message) {
  const el = $("#formFeedback");
  el.className = `feedback visible ${type}`;
  el.textContent = message;
}
function clearFeedback() {
  const el = $("#formFeedback");
  el.className = "feedback";
  el.textContent = "";
}

async function fetchSessions() {
  try {
    const res = await fetch("/api/sessions");
    if (!res.ok) return;
    const data = await res.json();
    if (!Array.isArray(data.sessions)) return;
    state.availability = data.sessions;
    const cur = state.availability.find((x) => x.id === state.session);
    const firstOpen = state.availability.find((x) => x.remaining > 0);
    if (cur && cur.remaining <= 0 && firstOpen) state.session = firstOpen.id;
    renderSessions();
    renderPass();
  } catch { /* offline: keep default capacity */ }
}

async function fetchWalletStatus() {
  try {
    const res = await fetch("/api/wallet/status");
    if (!res.ok) return;
    const data = await res.json();
    state.wallet = { google: Boolean(data.google), samsung: Boolean(data.samsung) };
  } catch { /* wallet stays off */ }
}

async function addToWallet(provider) {
  if (!state.issued?.code) return;
  const buttons = $$("#wallet button");
  buttons.forEach((b) => { b.disabled = true; });
  state.walletNote = { key: "walletLoading", provider };
  renderPass();
  try {
    const res = await fetch("/api/wallet/link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider, code: state.issued.code }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.url) {
      state.walletNote = null;
      renderPass();
      window.open(data.url, "_blank", "noopener,noreferrer");
      return;
    }
    state.walletNote = { key: res.status === 503 && data.error === "not_configured" ? "walletNotConfigured" : "walletError", provider };
  } catch {
    state.walletNote = { key: "walletError", provider };
  } finally {
    buttons.forEach((b) => { b.disabled = false; });
    renderPass();
  }
}

async function submitRegistration(e) {
  e.preventDefault();
  clearFeedback();
  const E = STR[state.lang].errors;
  if (!$("#inputConsent").checked) return showFeedback("error", E.consent);

  const payload = {
    name: $("#inputName").value.trim(),
    email: $("#inputEmail").value.trim(),
    phone: $("#inputPhone").value.trim(),
    role: state.role,
    grade: $("#inputGrade").value.trim(),
    school: $("#inputSchool").value.trim(),
    session: state.session,
    guests: state.guests,
    source: $("#inputSource").value,
    lang: state.lang,
    consent: true,
    website: $("#inputWebsite").value,
  };
  if (!payload.name || !payload.email || !payload.phone) return showFeedback("error", E.invalid);

  const btn = $("#submitBtn");
  btn.disabled = true;
  btn.textContent = s("submittingBtn");
  try {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return showFeedback("error", E[data.error && E[data.error] ? data.error : "server"]);
    state.issued = { code: data.code, name: payload.name, session: payload.session, guests: payload.guests };
    state.walletNote = null;
    state.hint = false;
    renderPass();
    showFeedback("success", s("successMsg").replace("{code}", data.code));
    await fetchSessions();
    $("#passCard").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "nearest" });
  } catch {
    showFeedback("error", E.server);
  } finally {
    btn.disabled = false;
    btn.textContent = s("submitBtn");
  }
}

function savePassPng() {
  const code = state.issued?.code || "K7M9XP";
  const visitor = state.issued?.name || $("#inputName")?.value.trim() || s("passSample");
  const sess = SESSIONS.find((x) => x.id === (state.issued?.session || state.session)) || SESSIONS[0];
  const guests = state.issued?.guests || state.guests;

  const canvas = document.createElement("canvas");
  canvas.width = 920;
  canvas.height = 1120;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 920, 1120);
  ctx.fillStyle = "#3a6c9c";
  ctx.fillRect(0, 0, 920, 300);

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText(s("passKicker"), 56, 68);
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.font = '500 24px "Inter", sans-serif';
  ctx.fillText(t(EVENT.dateText), 56, 152);
  ctx.fillStyle = "#ffffff";
  ctx.font = '700 44px "Inter", sans-serif';
  ctx.fillText("Global Health Innovation", 56, 212);

  const field = (label, value, x, y) => {
    ctx.fillStyle = "#52525b";
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText(label, x, y);
    ctx.fillStyle = "#0a0a0a";
    ctx.font = '600 28px "Inter", sans-serif';
    ctx.fillText(String(value).slice(0, 26), x, y + 38);
  };
  field(s("passVisitor"), visitor, 56, 385);
  field(s("passSessionLong"), t(sess.shortLabel), 480, 385);
  field(s("passGuestsLong"), String(guests), 56, 505);
  field(s("passDeskLong"), s("passDesk"), 480, 505);

  ctx.fillStyle = "#f4f4f5";
  ctx.strokeStyle = "#e4e4e7";
  ctx.lineWidth = 2;
  ctx.fillRect(56, 610, 808, 280);
  ctx.strokeRect(56, 610, 808, 280);
  ctx.fillStyle = "#0a0a0a";
  ctx.font = '700 76px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText(code, 460, 720);
  let bx = 180;
  for (let i = 0; i < 42; i++) {
    const ch = code.charCodeAt(i % code.length);
    const w = ((ch + i * 7) % 4) * 2.5 + 3;
    if (i % 2 === 0 || (ch + i) % 5 !== 0) ctx.fillRect(bx, 765, w, 82);
    bx += w + (((ch * (i + 1)) % 2) * 3 + 4.5);
    if (bx > 730) break;
  }
  ctx.textAlign = "left";
  ctx.fillStyle = "#52525b";
  ctx.font = '500 22px "Inter", sans-serif';
  ctx.fillText(t(EVENT.shortVenue), 56, 1015);
  ctx.fillText(`${t(EVENT.timeText)} · ${t(EVENT.address)}`.slice(0, 70), 56, 1052);

  const link = document.createElement("a");
  link.download = `gi-openhouse-pass-${code}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function initRegister() {
  const form = $("#registerForm");
  if (!form) return;
  form.addEventListener("submit", submitRegistration);

  $("#rolePills").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-role]");
    if (!btn) return;
    state.role = btn.dataset.role;
    renderRoles();
  });
  $("#sessionsGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-session]");
    if (!btn || btn.disabled) return;
    state.session = btn.dataset.session;
    renderSessions();
    if (!state.issued) renderPass();
  });
  const bump = (d) => {
    state.guests = Math.max(1, Math.min(5, state.guests + d));
    renderStepper();
    if (!state.issued) renderPass();
  };
  $("#guestsMinus").addEventListener("click", () => bump(-1));
  $("#guestsPlus").addEventListener("click", () => bump(1));
  $("#inputSource").addEventListener("change", (e) => e.target.classList.toggle("is-empty", !e.target.value));

  $("#passCopy").addEventListener("click", async () => {
    if (!state.issued) { state.hint = true; renderPass(); return; }
    const btn = $("#passCopy");
    try {
      await navigator.clipboard.writeText(state.issued.code);
      btn.textContent = s("passCopied");
      setTimeout(() => { btn.textContent = s("passCopy"); }, 1800);
    } catch { btn.textContent = state.issued.code; }
  });
  $("#passSave").addEventListener("click", () => {
    if (!state.issued) { state.hint = true; renderPass(); return; }
    savePassPng();
  });
  $("#walletGoogle").addEventListener("click", () => addToWallet("google"));
  $("#walletSamsung").addEventListener("click", () => addToWallet("samsung"));

  renderStepper();
  fetchSessions();
  fetchWalletStatus();
}

/* ==========================================================================
   Motion: reveal on scroll, word-by-word hero quote, optional ASCII hero media
   ========================================================================== */
let revealObserver = null;
function observeReveals() {
  const targets = $$("[data-reveal]:not(.is-in)");
  if (!targets.length) return;
  if (REDUCED || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-in"));
    return;
  }
  revealObserver ||= new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          revealObserver.unobserve(en.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );
  targets.forEach((el) => revealObserver.observe(el));
}

function splitWords() {
  $$("[data-split]").forEach((el) => {
    const text = el.textContent.trim();
    if (!text || REDUCED) { el.classList.add("is-in"); return; }
    let parts;
    if (state.lang === "th" && "Segmenter" in Intl) {
      parts = Array.from(new Intl.Segmenter("th", { granularity: "word" }).segment(text), (x) => x.segment);
    } else {
      parts = text.split(/(\s+)/);
    }
    el.setAttribute("aria-label", text);
    el.textContent = "";
    el.classList.add("split");
    let i = 0;
    parts.forEach((p) => {
      if (/^\s+$/.test(p)) { el.appendChild(document.createTextNode(p)); return; }
      const span = document.createElement("span");
      span.className = "w";
      span.setAttribute("aria-hidden", "true");
      span.style.setProperty("--i", String(i++));
      span.textContent = p;
      el.appendChild(span);
    });
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-in")));
  });
}

// ASCII hero background, set on the hero in index.html:
//   data-live  = density map for the live animated version (public/hero-ascii.js)
//   data-media = still fallback: .webp/.jpg/.png image, or .mp4/.webm silent loop
// (a video is skipped when the visitor prefers reduced motion). Both empty = nothing is loaded.
async function loadHeroAscii() {
  const host = $("#heroAscii");
  if (!host) return;
  // Preferred: the live, animated canvas version (data-live = density map). If it can't start
  // for any reason, fall back to the still image below (data-media).
  const live = host.dataset.live?.trim();
  if (live) {
    try {
      const mod = await import("/hero-ascii.js");
      await mod.startHeroAscii(host, { src: live, reduced: REDUCED });
      return;
    } catch (err) {
      console.warn("Live ASCII hero unavailable, using the still image instead.", err);
      host.querySelector("canvas")?.remove();
    }
  }
  const src = host.dataset.media?.trim();
  if (!src) return;
  const isVideo = /\.(mp4|webm)$/i.test(src);
  if (isVideo && REDUCED) return;
  const media = document.createElement(isVideo ? "video" : "img");
  media.setAttribute("aria-hidden", "true");
  if (isVideo) {
    media.muted = true; media.loop = true; media.autoplay = true; media.playsInline = true;
    media.preload = "metadata";
  } else {
    media.alt = "";
  }
  media.src = src;
  host.appendChild(media);
}

// Home on phones: keep the first screen clean, then slide the top bar in after the visitor scrolls.
// (Desktop needs no JS: the nav sits after the hero and sticks once you scroll to it.)
function initNavReveal() {
  const nav = $("#siteNav");
  const hero = $("#top");
  if (PAGE !== "home" || !nav || !hero) return;
  let queued = false;
  const update = () => {
    queued = false;
    nav.classList.toggle("nav-in", window.scrollY > hero.offsetHeight * 0.5);
  };
  window.addEventListener("scroll", () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ==========================================================================
   Boot
   ========================================================================== */
function renderAll() {
  applyStatic();
  renderNav();
  renderMenu();
  renderFooter();
  renderStats();
  renderExplore();
  renderStudy();
  renderPhotos();
  renderShowcases();
  renderFacts();
  renderSteps();
  renderFaq();
  renderTransit();
  renderEventBits();
  renderNews();
  renderMap();
  renderRoles();
  renderSources();
  renderSessions();
  renderStepper();
  renderPass();
  syncUrls();
  observeReveals();
}

function setLang(lang) {
  if (lang !== "en" && lang !== "th") return;
  state.lang = lang;
  try { localStorage.setItem("gi-lang", lang); } catch { /* ignore */ }
  const menuWasOpen = !$("#menuSheet")?.hidden;
  renderAll();
  if (menuWasOpen) { $("#menuSheet").hidden = false; }
}

document.addEventListener("click", (e) => {
  const lang = e.target.closest("[data-lang]");
  if (lang) return setLang(lang.dataset.lang);
  if (e.target.closest("#menuOpen")) return openMenu();
  if (e.target.closest("#menuClose")) return closeMenu();
  if (e.target.closest("#menuSheet a")) closeMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => { if (e.matches) closeMenu(false); });

renderAll();
splitWords();
initRegister();
initNewsroom();
initNavReveal();
loadHeroAscii();
