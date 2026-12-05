// Live ASCII hero background.
// Draws a grayscale "density map" (made from a micrograph, see tools/make-ascii.py --density) as
// characters on a canvas, and animates it:
//   - blooms outward from the centre when the page loads
//   - ambient waves shimmer through the cells and a slow pulse "breathes" from the middle
//   - a lens follows the cursor (or finger) and a ghost lens drifts around when nobody is touching
//   - clicking / tapping sends a ripple across the field
// Paused while the hero is off-screen or the tab is hidden. With reduced motion it draws one still frame.

const RAMP = " .,:;-=+*#%@";
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

async function loadDensity(src) {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  await img.decode();
  const size = img.naturalWidth;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const cx = c.getContext("2d", { willReadFrequently: true });
  cx.drawImage(img, 0, 0);
  const rgba = cx.getImageData(0, 0, size, size).data;
  const data = new Float32Array(size * size);
  for (let i = 0; i < data.length; i++) data[i] = rgba[i * 4] / 255; // grayscale: R channel
  return { data, size };
}

// Bilinear sample of the density map at u,v in 0..1 (outside = 0).
function sample(map, u, v) {
  if (u < 0 || v < 0 || u > 1 || v > 1) return 0;
  const { data, size } = map;
  const x = u * (size - 1);
  const y = v * (size - 1);
  const x0 = x | 0;
  const y0 = y | 0;
  const x1 = Math.min(x0 + 1, size - 1);
  const y1 = Math.min(y0 + 1, size - 1);
  const fx = x - x0;
  const fy = y - y0;
  const a = data[y0 * size + x0] * (1 - fx) + data[y0 * size + x1] * fx;
  const b = data[y1 * size + x0] * (1 - fx) + data[y1 * size + x1] * fx;
  return a * (1 - fy) + b * fy;
}

export async function startHeroAscii(host, { src, reduced = false } = {}) {
  if (!host || !src) throw new Error("hero-ascii: missing host or src");
  const hero = host.parentElement; // the hero section (gets the pointer events)
  const quote = hero.querySelector("h1");
  const map = await loadDensity(src);
  try { await document.fonts.load('500 16px "JetBrains Mono"'); } catch { /* falls back to system mono */ }

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("hero-ascii: no 2d context");

  // ---- layout (rebuilt on resize) ----
  let W = 0, H = 0, dpr = 1, cw = 8, ch = 14, cols = 0, rows = 0, gw = 0, gh = 0;
  let base, cellX, cellY, dist, clearK, maxR, atlas;

  function layout() {
    const r = host.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    W = r.width;
    H = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = clamp(Math.round(W / 140), 6, 10);
    ch = Math.round(cw * 1.8);
    cols = Math.ceil(W / cw);
    rows = Math.ceil(H / ch);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    // glyph atlas (one cell per ramp character)
    gw = Math.ceil(cw * dpr);
    gh = Math.ceil(ch * dpr);
    atlas = document.createElement("canvas");
    atlas.width = gw * RAMP.length;
    atlas.height = gh;
    const a = atlas.getContext("2d");
    a.font = `500 ${Math.round(ch * dpr * 0.82)}px "JetBrains Mono", ui-monospace, Menlo, monospace`;
    a.textAlign = "center";
    a.textBaseline = "middle";
    a.fillStyle = "#0a0a0a";
    for (let i = 1; i < RAMP.length; i++) a.fillText(RAMP[i], i * gw + gw / 2, gh / 2 + dpr);

    // per-cell constants: base density (cover-fit of the square map), position, distance from centre,
    // and a soft "clear zone" so the animation never fights the quote's legibility
    const n = cols * rows;
    base = new Float32Array(n);
    cellX = new Float32Array(n);
    cellY = new Float32Array(n);
    dist = new Float32Array(n);
    clearK = new Float32Array(n);
    const s = Math.max(W, H);
    const ox = (W - s) / 2;
    const oy = (H - s) / 2;
    maxR = Math.hypot(W / 2, H / 2);
    const hr = hero.getBoundingClientRect();
    const qr = quote ? quote.getBoundingClientRect() : null;
    const qx = qr ? qr.left - hr.left + qr.width / 2 : W / 2;
    const qy = qr ? qr.top - hr.top + qr.height / 2 : H / 2;
    const qrx = qr ? qr.width / 2 + 50 : 300;
    const qry = qr ? qr.height / 2 + 36 : 90;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        const px = (x + 0.5) * cw;
        const py = (y + 0.5) * ch;
        cellX[i] = px;
        cellY[i] = py;
        base[i] = sample(map, (px - ox) / s, (py - oy) / s);
        dist[i] = Math.hypot(px - W / 2, py - H / 2);
        const e = Math.hypot((px - qx) / qrx, (py - qy) / qry);
        clearK[i] = 0.4 + 0.6 * smooth(0.7, 1.35, e);
      }
    }
    return true;
  }

  // ---- interaction state ----
  let t = 0; // animation clock (seconds, only advances while running)
  let px = -9999, py = -9999, pointerIn = false, lensAmp = 0;
  const ripples = []; // {x, y, t0}

  const local = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  if (!reduced) {
    hero.addEventListener("pointermove", (e) => { [px, py] = local(e); pointerIn = true; });
    hero.addEventListener("pointerleave", () => { pointerIn = false; });
    hero.addEventListener("pointercancel", () => { pointerIn = false; });
    hero.addEventListener("pointerdown", (e) => {
      const [x, y] = local(e);
      px = x; py = y; pointerIn = e.pointerType !== "touch" || pointerIn;
      ripples.push({ x, y, t0: t });
      if (ripples.length > 4) ripples.shift();
    });
  }

  // ---- one frame ----
  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const reveal = reduced ? 1 : clamp(t / 2.4, 0, 1.2);
    const lensR = clamp(W * 0.15, 110, 190);

    // lens targets: the real pointer, plus a ghost that wanders when nobody is interacting
    lensAmp += ((pointerIn ? 1 : 0) - lensAmp) * 0.12;
    const ghostAmp = reduced ? 0 : (1 - lensAmp) * 0.5;
    const gx = W / 2 + Math.cos(t * 0.33) * W * 0.3;
    const gy = H / 2 + Math.sin(t * 0.47) * H * 0.26;

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        const cx = cellX[i];
        const cy = cellY[i];
        const r = dist[i];

        // load-in bloom from the centre
        const rv = reveal * 1.3 - r / maxR;
        if (rv <= 0) continue;

        let d = base[i];
        if (!reduced) {
          // ambient shimmer: two crossing waves, stronger where there is ink
          const wave = 0.5 * Math.sin(x * 0.12 + y * 0.2 - t * 0.9) + 0.5 * Math.sin(x * 0.06 - y * 0.27 + t * 0.6);
          d += wave * 0.11 * (0.35 + d);
          // slow pulse breathing out from the middle
          d += Math.sin(r * 0.02 - t * 1.5) * 0.06 * (1 - r / maxR);
          // lenses
          if (lensAmp > 0.01) {
            const l = Math.hypot(cx - px, cy - py);
            if (l < lensR) { const f = 1 - l / lensR; d += f * f * 0.6 * lensAmp * (0.75 + 0.25 * Math.sin(l * 0.09 - t * 6)); }
          }
          if (ghostAmp > 0.01) {
            const l = Math.hypot(cx - gx, cy - gy);
            if (l < lensR) { const f = 1 - l / lensR; d += f * f * 0.45 * ghostAmp; }
          }
          // click / tap ripples
          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const age = t - rp.t0;
            if (age > 1.9) continue;
            const ring = Math.hypot(cx - rp.x, cy - rp.y) - age * 560;
            d += Math.exp(-(ring * ring) / 2800) * 0.85 * (1 - age / 1.9);
          }
        }
        d *= clearK[i] * Math.min(1, rv * 3.5);
        const idx = (clamp(d, 0, 1) * (RAMP.length - 1) + 0.5) | 0;
        if (idx > 0) ctx.drawImage(atlas, idx * gw, 0, gw, gh, Math.round(x * cw * dpr), Math.round(y * ch * dpr), gw, gh);
      }
    }
  }

  // ---- run loop (only while visible) ----
  let raf = 0, last = 0, running = false;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = (now - last) / 1000;
    if (dt < 0.032) return; // ~30 fps is plenty for characters
    last = now;
    t += Math.min(dt, 0.1);
    for (let k = ripples.length - 1; k >= 0; k--) if (t - ripples[k].t0 > 1.9) ripples.splice(k, 1);
    frame();
  }
  const run = () => { if (!running && !reduced) { running = true; last = performance.now(); raf = requestAnimationFrame(tick); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  if (!layout()) throw new Error("hero-ascii: hero has no size");
  if (reduced) { frame(); }
  else {
    new IntersectionObserver(([e]) => (e.isIntersecting ? run() : stop())).observe(hero);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : run()));
  }
  let resizeTimer = 0;
  new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (layout() && reduced) frame(); }, 120);
  }).observe(host);
}
