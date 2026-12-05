// Search and AI-answer visibility (SEO / GEO / AEO).
// The pages in /public are filled from content.js by site.js in the browser. Most AI crawlers don't run
// JavaScript, so the Worker fills the same spots on the server, serves the Thai version under /th,
// and adds head tags, structured data, /sitemap.xml and /llms.txt. All text comes from content.js and
// strings.js, so there is nothing to keep in step by hand. A new page needs an entry in PAGES below,
// in wrangler.jsonc (run_worker_first) and in PAGE_PATHS in public/site.js.
import { EVENT, ABOUT, SCHEDULE, FAQ, NEWS } from "../public/content.js";
import { STR } from "../public/strings.js";

const ORIGIN = "https://gi-spsm.com";
const LIVE_HOSTS = ["gi-spsm.com", "www.gi-spsm.com"];
const LANGS = ["en", "th"];
const OG_IMAGE = `${ORIGIN}/assets/og.png`;

const PAGES = {
  "/": {
    id: "home",
    desc: {
      en: "Meet the Global Health Innovation (GI) major at Satit Prasarnmit Secondary, Bangkok: medical science and health innovation for M.4–M.6. GI Open House 2027 on Jan 24, 2027.",
      th: "รู้จักวิชาเอกวิทยาศาสตร์นวัตกรรมทางการแพทย์ (GI) ม.4–ม.6 โรงเรียนสาธิต มศว ประสานมิตร (ฝ่ายมัธยม) และงาน GI Open House 2027 วันอาทิตย์ที่ 24 มกราคม 2570",
    },
  },
  "/openhouse": {
    id: "openhouse",
    desc: {
      en: "Register free for GI Open House 2027 on Sunday, January 24, 2027 at SWU Prasarnmit Secondary, Bangkok. Guided group tours of the GI exhibition, 1–5 visitors per pass.",
      th: "ลงทะเบียนเข้าชม GI Open House 2027 ฟรี วันอาทิตย์ที่ 24 มกราคม 2570 ณ โรงเรียนสาธิต มศว ประสานมิตร (ฝ่ายมัธยม) เข้าชมนิทรรศการแบบกลุ่ม 1–5 ท่านต่อบัตรผ่าน",
    },
  },
  "/about": {
    id: "about",
    desc: {
      en: "The Global Health Innovation major (M.4–M.6) at Srinakharinwirot University Prasarnmit Demonstration School: medical science, health innovation, inquiry.",
      th: "วิชาเอกวิทยาศาสตร์นวัตกรรมทางการแพทย์ (Global Health Innovation) ระดับ ม.4–ม.6 บูรณาการวิทยาศาสตร์การแพทย์ นวัตกรรมสุขภาพ และการเรียนรู้แบบสหวิทยาการ",
    },
  },
  "/faq": {
    id: "faq",
    desc: {
      en: "How GI Open House 2027 guided entry works, the Jan 24, 2027 event date and registration window, what to bring, and how to reach SWU Prasarnmit Secondary by BTS or MRT.",
      th: "คำถามที่พบบ่อยเกี่ยวกับ GI Open House 2027: การเข้าชมแบบกลุ่ม กำหนดวันงาน 24 ม.ค. 2570 และช่วงลงทะเบียน สิ่งที่ต้องนำมา และการเดินทางด้วย BTS / MRT",
    },
  },
  "/newsroom": {
    id: "newsroom",
    desc: {
      en: "Official announcements, Open House milestones and updates from the Global Health Innovation (GI) major at SWU Prasarnmit Secondary, Bangkok.",
      th: "ประกาศและข่าวสารจากวิชาเอกวิทยาศาสตร์นวัตกรรมทางการแพทย์ (GI) โรงเรียนสาธิต มศว ประสานมิตร (ฝ่ายมัธยม)",
    },
  },
};

const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const t = (val, lang) => (val && typeof val === "object" ? val[lang] ?? val.en ?? "" : val ?? "");
const s = (key, lang) => STR[lang][key] ?? STR.en[key] ?? "";
const pad2 = (n) => String(n).padStart(2, "0");
// Empty until there is a real address; never publish an example.com placeholder to crawlers.
const realEmail = () => (/@example\.(com|org|net)$/i.test(EVENT.contactEmail) ? "" : EVENT.contactEmail);

const localPath = (path, lang) => (lang === "th" ? (path === "/" ? "/th" : `/th${path}`) : path);
const absolute = (path, lang) => ORIGIN + localPath(path, lang);

/** "/th/about" → { path: "/about", lang: "th" }; null if the address isn't one of our pages. */
export function matchPage(pathname) {
  const thai = /^\/th(\/|$)/.test(pathname);
  const path = thai ? pathname.slice(3).replace(/\/$/, "") || "/" : pathname;
  return Object.hasOwn(PAGES, path) ? { path, lang: thai ? "th" : "en" } : null;
}

function localHref(href, lang) {
  const [, path, tail] = href.match(/^([^?#]*)(.*)$/);
  return Object.hasOwn(PAGES, path) ? localPath(path, lang) + tail : href;
}

/* ---------- Server-side versions of the blocks site.js renders ---------- */
const divider = (i) => (i ? '<span class="divider-v" aria-hidden="true"></span>' : "");

const blocks = {
  stats: (lang) =>
    ABOUT.stats
      .map((st, i) => `${divider(i)}<div class="stat"><p class="stat-value">${esc(st.value)}</p><p class="stat-label">${esc(t(st.label, lang))}</p></div>`)
      .join(""),
  explore: (lang) =>
    ABOUT.highlights
      .map((h, i) => `<div class="x-row" data-reveal><span class="x-num">${pad2(i + 1)}</span><h3 class="x-title">${esc(t(h.title, lang))}</h3><p class="x-desc">${esc(t(h.text, lang))}</p></div>`)
      .join(""),
  study: (lang) =>
    ABOUT.highlights
      .map((h) => `<article class="card" data-reveal><span class="card-num">${esc(h.num)}</span><h3 class="card-title">${esc(t(h.title, lang))}</h3><p class="card-text">${esc(t(h.text, lang))}</p></article>`)
      .join(""),
  facts: (lang, set) => {
    const rows =
      set === "openhouse"
        ? [
            [s("factDate", lang), t(EVENT.shortDate, lang)],
            [s("factEntry", lang), s("factEntryVal", lang)],
            [s("factAdmission", lang), s("factFree", lang)],
          ]
        : [
            [s("factDate", lang), t(EVENT.shortDate, lang)],
            [s("factEntry", lang), t(EVENT.timeText, lang)],
            [s("factVenue", lang), t(EVENT.shortVenue, lang)],
          ];
    return rows
      .map(([k, v], i) => `${divider(i)}<div class="fact"><p class="fact-label">${esc(k)}</p><p class="fact-value">${esc(v)}</p></div>`)
      .join("");
  },
  steps: (lang) =>
    SCHEDULE.map((item, i) => {
      const [num, rawTitle] = String(item.time).split(" · ");
      const title = (STR[lang].stepTitles || [])[i] || rawTitle || "";
      return `<article class="step" data-reveal><p class="step-num">${esc(num || pad2(i + 1))}</p><h3 class="step-title">${esc(title)}</h3><p class="step-desc">${esc(t(item.title, lang))}</p><p class="step-place">${esc(t(item.place, lang))}</p></article>`;
    }).join(""),
  faq: (lang) =>
    FAQ.map(
      (item, i) => `<details class="faq" name="faq"${i === 0 ? " open" : ""} data-reveal><summary><span>${esc(t(item.q, lang))}</span><i class="chev" aria-hidden="true"></i></summary><div class="faq-answer">${esc(t(item.a, lang))}</div></details>`
    ).join(""),
  transit: (lang) =>
    (STR[lang].transit || []).map(([k, v]) => `<div class="transit-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join(""),
  news: (lang, featured) => {
    const labels = s("newsCats", lang) || {};
    const top = NEWS.find((n) => n.featured);
    const items = featured ? (top ? [top] : []) : NEWS.filter((n) => n !== top);
    return items
      .map((n) => {
        const link = n.href && n.cta ? `<a class="news-link" href="${esc(localHref(n.href, lang))}">${esc(t(n.cta, lang))}</a>` : "";
        const meta = `<span class="news-date">${esc(t(n.date, lang))}</span><span class="chip">${esc(labels[n.category] || n.category)}</span>`;
        return featured
          ? `<article class="news-featured-card"><div class="news-featured-meta">${meta}</div><h2 class="news-featured-title">${esc(t(n.title, lang))}</h2><p class="news-item-body">${esc(t(n.summary, lang))}</p>${link}</article>`
          : `<article class="news-item"><div class="news-meta">${meta}</div><div class="news-content"><h3 class="news-item-title">${esc(t(n.title, lang))}</h3><p class="news-item-body">${esc(t(n.summary, lang))}</p>${link}</div></article>`;
      })
      .join("");
  },
  nav: (lang, pageId) => {
    const links = Object.entries(PAGES)
      .map(([path, p]) => `<a class="nav-pill" href="${localPath(path, lang)}"${p.id === pageId ? ' aria-current="page"' : ""}>${esc(s(`nav_${p.id}`, lang))}</a>`)
      .join("");
    return `<div class="nav-inner"><div class="nav-left"><a class="wordmark" href="${localPath("/", lang)}" aria-label="GI Major SPSM"><img src="/assets/gi-mark.svg" width="36" height="36" alt="" /></a><nav class="nav-pills" aria-label="${esc(s("navLabel", lang))}">${links}</nav></div><a class="nav-register" href="${localPath("/openhouse", lang)}#register">${esc(s("navRegister", lang))}</a></div>`;
  },
  footer: (lang) => {
    const out = (href, key) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(s(key, lang))}</a>`;
    const mail = realEmail() ? `<a href="mailto:${esc(realEmail())}">${esc(s("linkContact", lang))}</a>` : "";
    const other = lang === "th" ? "en" : "th";
    return `<div class="footer-top"><div class="footer-brand"><img class="footer-logo" src="/assets/gi-logo.svg" width="112" height="112" alt="GI Major SPSM, Global Health Innovation Science" /><p class="footer-name">${esc(s("footBrand", lang))}</p><p>${esc(t(EVENT.venue, lang))}</p><p>${esc(t(EVENT.address, lang))}</p></div><nav class="footer-links" aria-label="${esc(s("footLinks", lang))}">${out(EVENT.facebook, "linkFacebook")}${out(EVENT.instagram, "igBtn")}${out(EVENT.openChat, "linkOpenChat")}${out(EVENT.mapsUrl, "linkMaps")}${out(EVENT.campusMapUrl, "linkCampus")}${mail}</nav></div><div class="footer-bottom"><span>${esc(s("copyright", lang))}</span><a href="${localPath("/", other)}" hreflang="${other}" lang="${other}">${other === "th" ? "ภาษาไทย" : "English"}</a></div>`;
  },
};

/* ---------- Structured data ---------- */
function structuredData(path, lang) {
  const page = PAGES[path];
  const url = absolute(path, lang);
  const ref = (id) => ({ "@id": `${ORIGIN}/#${id}` });
  const address = { "@type": "PostalAddress", streetAddress: EVENT.address.en, addressLocality: "Bangkok", postalCode: "10110", addressCountry: "TH" };

  const graph = [
    {
      "@type": "EducationalOrganization",
      ...ref("school"),
      name: EVENT.venue.en,
      alternateName: [EVENT.venue.th, EVENT.shortVenue.en, "Satit Prasarnmit"],
      address,
    },
    {
      "@type": "EducationalOrganization",
      ...ref("gi"),
      name: ABOUT.title.en,
      alternateName: [ABOUT.title.th, "GI Major SPSM", EVENT.facebookName],
      description: t(EVENT.tagline, lang),
      url: `${ORIGIN}/`,
      logo: `${ORIGIN}/apple-touch-icon.png`,
      parentOrganization: ref("school"),
      address,
      sameAs: [EVENT.facebook, EVENT.instagram],
      ...(realEmail() && { email: realEmail() }),
    },
    { "@type": "WebSite", ...ref("website"), url: `${ORIGIN}/`, name: STR.en.footBrand, inLanguage: LANGS, publisher: ref("gi") },
    {
      "@type": path === "/faq" ? "FAQPage" : path === "/about" ? "AboutPage" : "WebPage",
      "@id": `${url}#page`,
      url,
      name: s(`title_${page.id}`, lang),
      description: page.desc[lang],
      inLanguage: lang,
      isPartOf: ref("website"),
      about: ref("gi"),
      ...(path === "/faq" && {
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: t(f.q, lang), acceptedAnswer: { "@type": "Answer", text: t(f.a, lang) } })),
      }),
    },
  ];

  if (path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: s("nav_home", lang), item: absolute("/", lang) },
        { "@type": "ListItem", position: 2, name: s(`nav_${page.id}`, lang), item: url },
      ],
    });
  }
  if (path === "/about") {
    graph.push({ "@type": "EducationalOccupationalProgram", name: t(ABOUT.title, lang), description: t(ABOUT.body, lang), url, provider: ref("gi") });
  }
  // Event markup needs a real date: it appears by itself once EVENT.startsAt is filled in.
  if (EVENT.startsAt && (path === "/" || path === "/openhouse")) {
    graph.push({
      "@type": "EducationEvent",
      name: t(EVENT.name, lang),
      description: PAGES["/openhouse"].desc[lang],
      startDate: EVENT.startsAt,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: t(EVENT.venue, lang), address },
      organizer: ref("gi"),
      image: OG_IMAGE,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "THB", url: `${absolute("/openhouse", lang)}#register` },
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

function headTags(path, lang) {
  const page = PAGES[path];
  const url = absolute(path, lang);
  const meta = (attr, key, value) => `<meta ${attr}="${key}" content="${esc(value)}" />`;
  return [
    `<link rel="canonical" href="${url}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${absolute(path, l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${absolute(path, "en")}" />`,
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", STR.en.footBrand),
    meta("property", "og:title", s(`title_${page.id}`, lang)),
    meta("property", "og:description", page.desc[lang]),
    meta("property", "og:url", url),
    meta("property", "og:image", OG_IMAGE),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", "Every cure starts with a question. GI Open House 2027, Global Health Innovation."),
    meta("property", "og:locale", lang === "th" ? "th_TH" : "en_US"),
    meta("property", "og:locale:alternate", lang === "th" ? "en_US" : "th_TH"),
    meta("name", "twitter:card", "summary_large_image"),
    `<script type="application/ld+json">${JSON.stringify(structuredData(path, lang)).replace(/</g, "\\u003c")}</script>`,
  ].join("\n  ");
}

/* ---------- Responses ---------- */
export async function servePage(request, env, { path, lang }) {
  const url = new URL(request.url);
  // Ask for the plain file: the browser's cache validators belong to the rewritten page, not to the asset.
  const asset = await env.ASSETS.fetch(new Request(new URL(path, url.origin), { method: request.method }));
  if (!asset.ok) return asset;

  const page = PAGES[path];
  const html = (value) => ({ element: (e) => void e.setInnerContent(value, { html: true }) });
  const text = (value) => ({ element: (e) => void e.setInnerContent(value) });
  const attr = (name, value) => ({ element: (e) => void e.setAttribute(name, value) });

  const rewriter = new HTMLRewriter()
    .on("html", attr("lang", lang))
    .on("head > title", text(s(`title_${page.id}`, lang)))
    .on('meta[name="description"]', attr("content", page.desc[lang]))
    .on("head", { element: (e) => void e.append(`  ${headTags(path, lang)}\n`, { html: true }) })
    .on("[data-i18n]", { element: (e) => void e.setInnerContent(s(e.getAttribute("data-i18n"), lang)) })
    .on("[data-i18n-html]", { element: (e) => void e.setInnerContent(s(e.getAttribute("data-i18n-html"), lang), { html: true }) })
    .on("[data-i18n-attr]", {
      element(e) {
        for (const pair of e.getAttribute("data-i18n-attr").split(",")) {
          const [name, key] = pair.split(":").map((x) => x.trim());
          e.setAttribute(name, s(key, lang));
        }
      },
    })
    .on("a[href]", { element: (e) => void e.setAttribute("href", localHref(e.getAttribute("href"), lang)) })
    .on("#siteNav", html(blocks.nav(lang, page.id)))
    .on("#siteFooter", html(blocks.footer(lang)))
    .on("[data-stats]", html(blocks.stats(lang)))
    .on("[data-explore]", html(blocks.explore(lang)))
    .on("[data-study]", html(blocks.study(lang)))
    .on("[data-facts]", { element: (e) => void e.setInnerContent(blocks.facts(lang, e.getAttribute("data-facts")), { html: true }) })
    .on("[data-steps]", html(blocks.steps(lang)))
    .on("[data-faq]", html(blocks.faq(lang)))
    .on("[data-transit]", html(blocks.transit(lang)))
    .on("#newsFeatured", html(blocks.news(lang, true)))
    .on("#newsList", html(blocks.news(lang, false)))
    .on("#whereValue", text(s("whereVal", lang).replace("{venue}", t(EVENT.venue, lang))))
    .on("#passDate", text(t(EVENT.shortDate, lang)))
    .on(".venue-name", text(t(EVENT.venue, lang)))
    .on(".venue-info .body", text(t(EVENT.address, lang)))
    .on("#linkMaps", attr("href", EVENT.mapsUrl))
    .on("#linkCampus", attr("href", EVENT.campusMapUrl));

  const headers = new Headers(asset.headers);
  headers.delete("etag");
  headers.delete("content-length");
  headers.set("content-language", lang);
  // Branch previews and *.workers.dev copies must not compete with the real site in search.
  if (!LIVE_HOSTS.includes(url.hostname)) headers.set("x-robots-tag", "noindex");
  return rewriter.transform(new Response(asset.body, { status: asset.status, headers }));
}

const textResponse = (body, type) =>
  new Response(body, { headers: { "content-type": `${type}; charset=utf-8`, "cache-control": "public, max-age=3600" } });

export function sitemap() {
  const entries = Object.keys(PAGES).flatMap((path) =>
    LANGS.map((lang) => {
      const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(path, l)}"/>`).join("\n");
      return `  <url>\n    <loc>${absolute(path, lang)}</loc>\n${alternates}\n  </url>`;
    })
  );
  return textResponse(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`,
    "application/xml"
  );
}

export function llmsTxt() {
  const lines = [
    `# ${ABOUT.title.en} (GI), ${EVENT.shortVenue.en}, Bangkok`,
    "",
    `> ${EVENT.tagline.en}`,
    "",
    ABOUT.body.en,
    "",
    "## Key facts",
    `- Thai name: ${ABOUT.title.th}`,
    `- School: ${EVENT.venue.en}`,
    `- Address: ${EVENT.address.en}`,
    ...ABOUT.stats.map((st) => `- ${st.label.en}: ${st.value}`),
    "",
    "## What students explore",
    ...ABOUT.highlights.map((h) => `- ${h.title.en}: ${h.text.en}`),
    "",
    `## ${EVENT.name.en}`,
    `- Theme: ${EVENT.theme.en}`,
    `- Date: ${EVENT.dateText.en}`,
    `- Official school registration window: ${EVENT.schoolRegistrationWindow.en} (${EVENT.schoolPortalUrl})`,
    `- Entry: ${EVENT.timeText.en}, free admission`,
    `- Registration: ${ORIGIN}/openhouse#register`,
    "",
    "## Questions and answers",
    ...FAQ.flatMap((f) => [`### ${f.q.en}`, f.a.en, ""]),
    "## ภาษาไทย",
    EVENT.tagline.th,
    ABOUT.body.th,
    "",
    "## Pages",
    ...Object.entries(PAGES).map(([path, p]) => `- [${STR.en[`title_${p.id}`]}](${absolute(path, "en")}) · [ภาษาไทย](${absolute(path, "th")})`),
    "",
    "## Official channels",
    `- Facebook: ${EVENT.facebook}`,
    `- Instagram: ${EVENT.instagram}`,
    `- LINE OpenChat: ${EVENT.openChat}`,
  ];
  return textResponse(`${lines.join("\n")}\n`, "text/plain");
}
