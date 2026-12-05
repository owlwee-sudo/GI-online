import { EVENT, ABOUT, SCHEDULE, SESSIONS, CATEGORIES, MAP, FAQ } from "/content.js";

const UI = {
  en: {
    skip: "Skip to main content",
    navAbout: "Major",
    navSchedule: "Group Tour",
    navMap: "Campus Map",
    navRegister: "Register",
    navFaq: "FAQ",
    navCta: "Register",
    heroEyebrow: "SWU PRASARNMIT SECONDARY · DATE TBA",
    heroBtnPrimary: "Reserve Group Entry",
    heroBtnSecondary: "Explore Campus Map",
    seatsLeftLabel: "group spots open",
    stages: [
      { id: "thread", label: "Stage 1: Thread (Replay)" },
      { id: "rna", label: "Stage 2: RNA" },
      { id: "dna", label: "Stage 3: DNA" },
      { id: "gi", label: "Stage 4: GI" },
      { id: "expand", label: "Stage 5: Global Health Innovation" },
    ],
    aboutEyebrow: "01 · THE MAJOR",
    scheduleEyebrow: "02 · GROUP VISIT FLOW",
    scheduleTitle: "How Group Entry Works",
    scheduleLead: "Visitors enter the exhibition in guided groups. Final date and round times will be confirmed soon.",
    mapEyebrow: "03 · CAMPUS MAP",
    mapTitle: "Interactive Campus Map",
    mapLead: "Based on the Satit Prasarnmit Secondary (SPSM) campus directory. Select any building to view floor details and GI exhibition updates.",
    allZones: "All Buildings",
    gridScaleNote: "SPSM CAMPUS · SUKHUMVIT 23",
    inspectorZoneLabel: "Selected Building",
    mapRefLabel: "SPSM Map Reference ↗",
    registerEyebrow: "04 · GROUP ENTRY PASS",
    registerTitle: "Reserve Group Entry",
    registerLead: "Admission is free. Visitors tour the exhibition in guided groups—register your group (1–5 people) to receive your 6-character check-in pass.",
    roleLabel: "Visitor Role",
    roles: [
      { id: "student", label: "Student" },
      { id: "parent", label: "Parent" },
      { id: "teacher", label: "Teacher / Counselor" },
      { id: "other", label: "Guest" },
    ],
    nameLabel: "Full Name",
    namePlaceholder: "e.g. Pattharaphon Wattanapong",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    phoneLabel: "Phone Number",
    phonePlaceholder: "081-234-5678",
    gradeLabel: "Grade / Track",
    gradeOptional: "Optional",
    gradePlaceholder: "e.g. M.3 / Science-Math",
    schoolLabel: "School / Organization",
    schoolPlaceholder: "e.g. Satit Prasarnmit",
    sessionLabel: "Select Entry Group",
    seatsRemainingFmt: "{rem} / {cap} spots open",
    sessionFull: "Full",
    guestsLabel: "Group Size",
    guestsHelp: "1–5 visitors per group",
    sourceLabel: "How did you hear about us?",
    sources: [
      { id: "instagram", label: "Instagram (@gi.spsm)" },
      { id: "friend", label: "Friend or Senior" },
      { id: "school", label: "School Announcement / Teacher" },
      { id: "web", label: "Website / Search" },
      { id: "other", label: "Other" },
    ],
    consentText: "I consent to GI Open House 2027 storing my registration details solely for group check-in and event capacity planning.",
    submitBtn: "Confirm Group Entry →",
    submittingBtn: "Issuing Pass...",
    errors: {
      consent: "Please accept the data consent checkbox before submitting.",
      invalid: "Please check your name, email address, phone number, and selected group.",
      full: "That entry group has reached capacity. Please choose the other slot.",
      duplicate: "This email is already registered for the selected entry group.",
      server: "Unable to complete registration right now. Please try again in a moment.",
    },
    successMsg: "Group entry confirmed. Present pass code {code} at the GI Check-In Desk.",
    passKicker: "GI OPEN HOUSE 2027 · ADMIT PASS",
    passPreviewBadge: "PREVIEW PASS",
    passConfirmedBadge: "CONFIRMED",
    passVisitor: "VISITOR",
    passSession: "ENTRY GROUP",
    passGuests: "GROUP SIZE",
    passDesk: "CHECK-IN",
    passDeskVal: "GI Check-In",
    passSampleVisitor: "Guest Preview",
    passCopy: "Copy Code",
    passCopied: "Copied!",
    passDownload: "Save Pass PNG",
    walletHeading: "ADD TO MOBILE WALLET",
    googleWalletBtn: "Google Wallet",
    samsungWalletBtn: "Samsung Wallet",
    walletPreviewHint: "Confirm your group entry first to add your personal pass to Google or Samsung Wallet.",
    walletLoading: "Generating wallet pass...",
    walletNotConfigured: "{provider} credentials are not configured yet. Use Save Pass PNG for now.",
    walletError: "Could not generate wallet pass right now. Please try Save Pass PNG instead.",
    faqEyebrow: "05 · QUESTIONS",
    faqTitle: "Frequently Asked Questions",
    faqLead: "Everything you need to know before arriving at Srinakharinwirot University Prasarnmit.",
    footerLinksTitle: "Navigation",
    footerVenueTitle: "Venue & Portal",
    footerMaps: "Open in Google Maps",
    footerCampusMap: "SPSM Campus Directory",
    footerInstagram: "Instagram @gi.spsm",
    footerAdmin: "Staff Check-In Portal",
    footerCopy: "© 2027 Global Health Innovation Major · Satit Prasarnmit Secondary",
  },
  th: {
    skip: "ข้ามไปยังเนื้อหาหลัก",
    navAbout: "วิชาเอก",
    navSchedule: "การเข้าชม",
    navMap: "แผนผังโรงเรียน",
    navRegister: "ลงทะเบียน",
    navFaq: "คำถามที่พบบ่อย",
    navCta: "ลงทะเบียน",
    heroEyebrow: "สาธิต มศว ประสานมิตร (ฝ่ายมัธยม) · กำหนดวันเร็ว ๆ นี้",
    heroBtnPrimary: "จองรอบเข้าชมแบบกลุ่ม",
    heroBtnSecondary: "ดูแผนผังโรงเรียน",
    seatsLeftLabel: "ที่ว่างรอบเข้าชม",
    stages: [
      { id: "thread", label: "ขั้นที่ 1: เส้นใย (เล่นซ้ำ)" },
      { id: "rna", label: "ขั้นที่ 2: RNA" },
      { id: "dna", label: "ขั้นที่ 3: DNA" },
      { id: "gi", label: "ขั้นที่ 4: GI" },
      { id: "expand", label: "ขั้นที่ 5: Global Health Innovation" },
    ],
    aboutEyebrow: "01 · วิชาเอก GI",
    scheduleEyebrow: "02 · รูปแบบการเข้าชม",
    scheduleTitle: "ขั้นตอนการเข้าชมแบบกลุ่ม",
    scheduleLead: "ผู้เข้าร่วมจะเดินชมนิทรรศการร่วมกันเป็นกลุ่มตามรอบ โดยวันจัดงานและเวลาแต่ละรอบจะประกาศยืนยันอีกครั้ง",
    mapEyebrow: "03 · แผนผังโรงเรียน",
    mapTitle: "แผนผังอาคารและพื้นที่โรงเรียน",
    mapLead: "อ้างอิงจากแผนผังโรงเรียนสาธิต มศว ประสานมิตร (ฝ่ายมัธยม) คลิกที่แต่ละอาคารเพื่อดูข้อมูลชั้นเรียนและจุดจัดงานสาย GI",
    allZones: "ทุกอาคาร",
    gridScaleNote: "ผังโรงเรียน · สุขุมวิท 23",
    inspectorZoneLabel: "อาคารที่เลือก",
    mapRefLabel: "อ้างอิงแผนผังโรงเรียน (e-spsm.online) ↗",
    registerEyebrow: "04 · บัตรผ่านเข้าชมแบบกลุ่ม",
    registerTitle: "ลงทะเบียนเข้าชมแบบกลุ่ม",
    registerLead: "เข้าร่วมงานฟรี เดินชมนิทรรศการแบบเป็นกลุ่ม ลงทะเบียน 1–5 ท่านต่อกลุ่มเพื่อรับรหัสผ่าน 6 หลักสำหรับแสดงที่จุดเช็คอิน",
    roleLabel: "สถานะผู้เข้าร่วม",
    roles: [
      { id: "student", label: "นักเรียน" },
      { id: "parent", label: "ผู้ปกครอง" },
      { id: "teacher", label: "ครูแนะแนว" },
      { id: "other", label: "บุคคลทั่วไป" },
    ],
    nameLabel: "ชื่อ–นามสกุล",
    namePlaceholder: "เช่น ภัทรพล วัฒนพงศ์",
    emailLabel: "อีเมล",
    emailPlaceholder: "you@example.com",
    phoneLabel: "เบอร์โทรศัพท์",
    phonePlaceholder: "081-234-5678",
    gradeLabel: "ระดับชั้น / สายการเรียน",
    gradeOptional: "ไม่บังคับ",
    gradePlaceholder: "เช่น ม.3 / วิทย์-คณิต",
    schoolLabel: "โรงเรียน / สังกัด",
    schoolPlaceholder: "เช่น สาธิต มศว ประสานมิตร",
    sessionLabel: "เลือกรอบเข้าชมแบบกลุ่ม",
    seatsRemainingFmt: "ว่าง {rem} / {cap} ที่",
    sessionFull: "เต็มแล้ว",
    guestsLabel: "จำนวนผู้ร่วมกลุ่ม",
    guestsHelp: "1–5 ท่านต่อกลุ่ม",
    sourceLabel: "ทราบข่าวงานนี้จากช่องทางใด",
    sources: [
      { id: "instagram", label: "Instagram (@gi.spsm)" },
      { id: "friend", label: "เพื่อนหรือรุ่นพี่แนะนำ" },
      { id: "school", label: "ประกาศโรงเรียน / อาจารย์" },
      { id: "web", label: "เว็บไซต์ / ค้นหา" },
      { id: "other", label: "อื่น ๆ" },
    ],
    consentText: "ยินยอมให้ทีมงาน GI Open House 2027 จัดเก็บข้อมูลเพื่อใช้ยืนยันการเข้าชมแบบกลุ่มและบริหารจำนวนผู้เข้าร่วม",
    submitBtn: "ยืนยันรอบเข้าชมแบบกลุ่ม →",
    submittingBtn: "กำลังออกบัตรผ่าน...",
    errors: {
      consent: "กรุณากดยืนยันความยินยอมก่อนส่งแบบฟอร์ม",
      invalid: "กรุณาตรวจสอบชื่อ อีเมล เบอร์โทรศัพท์ และรอบที่เลือกให้ถูกต้อง",
      full: "รอบเข้าชมที่เลือกเต็มแล้ว กรุณาเลือกอีกรอบ",
      duplicate: "อีเมลนี้ได้ลงทะเบียนในรอบเข้าชมที่เลือกไว้แล้ว",
      server: "ไม่สามารถบันทึกข้อมูลได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง",
    },
    successMsg: "ลงทะเบียนกลุ่มสำเร็จ แสดงรหัสผ่าน {code} ที่จุดเช็คอิน GI",
    passKicker: "GI OPEN HOUSE 2027 · บัตรผ่านเข้างาน",
    passPreviewBadge: "ตัวอย่างบัตร",
    passConfirmedBadge: "ยืนยันแล้ว",
    passVisitor: "ผู้เข้าร่วม",
    passSession: "รอบเข้าชม",
    passGuests: "จำนวนในกลุ่ม",
    passDesk: "จุดลงทะเบียน",
    passDeskVal: "จุดเช็คอิน GI",
    passSampleVisitor: "ตัวอย่างผู้ลงทะเบียน",
    passCopy: "คัดลอกรหัส",
    passCopied: "คัดลอกแล้ว!",
    passDownload: "บันทึกภาพบัตร",
    walletHeading: "เพิ่มลงในแอปกระเป๋าดิจิทัล",
    googleWalletBtn: "Google Wallet",
    samsungWalletBtn: "Samsung Wallet",
    walletPreviewHint: "กรุณายืนยันการลงทะเบียนก่อนเพื่อเพิ่มบัตรผ่านส่วนตัวลงใน Google หรือ Samsung Wallet",
    walletLoading: "กำลังสร้างลิงก์บัตรผ่าน...",
    walletNotConfigured: "ยังไม่ได้ตั้งค่าคีย์สำหรับ {provider} สามารถกดบันทึกภาพบัตร PNG ใช้งานได้ทันที",
    walletError: "ไม่สามารถสร้างบัตรผ่านดิจิทัลได้ในขณะนี้ กรุณาใช้ปุ่มบันทึกภาพบัตร PNG แทน",
    faqEyebrow: "05 · คำถามที่พบบ่อย",
    faqTitle: "ข้อมูลเตรียมความพร้อมก่อนมาร่วมงาน",
    faqLead: "รวมคำตอบสำหรับนักเรียน ผู้ปกครอง และการเดินทางมายังโรงเรียนสาธิต มศว ประสานมิตร",
    footerLinksTitle: "เมนูลัด",
    footerVenueTitle: "สถานที่และระบบเจ้าหน้าที่",
    footerMaps: "เปิดแผนที่ Google Maps",
    footerCampusMap: "แผนผังโรงเรียน (e-spsm.online)",
    footerInstagram: "Instagram @gi.spsm",
    footerAdmin: "หน้าเช็คอินสำหรับเจ้าหน้าที่",
    footerCopy: "© 2570 วิชาเอก Global Health Innovation · สาธิต มศว ประสานมิตร (ฝ่ายมัธยม)",
  },
};

const state = {
  lang: "en",
  activeCat: "all",
  selectedBoothId: "WW",
  selectedRole: "student",
  selectedSession: SESSIONS[0].id,
  guests: 1,
  sessionsAvailability: SESSIONS.map((s) => ({ id: s.id, capacity: s.capacity, remaining: s.capacity })),
  issuedPass: null, // { code, name, session, guests }
  walletStatus: { google: false, samsung: false },
  walletNote: null, // { key, provider }
};

function t(val) {
  if (val && typeof val === "object" && ("en" in val || "th" in val)) {
    return val[state.lang] ?? val.en ?? "";
  }
  return val ?? "";
}

function ui() {
  return UI[state.lang];
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* --------------------------------------------------------------------------
   Kinetic Hero Engine: Continuous 01 Thread -> 02 RNA -> 03 DNA -> 04 GI -> 05 Expand
   -------------------------------------------------------------------------- */
function clampNum(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(x) {
  const t = clampNum(x, 0, 1);
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function rotate3DPoint(x, y, z, rx, ry, rz) {
  // Rotate around X
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y1 = y * cx - z * sx;
  const z1 = y * sx + z * cx;
  // Rotate around Y
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x2 = x * cy + z1 * sy;
  const z2 = -x * sy + z1 * cy;
  // Rotate around Z
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  return {
    x: x2 * cz - y1 * sz,
    y: x2 * sz + y1 * cz,
    z: z2,
  };
}

class HeroMorphEngine {
  constructor(heroEl, canvasEl, onStageChange) {
    this.heroEl = heroEl;
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext("2d");
    this.onStageChange = onStageChange;
    this.stages = ["thread", "rna", "dna", "gi", "expand"];
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.monoFont = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

    this.stageIndex = this.reducedMotion ? 4 : 0;
    this.visualStage = this.stageIndex;
    this.autoElapsed = 0;
    this.autoPlaying = !this.reducedMotion;
    this.clock = 0;
    this.lastTs = 0;
    this.raf = null;

    this.ringDefs = [
      { rx: 0.48, ry: 0.28, rz: 0.42, spin: 0.28, phase: 0.0 },
      { rx: -0.46, ry: 0.32, rz: -0.44, spin: -0.24, phase: 1.3 },
      { rx: 1.04, ry: -0.22, rz: 0.16, spin: 0.2, phase: 2.5 },
      { rx: 0.18, ry: 1.12, rz: -0.25, spin: -0.18, phase: 3.7 },
      { rx: -0.88, ry: -0.58, rz: 0.65, spin: 0.15, phase: 4.9 },
    ];

    this.particles = this.createParticles(112);
    this.resize();
    this.seedCurrentStage();
    window.addEventListener("resize", () => this.resize());
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => this.resize());
    }

    this.applyStageToDom(this.stages[this.stageIndex]);
    if (this.reducedMotion) {
      this.render(0);
    } else {
      this.raf = requestAnimationFrame((ts) => this.loop(ts));
    }
  }

  createParticles(count) {
    const threadChars = ["—", "~", "·", "-"];
    const pairCount = count / 2;
    return Array.from({ length: count }, (_, i) => {
      const pairIdx = Math.floor(i / 2);
      return {
        idx: i,
        pairIdx,
        strand: i % 2,
        uLinear: i / (count - 1),
        uPair: pairIdx / (pairCount - 1),
        threadChar: threadChars[i % threadChars.length],
        baseChar: ["A", "U", "G", "C"][i % 4],
        dnaChar: ["A", "T", "G", "C"][i % 4],
        ringIdx: i % 5,
        ringAngle: (i / count) * Math.PI * 10,
        jitter: Math.sin(i * 17.3) * 0.5 + 0.5,
        x: 0,
        y: 0,
        alpha: 0,
        size: 12,
      };
    });
  }

  measureGiOffsets() {
    const headline = document.getElementById("heroHeadline");
    const gEl = document.getElementById("hlG");
    const iEl = document.getElementById("hlI");
    const stageEl = this.heroEl.querySelector(".hero-stage");
    if (!headline || !gEl || !iEl || !stageEl) return;

    headline.classList.add("measuring");
    const stageRect = stageEl.getBoundingClientRect();
    const gRect = gEl.getBoundingClientRect();
    const iRect = iEl.getBoundingClientRect();
    headline.classList.remove("measuring");

    if (!gRect.width || !iRect.width) return;

    const giScale = 1.12;
    const gap = Math.max(2, iRect.width * 0.14);
    const gScaledW = gRect.width * giScale;
    const iScaledW = iRect.width * giScale;
    const totalW = gScaledW + gap + iScaledW;

    const stageCx = stageRect.left + stageRect.width * 0.5;
    const stageCy = stageRect.top + stageRect.height * 0.5;

    const targetGx = stageCx - totalW * 0.5 + gScaledW * 0.5;
    const targetIx = stageCx - totalW * 0.5 + gScaledW + gap + iScaledW * 0.5;

    const natGx = gRect.left + gRect.width * 0.5;
    const natGy = gRect.top + gRect.height * 0.5;
    const natIx = iRect.left + iRect.width * 0.5;
    const natIy = iRect.top + iRect.height * 0.5;

    headline.style.setProperty("--g-dx", `${(targetGx - natGx).toFixed(2)}px`);
    headline.style.setProperty("--g-dy", `${(stageCy - natGy).toFixed(2)}px`);
    headline.style.setProperty("--i-dx", `${(targetIx - natIx).toFixed(2)}px`);
    headline.style.setProperty("--i-dy", `${(stageCy - natIy).toFixed(2)}px`);
  }

  resize() {
    const rect = this.heroEl.getBoundingClientRect();
    const stageEl = this.heroEl.querySelector(".hero-stage");
    const stageRect = stageEl ? stageEl.getBoundingClientRect() : rect;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.w = Math.max(320, rect.width);
    this.h = Math.max(480, rect.height);
    this.cx = stageRect.left - rect.left + stageRect.width * 0.5;
    this.cy = stageRect.top - rect.top + stageRect.height * 0.5;

    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.measureGiOffsets();
    if (this.reducedMotion) this.render(0);
  }

  seedCurrentStage() {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const pt = this.sampleStage(this.stageIndex, p, this.clock);
      p.x = pt.x;
      p.y = pt.y;
      p.alpha = this.stageIndex === 0 ? 0 : pt.alpha;
      p.size = pt.size;
    }
  }

  applyStageToDom(stageName) {
    this.heroEl.dataset.stage = stageName;
    if (this.onStageChange) this.onStageChange(stageName);
  }

  setStage(index) {
    this.autoPlaying = false;
    this.stageIndex = Math.max(0, Math.min(4, index));
    this.applyStageToDom(this.stages[this.stageIndex]);
    if (this.reducedMotion) {
      this.visualStage = this.stageIndex;
      this.seedCurrentStage();
      this.render(0);
    }
  }

  replay() {
    this.stageIndex = 0;
    this.visualStage = 0;
    this.autoElapsed = 0;
    this.autoPlaying = !this.reducedMotion;
    this.applyStageToDom(this.stages[0]);
    this.seedCurrentStage();
    if (this.reducedMotion) {
      this.render(0);
    }
  }

  evalAutoTimeline(t) {
    // 0.00 -> 0.70: Thread -> RNA
    // 0.70 -> 1.55: RNA -> DNA
    // 1.55 -> 2.45: DNA -> Prime Radiant GI
    // 2.45 -> 3.15: Brief beat with GI centered inside orb
    // 3.15 -> 3.95: Smooth expansion + G/I split -> Global Health Innovation
    let vs = 4.0;
    if (t < 0.7) {
      vs = t / 0.7;
    } else if (t < 1.55) {
      vs = 1.0 + (t - 0.7) / 0.85;
    } else if (t < 2.45) {
      vs = 2.0 + (t - 1.55) / 0.9;
    } else if (t < 3.15) {
      vs = 3.0;
    } else if (t < 3.95) {
      vs = 3.0 + smoothstep((t - 3.15) / 0.8);
    }

    let domIdx = 4;
    if (t < 0.65) domIdx = 0;
    else if (t < 1.45) domIdx = 1;
    else if (t < 2.35) domIdx = 2;
    else if (t < 3.15) domIdx = 3;

    return { visualStage: clampNum(vs, 0, 4), domIdx };
  }

  loop(ts) {
    if (!this.lastTs) this.lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
    this.lastTs = ts;
    this.clock += dt;

    if (this.autoPlaying) {
      this.autoElapsed += dt;
      const { visualStage, domIdx } = this.evalAutoTimeline(this.autoElapsed);
      this.visualStage = visualStage;
      if (domIdx !== this.stageIndex) {
        this.stageIndex = domIdx;
        this.applyStageToDom(this.stages[domIdx]);
      }
      if (this.autoElapsed >= 3.95) {
        this.autoPlaying = false;
        this.stageIndex = 4;
        this.visualStage = 4;
      }
    } else {
      const stageBlend = 1 - Math.exp(-7.5 * dt);
      this.visualStage += (this.stageIndex - this.visualStage) * stageBlend;
      if (Math.abs(this.stageIndex - this.visualStage) < 0.0008) {
        this.visualStage = this.stageIndex;
      }
    }

    this.render(dt);
    this.raf = requestAnimationFrame((nextTs) => this.loop(nextTs));
  }

  sampleRnaWave(u, t, minDim) {
    const span = Math.min(this.w * 0.62, 580);
    const amp = minDim * 0.092;
    const freq = Math.PI * 2.6;
    const phase = u * freq - t * 1.05;
    const x = this.cx + (u - 0.5) * span;
    const y = this.cy + Math.sin(phase) * amp;
    const dyDx = (amp * freq * Math.cos(phase)) / span;
    const len = Math.hypot(1, dyDx) || 1;
    return { x, y, nx: -dyDx / len, ny: 1 / len };
  }

  ringPoint3D(def, radius, theta, t) {
    const lx = Math.cos(theta) * radius;
    const ly = Math.sin(theta) * radius;
    return rotate3DPoint(lx, ly, 0, def.rx + Math.sin(t * 0.18 + def.phase) * 0.14, def.ry + t * def.spin, def.rz);
  }

  sampleStage(stageIdx, p, t) {
    const minDim = Math.min(this.w, this.h);

    if (stageIdx === 0) {
      const span = Math.min(this.w * 0.68, 660);
      const x = this.cx + (p.uLinear - 0.5) * span;
      const y = this.cy + Math.sin(p.uLinear * Math.PI * 2.2 - t * 1.15) * (minDim * 0.06);
      return {
        x,
        y,
        alpha: p.idx % 2 === 0 ? 0.85 : 0.42,
        size: 13,
        char: p.threadChar,
      };
    }

    if (stageIdx === 1) {
      const base = this.sampleRnaWave(p.uLinear, t, minDim);
      const isBase = p.idx % 2 === 1;
      const offset = isBase ? 20 : 0;
      return {
        x: base.x + base.nx * offset,
        y: base.y + base.ny * offset,
        alpha: isBase ? 0.9 : 0.65,
        size: isBase ? 12 : 13,
        char: isBase ? p.baseChar : "|",
      };
    }

    if (stageIdx === 2) {
      const span = Math.min(this.w * 0.64, 620);
      const amp = Math.min(76, minDim * 0.125);
      const twist = p.uPair * Math.PI * 3.8 - t * 1.25 + p.strand * Math.PI;
      const depth = Math.cos(twist);
      const depth01 = (depth + 1) * 0.5;
      return {
        x: this.cx + (p.uPair - 0.5) * span,
        y: this.cy + Math.sin(twist) * amp,
        alpha: 0.28 + depth01 * 0.68,
        size: 11.5 + depth01 * 3.5,
        char: p.pairIdx % 3 === 0 ? p.dnaChar : depth > 0.15 ? "*" : "·",
      };
    }

    if (stageIdx === 3) {
      const orbR = Math.min(182, minDim * 0.265);
      const ringR = orbR * (0.86 + (p.idx % 3) * 0.08);
      const def = this.ringDefs[p.ringIdx];
      const pt3 = this.ringPoint3D(def, ringR, p.ringAngle + t * (0.35 + (p.ringIdx % 2) * 0.18), t);
      const px = this.cx + pt3.x;
      const py = this.cy + pt3.y;
      const zNorm = clampNum((pt3.z / orbR + 1) * 0.5, 0, 1);
      // Softly clear the center behind the GI monogram
      const distCenter = Math.hypot(pt3.x, pt3.y) / orbR;
      const centerClear = 0.18 + 0.82 * smoothstep((distCenter - 0.36) / 0.26);
      return {
        x: px,
        y: py,
        alpha: (0.24 + 0.44 * zNorm) * centerClear,
        size: 10.5 + zNorm * 2.5,
        char: p.idx % 5 === 0 ? p.dnaChar : zNorm > 0.5 ? "·" : "+",
      };
    }

    // Stage 4 (Expand): continuous outward peripheral orbital drift
    const edgeR = Math.max(this.w, this.h) * (0.5 + (p.idx % 3) * 0.08);
    const def = this.ringDefs[p.ringIdx];
    const pt3 = this.ringPoint3D(def, edgeR, p.ringAngle + t * 0.18, t * 0.45);
    const zNorm = clampNum((pt3.z / edgeR + 1) * 0.5, 0, 1);
    return {
      x: this.cx + pt3.x * 1.12,
      y: this.cy + pt3.y * 0.72,
      alpha: 0.07 + 0.11 * zNorm,
      size: 11,
      char: p.idx % 6 === 0 ? p.dnaChar : p.idx % 3 === 0 ? "·" : "+",
    };
  }

  drawPrimeRadiant3D(t, orbProgress, expandT) {
    if (orbProgress <= 0.005) return;
    const ctx = this.ctx;
    const minDim = Math.min(this.w, this.h);
    const baseR = Math.min(182, minDim * 0.265);
    const targetMaxR = Math.max(this.w, this.h) * 0.68;
    const radius = lerp(baseR * 0.55, baseR, orbProgress) + (targetMaxR - baseR) * expandT;
    const masterAlpha = (0.84 - 0.58 * expandT) * orbProgress;

    ctx.save();

    // Ambient core radial glow behind GI (fades as sphere expands full-screen)
    const coreGlowAlpha = 0.16 * orbProgress * (1 - expandT * 0.85);
    if (coreGlowAlpha > 0.005) {
      const grad = ctx.createRadialGradient(this.cx, this.cy, 0, this.cx, this.cy, radius * 0.92);
      grad.addColorStop(0, `rgba(180, 222, 255, ${coreGlowAlpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(140, 198, 248, ${(coreGlowAlpha * 0.35).toFixed(3)})`);
      grad.addColorStop(1, "rgba(60, 110, 159, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(this.cx, this.cy, radius * 0.92, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3D depth-sorted orbital wireframe rings
    const steps = 64;
    for (let rIdx = 0; rIdx < this.ringDefs.length; rIdx++) {
      const def = this.ringDefs[rIdx];
      const rScaled = radius * (rIdx === 2 ? 0.94 : rIdx === 3 ? 0.78 : 1.0);
      const pts = [];
      for (let s = 0; s <= steps; s++) {
        const theta = (s / steps) * Math.PI * 2;
        const p3 = this.ringPoint3D(def, rScaled, theta, t * (1 - expandT * 0.45));
        pts.push({ x: this.cx + p3.x, y: this.cy + p3.y, z: p3.z });
      }

      // Draw back hemisphere first (dimmer), then front hemisphere (brighter)
      for (let pass = 0; pass < 2; pass++) {
        const wantFront = pass === 1;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(masterAlpha * (wantFront ? 0.56 : 0.18)).toFixed(3)})`;
        ctx.lineWidth = wantFront ? 1.15 : 0.8;
        ctx.beginPath();
        let drawing = false;
        for (let s = 0; s < steps; s++) {
          const a = pts[s];
          const b = pts[s + 1];
          const isFront = (a.z + b.z) * 0.5 >= 0;
          if (isFront === wantFront) {
            if (!drawing) {
              ctx.moveTo(a.x, a.y);
              drawing = true;
            }
            ctx.lineTo(b.x, b.y);
          } else {
            drawing = false;
          }
        }
        ctx.stroke();
      }

      // Orbiting coordinate node
      const nodeTheta = t * (0.65 + rIdx * 0.15) * (1 - expandT * 0.4) + rIdx * 1.2;
      const n3 = this.ringPoint3D(def, rScaled, nodeTheta, t * (1 - expandT * 0.45));
      const nDepth = clampNum((n3.z / rScaled + 1) * 0.5, 0, 1);
      ctx.fillStyle = `rgba(255, 255, 255, ${clampNum(masterAlpha * (0.45 + 0.55 * nDepth), 0, 1).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(this.cx + n3.x, this.cy + n3.y, 1.5 + nDepth * 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle outer dashed meridian
    ctx.strokeStyle = `rgba(255, 255, 255, ${(masterAlpha * 0.2).toFixed(3)})`;
    ctx.lineWidth = 0.8;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.arc(this.cx, this.cy, radius * 1.14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }

  render(dt) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    const minDim = Math.min(this.w, this.h);
    const s0 = Math.floor(clampNum(this.visualStage, 0, 3.999));
    const s1 = Math.min(4, s0 + 1);
    const frac = smoothstep(this.visualStage - s0);
    const tClock = this.clock;

    // Frame-rate-independent particle target blending
    const pEase = dt > 0 ? 1 - Math.exp(-18 * dt) : 1;
    const renderGlyphs = [];

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const aPt = this.sampleStage(s0, p, tClock);
      const bPt = this.sampleStage(s1, p, tClock);
      const tx = lerp(aPt.x, bPt.x, frac);
      const ty = lerp(aPt.y, bPt.y, frac);
      const tAlpha = lerp(aPt.alpha, bPt.alpha, frac);
      const tSize = lerp(aPt.size, bPt.size, frac);

      p.x += (tx - p.x) * pEase;
      p.y += (ty - p.y) * pEase;
      p.alpha += (tAlpha - p.alpha) * pEase;
      p.size += (tSize - p.size) * pEase;

      renderGlyphs.push(frac > 0.5 ? bPt.char : aPt.char);
    }

    // 1. Prime Radiant 3D Wireframe (smoothly cross-fades across DNA->GI and expands across GI->Expand)
    const orbProgress = smoothstep(this.visualStage - 2.0);
    const expandT = smoothstep(this.visualStage - 3.0);
    this.drawPrimeRadiant3D(tClock, orbProgress, expandT);

    // 2. Smooth Silk Filament Backbone Ribbon (Stages 0..1 fading smoothly into DNA)
    const ribbonW = clampNum(1 - smoothstep(this.visualStage - 1.25), 0, 1);
    if (ribbonW > 0.01) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 255, 255, ${(0.22 * ribbonW).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      for (let i = 0; i < this.particles.length; i += 2) {
        const pt = this.particles[i];
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Delicate nucleotide stems connecting RNA bases to the curve root
      const rnaStemW = clampNum(1 - Math.abs(clampNum(this.visualStage, 0, 2) - 1), 0, 1);
      if (rnaStemW > 0.02) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.28 * rnaStemW).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        for (let i = 1; i < this.particles.length; i += 2) {
          const p = this.particles[i];
          const root = this.sampleRnaWave(p.uLinear, tClock, minDim);
          ctx.moveTo(root.x, root.y);
          ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Double-Helix Strands & Symmetrical Vertical Rungs (Stage 2)
    const dnaW = clampNum(1 - Math.abs(this.visualStage - 2.0), 0, 1);
    if (dnaW > 0.01) {
      ctx.save();
      // Backbones from actual particle coordinates
      for (let strand = 0; strand < 2; strand++) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.22 * dnaW).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (let i = strand; i < this.particles.length; i += 2) {
          const pt = this.particles[i];
          if (i === strand) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Vertical base-pair rungs linking actual strand pairs
      ctx.lineWidth = 0.9;
      for (let i = 0; i < this.particles.length; i += 4) {
        const a = this.particles[i];
        const b = this.particles[i + 1];
        if (!b) continue;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.26 * dnaW).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Crisp Monospace ASCII Particles (zero getComputedStyle per frame)
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (p.alpha <= 0.01) continue;
      ctx.font = `600 ${Math.round(p.size)}px ${this.monoFont}`;
      ctx.fillStyle = `rgba(255, 255, 255, ${clampNum(p.alpha, 0, 1).toFixed(3)})`;
      ctx.fillText(renderGlyphs[i], p.x, p.y);
    }
  }
}

/* --------------------------------------------------------------------------
   SVG Vector Barcode & Downloadable Exhibition Pass Canvas
   -------------------------------------------------------------------------- */
function renderBarcodeSvg(code) {
  const safeCode = (code || "K7M9XP").toUpperCase();
  const bars = [];
  let x = 2;
  for (let i = 0; i < 34; i++) {
    const ch = safeCode.charCodeAt(i % safeCode.length);
    const w = ((ch + i * 7) % 3) + 1.4;
    const h = i % 9 === 0 ? 34 : 28;
    if (i % 2 === 0 || (ch + i) % 5 !== 0) {
      bars.push(`<rect x="${x.toFixed(1)}" y="1" width="${w.toFixed(1)}" height="${h}" rx="0.6" fill="#0a0a0a" />`);
    }
    x += w + (((ch * (i + 1)) % 2) + 1.8);
  }
  return `<svg class="pass-barcode" viewBox="0 0 ${Math.ceil(x + 2)} 36" preserveAspectRatio="none" aria-hidden="true">${bars.join("")}</svg>`;
}

function downloadPassPng() {
  const code = state.issuedPass?.code || "K7M9XP";
  const visitor = state.issuedPass?.name || document.getElementById("inputName").value.trim() || ui().passSampleVisitor;
  const sessionId = state.issuedPass?.session || state.selectedSession;
  const sessionObj = SESSIONS.find((s) => s.id === sessionId) || SESSIONS[0];
  const guests = state.issuedPass?.guests || state.guests;

  const canvas = document.createElement("canvas");
  canvas.width = 920;
  canvas.height = 1120;
  const ctx = canvas.getContext("2d");

  // White base card
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Cerulean header
  const grad = ctx.createLinearGradient(0, 0, 920, 320);
  grad.addColorStop(0, "#2a5178");
  grad.addColorStop(1, "#3c6e9f");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 920, 300);

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText(ui().passKicker, 56, 68);

  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.font = '500 24px "Inter", sans-serif';
  ctx.fillText(t(EVENT.dateText), 56, 152);

  ctx.fillStyle = "#ffffff";
  ctx.font = '700 44px "Inter", sans-serif';
  ctx.fillText("Global Health Innovation", 56, 212);

  // Metadata rows
  const drawField = (label, value, x, y) => {
    ctx.fillStyle = "#71717a";
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(label, x, y);
    ctx.fillStyle = "#0a0a0a";
    ctx.font = '600 28px "Inter", sans-serif';
    ctx.fillText(String(value).slice(0, 26), x, y + 38);
  };

  drawField(ui().passVisitor, visitor, 56, 385);
  drawField(ui().passSession, t(sessionObj.shortLabel), 480, 385);
  drawField(ui().passGuests, `${guests}`, 56, 505);
  drawField(ui().passDesk, ui().passDeskVal, 480, 505);

  // Code box
  ctx.fillStyle = "#fafafa";
  ctx.strokeStyle = "#e4e4e7";
  ctx.lineWidth = 2;
  ctx.fillRect(56, 610, 808, 280);
  ctx.strokeRect(56, 610, 808, 280);

  ctx.fillStyle = "#0a0a0a";
  ctx.font = '700 76px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText(code, 460, 720);

  // Vector barcode inside PNG
  let bx = 180;
  for (let i = 0; i < 42; i++) {
    const ch = code.charCodeAt(i % code.length);
    const w = ((ch + i * 7) % 4) * 2.5 + 3;
    if (i % 2 === 0 || (ch + i) % 5 !== 0) {
      ctx.fillRect(bx, 765, w, 82);
    }
    bx += w + (((ch * (i + 1)) % 2) * 3 + 4.5);
    if (bx > 730) break;
  }

  // Footer
  ctx.textAlign = "left";
  ctx.fillStyle = "#52525b";
  ctx.font = '500 22px "Inter", sans-serif';
  ctx.fillText(t(EVENT.shortVenue), 56, 1015);
  ctx.fillText(`${t(EVENT.timeText)} · ${t(EVENT.address)}`, 56, 1052);

  const link = document.createElement("a");
  link.download = `gi-openhouse-pass-${code}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/* --------------------------------------------------------------------------
   Render & DOM Sync Functions
   -------------------------------------------------------------------------- */
function renderAllCopy() {
  const strings = ui();
  document.documentElement.lang = state.lang;

  // Bind data-ui elements cleanly
  document.querySelectorAll("[data-ui]").forEach((el) => {
    const key = el.getAttribute("data-ui");
    if (strings[key] !== undefined) el.textContent = strings[key];
  });

  // Hero dynamic text & minimal dot indicator
  document.getElementById("heroTagline").textContent = t(EVENT.tagline);
  document.getElementById("heroTimeVal").textContent = t(EVENT.timeText);
  updateCountdown();

  const dotsEl = document.getElementById("heroDots");
  const currentStageName = document.getElementById("hero").dataset.stage || "thread";
  dotsEl.innerHTML = strings.stages
    .map(
      (st, idx) =>
        `<button type="button" class="hero-dot ${st.id === currentStageName ? "active" : ""}" data-stage-idx="${idx}" aria-label="${escapeHtml(st.label)}"></button>`
    )
    .join("");

  // About section
  document.getElementById("aboutTitle").textContent = t(ABOUT.title);
  document.getElementById("aboutBody").textContent = t(ABOUT.body);
  document.getElementById("aboutStats").innerHTML = ABOUT.stats
    .map(
      (st) => `
      <div class="stat-card">
        <span class="stat-value">${escapeHtml(st.value)}</span>
        <span class="stat-label">${escapeHtml(t(st.label))}</span>
      </div>`
    )
    .join("");

  document.getElementById("aboutHighlights").innerHTML = ABOUT.highlights
    .map(
      (item, idx) => `
      <article class="highlight-item">
        <span class="num-badge" aria-hidden="true">${escapeHtml(item.num || String(idx + 1))}</span>
        <div>
          <h3 class="highlight-title">${escapeHtml(t(item.title))}</h3>
          <p class="highlight-text">${escapeHtml(t(item.text))}</p>
        </div>
      </article>`
    )
    .join("");

  // Schedule section
  document.getElementById("scheduleList").innerHTML = SCHEDULE.map(
    (slot) => `
    <div class="schedule-row">
      <div class="schedule-time">${escapeHtml(slot.time)}</div>
      <h3 class="schedule-title">${escapeHtml(t(slot.title))}</h3>
      <div class="schedule-place">${escapeHtml(t(slot.place))}</div>
    </div>`
  ).join("");

  // Floor Plan filters + stage + inspector
  renderMap();

  // Registration Roles, Sessions, Sources
  renderFormControls();

  // Pass preview / confirmed ticket
  renderPass();

  // FAQ
  renderFaq();

  // Footer links + language buttons
  document.getElementById("footerVenueText").textContent = t(EVENT.venue);
  document.getElementById("footerAddressText").textContent = t(EVENT.address);
  document.getElementById("footerMapsLink").href = EVENT.mapsUrl;
  document.getElementById("footerCampusMapLink").href = EVENT.campusMapUrl;
  document.getElementById("footerIgLink").href = EVENT.instagram || "#";
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
}

function renderMap() {
  const strings = ui();
  const filterBar = document.getElementById("mapFilterBar");
  const filterPills = [
    `<button type="button" class="filter-pill ${state.activeCat === "all" ? "active" : ""}" data-cat="all">${escapeHtml(strings.allZones)}</button>`,
    ...CATEGORIES.map(
      (cat) => `
      <button type="button" class="filter-pill ${state.activeCat === cat.id ? "active" : ""}" data-cat="${cat.id}">
        <span class="cat-dot" style="background:${cat.color};" aria-hidden="true"></span>
        ${escapeHtml(t(cat.label))}
      </button>`
    ),
  ];
  filterBar.innerHTML = filterPills.join("");

  const stageEl = document.getElementById("floorplanStage");
  const catMap = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  const roomsHtml = MAP.rooms
    .map(
      (rm) => `
      <div class="map-room ${rm.kind === "field" ? "map-field" : ""}" style="left:${rm.x}%; top:${((rm.y / 60) * 100).toFixed(3)}%; width:${rm.w}%; height:${((rm.h / 60) * 100).toFixed(3)}%;">
        <span class="map-room-label">${escapeHtml(t(rm.label))}</span>
      </div>`
    )
    .join("");

  const entranceHtml = `
    <div class="map-entrance" style="left:${MAP.entrance.x}%; top:${((MAP.entrance.y / 60) * 100).toFixed(3)}%;">
      ${escapeHtml(t(MAP.entrance.label))}
    </div>`;

  const boothsHtml = MAP.booths
    .map((b) => {
      const cat = catMap[b.cat];
      const dotColor = b.color || (cat ? cat.color : "#71717a");
      const matches = state.activeCat === "all" || state.activeCat === b.cat;
      const isSelected = state.selectedBoothId === b.id;
      return `
        <button
          type="button"
          class="booth-btn ${isSelected ? "selected" : ""} ${matches ? "" : "dimmed"}"
          data-booth="${b.id}"
          style="left:${b.x}%; top:${((b.y / 60) * 100).toFixed(3)}%; width:${b.w}%; height:${((b.h / 60) * 100).toFixed(3)}%;"
          aria-pressed="${isSelected ? "true" : "false"}"
        >
          <span class="booth-head">
            <span class="booth-id">${escapeHtml(b.id)}</span>
            <span class="cat-dot" style="background:${dotColor};" aria-hidden="true"></span>
          </span>
          <span class="booth-short">${escapeHtml(t(b.shortName || b.name))}</span>
        </button>`;
    })
    .join("");

  stageEl.innerHTML = roomsHtml + entranceHtml + boothsHtml;

  // Building Inspector
  const activeBooth = MAP.booths.find((b) => b.id === state.selectedBoothId) || MAP.booths[0];
  const activeCat = catMap[activeBooth.cat];
  const tags = t(activeBooth.tags) || [];
  const floors = t(activeBooth.floors) || [];
  document.getElementById("inspectorId").textContent = activeBooth.id;
  document.getElementById("inspectorCatDot").style.background =
    activeBooth.color || (activeCat ? activeCat.color : "#71717a");
  document.getElementById("inspectorCatName").textContent = activeCat ? t(activeCat.label) : "";
  document.getElementById("inspectorTitle").textContent = t(activeBooth.name);
  document.getElementById("inspectorDesc").textContent = t(activeBooth.desc);
  document.getElementById("inspectorFloors").innerHTML = floors
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join("");
  document.getElementById("inspectorTags").innerHTML = tags
    .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
    .join("");
  document.getElementById("mapRefLink").href = EVENT.campusMapUrl;
}

function renderFormControls() {
  const strings = ui();

  document.getElementById("inputName").placeholder = strings.namePlaceholder;
  document.getElementById("inputEmail").placeholder = strings.emailPlaceholder;
  document.getElementById("inputPhone").placeholder = strings.phonePlaceholder;
  document.getElementById("inputGrade").placeholder = strings.gradePlaceholder;
  document.getElementById("inputSchool").placeholder = strings.schoolPlaceholder;

  document.getElementById("rolePills").innerHTML = strings.roles
    .map(
      (r) =>
        `<button type="button" class="role-pill ${state.selectedRole === r.id ? "active" : ""}" data-role="${r.id}">${escapeHtml(r.label)}</button>`
    )
    .join("");

  renderSessionsGrid();

  const sourceSelect = document.getElementById("inputSource");
  const prevSource = sourceSelect.value || "instagram";
  sourceSelect.innerHTML = strings.sources
    .map((src) => `<option value="${src.id}">${escapeHtml(src.label)}</option>`)
    .join("");
  sourceSelect.value = prevSource;
}

function renderSessionsGrid() {
  const strings = ui();
  const availMap = Object.fromEntries(state.sessionsAvailability.map((s) => [s.id, s]));
  document.getElementById("sessionsGrid").innerHTML = SESSIONS.map((s) => {
    const info = availMap[s.id] || { capacity: s.capacity, remaining: s.capacity };
    const rem = Math.max(0, Number(info.remaining ?? s.capacity));
    const cap = Math.max(1, Number(info.capacity ?? s.capacity));
    const pct = Math.min(100, Math.round(((cap - rem) / cap) * 100));
    const isFull = rem <= 0;
    const isSelected = state.selectedSession === s.id;
    const remLabel = isFull
      ? strings.sessionFull
      : strings.seatsRemainingFmt.replace("{rem}", rem).replace("{cap}", cap);

    return `
      <button type="button" class="session-card ${isSelected ? "active" : ""} ${isFull ? "full" : ""}" data-session="${s.id}" ${isFull ? "disabled" : ""}>
        <span class="session-name">${escapeHtml(t(s.label))}</span>
        <span class="session-rem">${escapeHtml(remLabel)}</span>
        <div class="capacity-bar" aria-hidden="true">
          <div class="capacity-fill" style="width:${Math.max(4, pct)}%;"></div>
        </div>
      </button>`;
  }).join("");

  // Hero live remaining counter
  const totalRem = state.sessionsAvailability.reduce((sum, s) => sum + Math.max(0, s.remaining ?? s.capacity), 0);
  const heroSeatsEl = document.getElementById("heroSeatsVal");
  if (heroSeatsEl) heroSeatsEl.textContent = String(totalRem);
}

function renderPass() {
  const strings = ui();
  const card = document.getElementById("passCard");
  const isConfirmed = Boolean(state.issuedPass);
  card.classList.toggle("confirmed", isConfirmed);

  const nameInput = document.getElementById("inputName").value.trim();
  const visitor = state.issuedPass?.name || nameInput || strings.passSampleVisitor;
  const sessionId = state.issuedPass?.session || state.selectedSession;
  const sessionObj = SESSIONS.find((s) => s.id === sessionId) || SESSIONS[0];
  const guests = state.issuedPass?.guests || state.guests;
  const code = state.issuedPass?.code || "K7M9XP";

  document.getElementById("passBadge").textContent = isConfirmed ? strings.passConfirmedBadge : strings.passPreviewBadge;
  document.getElementById("passDate").textContent = t(EVENT.shortDate);
  document.getElementById("passVisitorVal").textContent = visitor;
  document.getElementById("passSessionVal").textContent = t(sessionObj.shortLabel);
  document.getElementById("passGuestsVal").textContent = String(guests);
  document.getElementById("passCodeText").textContent = code;
  document.getElementById("passBarcodeWrap").innerHTML = renderBarcodeSvg(code);
  renderWalletNote();
}

function renderFaq() {
  const list = document.getElementById("faqList");
  list.innerHTML = FAQ.map(
    (item, idx) => `
    <div class="faq-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
        <span class="faq-question">${escapeHtml(t(item.q))}</span>
        <span class="faq-plus" aria-hidden="true">+</span>
      </button>
      <div class="faq-panel">${escapeHtml(t(item.a))}</div>
    </div>`
  ).join("");
}

/* --------------------------------------------------------------------------
   Countdown, API Calls & Event Listeners
   -------------------------------------------------------------------------- */
function updateCountdown() {
  const el = document.getElementById("heroDateOrCountdown");
  if (!el) return;
  if (!EVENT.startsAt || Number.isNaN(Date.parse(EVENT.startsAt))) {
    el.textContent = t(EVENT.shortDate);
    return;
  }
  const target = new Date(EVENT.startsAt).getTime();
  const diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const pad = (n) => String(n).padStart(2, "0");
  el.textContent = `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
}

function renderWalletNote() {
  const el = document.getElementById("passWalletNote");
  if (!el) return;
  if (!state.walletNote) {
    el.textContent = "";
    return;
  }
  const strings = ui();
  const providerName = state.walletNote.provider === "samsung" ? "Samsung Wallet" : "Google Wallet";
  const template = strings[state.walletNote.key] || "";
  el.textContent = template.replace("{provider}", providerName);
}

async function fetchWalletStatus() {
  try {
    const res = await fetch("/api/wallet/status");
    if (!res.ok) return;
    const data = await res.json();
    state.walletStatus = { google: Boolean(data.google), samsung: Boolean(data.samsung) };
  } catch {
    // Keep default false status cleanly
  }
}

async function handleAddToWallet(provider) {
  if (!state.issuedPass?.code) {
    state.walletNote = { key: "walletPreviewHint", provider };
    renderWalletNote();
    return;
  }

  const gBtn = document.getElementById("addGoogleWalletBtn");
  const sBtn = document.getElementById("addSamsungWalletBtn");
  gBtn.disabled = true;
  sBtn.disabled = true;
  state.walletNote = { key: "walletLoading", provider };
  renderWalletNote();

  try {
    const res = await fetch("/api/wallet/link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider, code: state.issuedPass.code }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.url) {
      state.walletNote = null;
      renderWalletNote();
      window.open(data.url, "_blank", "noopener,noreferrer");
      return;
    }
    if (res.status === 503 && data.error === "not_configured") {
      state.walletNote = { key: "walletNotConfigured", provider };
    } else {
      state.walletNote = { key: "walletError", provider };
    }
    renderWalletNote();
  } catch {
    state.walletNote = { key: "walletError", provider };
    renderWalletNote();
  } finally {
    gBtn.disabled = false;
    sBtn.disabled = false;
  }
}

async function fetchSessions() {
  try {
    const res = await fetch("/api/sessions");
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data.sessions)) {
      state.sessionsAvailability = data.sessions;
      const firstAvail = state.sessionsAvailability.find((s) => s.remaining > 0);
      const curr = state.sessionsAvailability.find((s) => s.id === state.selectedSession);
      if (curr && curr.remaining <= 0 && firstAvail) {
        state.selectedSession = firstAvail.id;
      }
      renderSessionsGrid();
      renderPass();
    }
  } catch {
    // Graceful offline fallback keeps default capacity 150
  }
}

function showFeedback(type, message) {
  const el = document.getElementById("formFeedback");
  el.className = `form-feedback visible ${type}`;
  el.textContent = message;
}

function clearFeedback() {
  const el = document.getElementById("formFeedback");
  el.className = "form-feedback";
  el.textContent = "";
}

async function handleFormSubmit(e) {
  e.preventDefault();
  clearFeedback();
  const strings = ui();

  const consent = document.getElementById("inputConsent").checked;
  if (!consent) {
    showFeedback("error", strings.errors.consent);
    return;
  }

  const payload = {
    name: document.getElementById("inputName").value.trim(),
    email: document.getElementById("inputEmail").value.trim(),
    phone: document.getElementById("inputPhone").value.trim(),
    role: state.selectedRole,
    grade: document.getElementById("inputGrade").value.trim(),
    school: document.getElementById("inputSchool").value.trim(),
    session: state.selectedSession,
    guests: state.guests,
    source: document.getElementById("inputSource").value,
    lang: state.lang,
    consent: true,
    website: document.getElementById("inputWebsite").value,
  };

  if (!payload.name || !payload.email || !payload.phone) {
    showFeedback("error", strings.errors.invalid);
    return;
  }

  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  submitBtn.textContent = strings.submittingBtn;

  try {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const errKey = data.error && strings.errors[data.error] ? data.error : "server";
      showFeedback("error", strings.errors[errKey]);
      return;
    }

    state.issuedPass = {
      code: data.code,
      name: payload.name,
      session: payload.session,
      guests: payload.guests,
    };
    state.walletNote = null;
    renderPass();
    showFeedback("success", strings.successMsg.replace("{code}", data.code));
    await fetchSessions();
    document.getElementById("passCard").scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch {
    showFeedback("error", strings.errors.server);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = ui().submitBtn;
  }
}

/* --------------------------------------------------------------------------
   Initialization
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const heroEl = document.getElementById("hero");
  const navEl = document.getElementById("siteNav");

  const heroEngine = new HeroMorphEngine(
    heroEl,
    document.getElementById("heroCanvas"),
    (stageName) => {
      document.querySelectorAll(".hero-dot").forEach((btn, idx) => {
        btn.classList.toggle("active", ui().stages[idx].id === stageName);
      });
    }
  );

  // Sticky navbar contrast switch at exact pixel hero meets the navbar bottom
  const updateNavScrolled = () => {
    const heroBottom = heroEl.getBoundingClientRect().bottom;
    navEl.classList.toggle("scrolled", heroBottom <= navEl.offsetHeight + 8);
  };
  updateNavScrolled();
  window.addEventListener("scroll", updateNavScrolled, { passive: true });
  window.addEventListener("resize", updateNavScrolled, { passive: true });

  // Mobile drawer
  const burgerBtn = document.getElementById("navBurger");
  const drawer = document.getElementById("mobileDrawer");
  burgerBtn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
  });
  drawer.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      drawer.classList.remove("open");
      burgerBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Hero stage dots (dot 1 replays sequence; dots 2–5 jump smoothly)
  document.getElementById("heroDots").addEventListener("click", (e) => {
    const btn = e.target.closest(".hero-dot");
    if (!btn) return;
    const idx = Number(btn.dataset.stageIdx);
    if (idx === 0) {
      heroEngine.replay();
    } else {
      heroEngine.setStage(idx);
    }
  });

  // Map filter + booth select
  document.getElementById("mapFilterBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    state.activeCat = btn.dataset.cat;
    if (state.activeCat !== "all") {
      const current = MAP.booths.find((b) => b.id === state.selectedBoothId);
      if (!current || current.cat !== state.activeCat) {
        const firstMatch = MAP.booths.find((b) => b.cat === state.activeCat);
        if (firstMatch) state.selectedBoothId = firstMatch.id;
      }
    }
    renderMap();
  });

  document.getElementById("floorplanStage").addEventListener("click", (e) => {
    const btn = e.target.closest(".booth-btn");
    if (!btn) return;
    state.selectedBoothId = btn.dataset.booth;
    renderMap();
  });

  // Form role pills, session cards, live visitor preview, stepper
  document.getElementById("rolePills").addEventListener("click", (e) => {
    const btn = e.target.closest(".role-pill");
    if (!btn) return;
    state.selectedRole = btn.dataset.role;
    renderFormControls();
  });

  document.getElementById("sessionsGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".session-card");
    if (!card || card.disabled) return;
    state.selectedSession = card.dataset.session;
    renderSessionsGrid();
    renderPass();
  });

  document.getElementById("inputName").addEventListener("input", () => {
    if (!state.issuedPass) renderPass();
  });

  const updateGuests = (delta) => {
    state.guests = Math.max(1, Math.min(5, state.guests + delta));
    document.getElementById("guestsCount").textContent = String(state.guests);
    document.getElementById("guestsMinus").disabled = state.guests <= 1;
    document.getElementById("guestsPlus").disabled = state.guests >= 5;
    if (!state.issuedPass) renderPass();
  };
  document.getElementById("guestsMinus").addEventListener("click", () => updateGuests(-1));
  document.getElementById("guestsPlus").addEventListener("click", () => updateGuests(1));

  document.getElementById("registerForm").addEventListener("submit", handleFormSubmit);

  // Pass Stub actions
  document.getElementById("copyPassBtn").addEventListener("click", async () => {
    const code = state.issuedPass?.code || "K7M9XP";
    const btn = document.getElementById("copyPassBtn");
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = ui().passCopied;
      setTimeout(() => {
        btn.textContent = ui().passCopy;
      }, 1800);
    } catch {
      btn.textContent = code;
    }
  });
  document.getElementById("downloadPassBtn").addEventListener("click", downloadPassPng);
  document.getElementById("addGoogleWalletBtn").addEventListener("click", () => handleAddToWallet("google"));
  document.getElementById("addSamsungWalletBtn").addEventListener("click", () => handleAddToWallet("samsung"));

  // FAQ accordion
  document.getElementById("faqList").addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;
    const item = trigger.closest(".faq-item");
    const willOpen = !item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((el) => {
      el.classList.remove("open");
      el.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      item.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });

  // Footer ONLY Language Toggle
  document.getElementById("langSwitcher").addEventListener("click", (e) => {
    const btn = e.target.closest(".lang-btn");
    if (!btn) return;
    const nextLang = btn.dataset.lang;
    if (nextLang === "en" || nextLang === "th") {
      state.lang = nextLang;
      renderAllCopy();
      heroEngine.resize();
    }
  });

  // Initial render + re-measure FLIP anchors after copy populates
  renderAllCopy();
  heroEngine.resize();
  updateCountdown();
  if (EVENT.startsAt && !Number.isNaN(Date.parse(EVENT.startsAt))) {
    setInterval(updateCountdown, 1000);
  }
  fetchSessions();
  fetchWalletStatus();
});
