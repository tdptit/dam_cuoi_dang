/* ==========================================================================
   SPONSALIA ROSERAIE — Exact Envelope Opening (seal=avorio-rosa) & Page Logic
   ========================================================================== */

(function () {
  "use strict";

  const CONFIG = {
    couple: {
      nameA: "Emily",
      nameB: "James",
      monogram: "EJ",
      weddingDate: "2027-06-19T16:00:00",
    },
    cartiglioInk: "#a06b74",
  };

  /* ------------------------------------------------------------------------
     1. EXACT FRAME-TRACKED DATA FOR seal="avorio-rosa"
     ------------------------------------------------------------------------ */
  const AVORIO_ROSA_TRACK = [
    ...Array(72).fill([0.88, 0.4995]),
    [0.8802, 0.4995], [0.8807, 0.4995], [0.8815, 0.4995], [0.8827, 0.4995],
    [0.8842, 0.4995], [0.886, 0.4995],  [0.8881, 0.4995], [0.8906, 0.4995],
    [0.8935, 0.4995], [0.8966, 0.4995], [0.9001, 0.4995], [0.9039, 0.4995],
    [0.9081, 0.4995], [0.9126, 0.4995], [0.9174, 0.4995], [0.9225, 0.4995],
    [0.928, 0.4995],  [0.9339, 0.4995], [0.94, 0.4995],   [0.9461, 0.4995],
    [0.952, 0.4995],  [0.9575, 0.4995], [0.9626, 0.4995], [0.9674, 0.4995],
    [0.9719, 0.4995], [0.9761, 0.4995], [0.9799, 0.4995], [0.9834, 0.4995],
    [0.9865, 0.4995], [0.9894, 0.4995], [0.9919, 0.4995], [0.994, 0.4995],
    [0.9958, 0.4995], [0.9973, 0.4995], [0.9985, 0.4995], [0.9993, 0.4995],
    [0.9998, 0.4995], [1, 0.4995],
  ];

  const AVORIO_ROSA_ANTA = {
    cerniera: -0.05,
    fuoco: 18.77,
    fotogrammi: [
      [0, 0, 0, 1],
      [0, 0.0011, 0.0003, 1],
      [0, 0.0015, 0.0004, 1],
      [0, 0.002, 0.0005, 1],
      [0, 0.0026, 0.0007, 1],
      [0, 0.0032, 0.0009, 1],
      [0, 0.0036, 0.001, 1],
      [0, 0.0039, 0.0011, 1],
      [0, 0.0041, 0.0012, 1],
      [0, 0.0042, 0.0013, 1],
      [0, 0.0043, 0.0013, 1],
      [0, 0.0044, 0.0014, 1],
      ...Array(14).fill([0, 0.0045, 0.0014, 1]),
      [0, 0.0044, 0.0014, 1],
      [0, 0.0044, 0.0014, 1],
      [0, 0.0043, 0.0014, 1],
      [0, 0.0042, 0.0013, 1],
      [0, 0.0042, 0.0013, 1],
      [0, 0.0041, 0.0013, 1],
      ...Array(8).fill([0, 0.0041, 0.0012, 1]),
      [0.0001, 0.0041, 0.0012, 1],
      [0.0005, 0.0041, 0.0011, 1],
      [0.0018, 0.004, 0.0011, 1],
      [0.005, 0.0039, 0.0011, 1],
      [0.0118, 0.0036, 0.001, 1],
      [0.0247, 0.0031, 0.0008, 1],
      [0.0454, 0.0025, 0.0005, 1],
      [0.0743, 0.0017, 0.0002, 1],
      [0.1098, 0.0011, -0.0001, 1],
      [0.1486, 0.0007, -0.0004, 1],
      [0.1875, 0.0007, -0.0006, 1],
      [0.2247, 0.0011, -0.0008, 1],
      [0.2598, 0.0019, -0.0009, 1],
      [0.2929, 0.0025, -0.001, 1],
      [0.3245, 0.0027, -0.0011, 1],
      [0.3549, 0.0022, -0.0013, 1],
      [0.3851, 0.0011, -0.0017, 1],
      [0.4166, -0.0006, -0.0021, 1],
      [0.4513, -0.0023, -0.0027, 1],
      [0.4901, -0.0039, -0.0032, 1],
      [0.5329, -0.0051, -0.0039, 1],
      [0.5785, -0.0058, -0.0045, 1],
      [0.6253, -0.0063, -0.0051, 1],
      [0.6718, -0.0065, -0.0057, 1],
      [0.7173, -0.0065, -0.0064, 1],
      [0.7615, -0.0066, -0.007, 1],
      [0.8046, -0.0066, -0.0076, 1],
      [0.8471, -0.0066, -0.0082, 1],
      [0.8894, -0.0066, -0.0087, 1],
      [0.9319, -0.0066, -0.0091, 1],
      [0.9746, -0.0066, -0.0094, 1],
      [1.0174, -0.0066, -0.0097, 1],
      [1.0597, -0.0066, -0.01, 1],
      [1.1009, -0.0066, -0.0103, 1],
      [1.1406, -0.0066, -0.0106, 1],
      [1.1788, -0.0066, -0.0108, 1],
      [1.2164, -0.0066, -0.011, 1],
      [1.2544, -0.0066, -0.0112, 1],
      [1.2936, -0.0066, -0.0112, 1],
      [1.3343, -0.0066, -0.0113, 0.93],
      [1.3763, -0.0066, -0.0113, 0.4634],
      [1.4192, -0.0066, -0.0113, 0],
      ...Array(28).fill(null),
    ],
  };

  const KEYED_SPEC = {
    fps: 24,
    aspect: 0.562963,
    clear: 3.46,
    apertura: 2.17,
    reveal: 1.0,
    inner: "rgb(218, 197, 191)",
    panel: "rgb(219, 200, 193)",
    track: AVORIO_ROSA_TRACK,
    antaTrack: AVORIO_ROSA_ANTA,
  };

  /* ------------------------------------------------------------------------
     2. VIEWPORT & REVEAL OBSERVER
     ------------------------------------------------------------------------ */
  const docEl = document.documentElement;
  let revealUnlocked = false;
  let revealObserver = null;

  function updateSvh() {
    const h = window.innerHeight;
    if (h) {
      docEl.style.setProperty("--svh", `${(h / 100).toFixed(3)}px`);
    }
  }
  updateSvh();
  window.addEventListener("resize", updateSvh);

  function unlockReveals() {
    if (revealUnlocked) return;
    revealUnlocked = true;

    const selector = "[data-reveal], .reveal-line";
    const items = Array.from(document.querySelectorAll(selector));
    if (!items.length) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const checkVisible = () => {
      const vh = window.innerHeight || docEl.clientHeight;
      items.forEach((el) => {
        if (!el.classList.contains("is-in")) {
          const r = el.getBoundingClientRect();
          if (r.top < 0.9 * vh && r.bottom > 0) {
            el.classList.add("is-in");
          }
        }
      });
    };

    checkVisible();
    window.requestAnimationFrame(checkVisible);

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 }
    );

    items.forEach((el) => {
      if (!el.classList.contains("is-in")) {
        revealObserver.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. PARISIENNE DIAGONAL MONOGRAM DRAWER (Exact port of Sponsalia en())
     ------------------------------------------------------------------------ */
  const glyphLayoutCache = new Map();

  function measureChar(ch, fontFamily) {
    const c = document.createElement("canvas");
    c.width = 1000;
    c.height = 1000;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.font = `400 200px ${fontFamily}`;
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#000";
    ctx.fillText(ch, 300, 600);
    const { data } = ctx.getImageData(0, 0, 1000, 1000);
    const punti = [];
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;

    for (let y = 0; y < 1000; y++) {
      let first = -1,
        last = -1;
      const row = y * 4000;
      for (let x = 0; x < 1000; x++) {
        if (data[row + x * 4 + 3] > 0) {
          if (first < 0) first = x;
          last = x;
        }
      }
      if (first < 0) continue;
      const x0 = first - 300,
        x1 = last + 1 - 300,
        y0 = y - 600,
        y1 = y + 1 - 600;
      punti.push([x0, y0], [x0, y1], [x1, y0], [x1, y1]);
      if (x0 < minX) minX = x0;
      if (x1 > maxX) maxX = x1;
      if (y0 < minY) minY = y0;
      if (y1 > maxY) maxY = y1;
    }
    if (!punti.length) return null;
    return { ch, punti, minX, maxX, minY, maxY };
  }

  function getMonogramLayout(initials, fontFamily) {
    const key = `${initials}|${fontFamily}`;
    if (glyphLayoutCache.has(key)) return glyphLayoutCache.get(key);

    const measured = Array.from(initials)
      .slice(0, 2)
      .map((ch) => measureChar(ch, fontFamily))
      .filter(Boolean);

    if (!measured.length) return { lettere: [], punti: [] };

    const maxH = Math.max(...measured.map((g) => g.maxY - g.minY));
    const [dxRatio, dyRatio] = [0.14, 0.52]; // Z.latina
    const offsets =
      measured.length === 1
        ? [[0, 0]]
        : [
            [(-dxRatio * maxH) / 2, (-dyRatio * maxH) / 2],
            [(dxRatio * maxH) / 2, (dyRatio * maxH) / 2],
          ];

    const lettere = [];
    const allPts = [];
    measured.forEach((g, idx) => {
      const ox = offsets[idx][0] - (g.minX + g.maxX) / 2;
      const oy = offsets[idx][1] - (g.minY + g.maxY) / 2;
      lettere.push({ ch: g.ch, x: ox, y: oy });
      for (const [px, py] of g.punti) {
        allPts.push([px + ox, py + oy]);
      }
    });

    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    for (const [px, py] of allPts) {
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;

    const result = {
      lettere: lettere.map((l) => ({ ch: l.ch, x: l.x - cx, y: l.y - cy })),
      punti: allPts.map(([px, py]) => [px - cx, py - cy]),
    };
    glyphLayoutCache.set(key, result);
    return result;
  }

  function renderCartiglioMonogram(canvas, initials, inkColor) {
    if (!canvas) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w < 4 || h < 4) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const fontFamily = '"Parisienne", cursive';
    const layout = getMonogramLayout(initials, fontFamily);
    const rx = w / 2 - 3;
    const ry = h / 2 - 3;
    if (rx <= 0 || ry <= 0 || !layout.punti.length) return;

    let maxNorm = 0;
    const p = 2.4;
    for (const [px, py] of layout.punti) {
      const val = Math.pow(Math.abs(px) / rx, p) + Math.pow(Math.abs(py) / ry, p);
      if (val > maxNorm) maxNorm = val;
    }
    const scale = maxNorm > 0 ? Math.pow(1 / maxNorm, 1 / p) : 0;
    if (scale <= 0) return;

    const fontSize = 200 * scale;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `400 ${fontSize}px ${fontFamily}`;
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = inkColor;
    for (const item of layout.lettere) {
      ctx.fillText(item.ch, w / 2 + item.x * scale, h / 2 + item.y * scale);
    }
  }

  /* ------------------------------------------------------------------------
     4. WEBGL SIDE-BY-SIDE ALPHA VIDEO + 3D MATRIX3D ENVELOPE ENGINE
     ------------------------------------------------------------------------ */
  const VERTEX_SHADER = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADER = `
    precision mediump float;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform vec2 uScale;
    uniform vec2 uOffset;
    uniform vec3 uOutside;
    uniform vec3 uOutsideTop;
    void main() {
      vec2 uv = (vUv - uOffset) / uScale;
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
        gl_FragColor = vec4(uv.y < 0.0 ? uOutsideTop : uOutside, 1.0);
        return;
      }
      vec3 col = texture2D(uTex, vec2(uv.x * 0.5, uv.y)).rgb;
      float a = texture2D(uTex, vec2(uv.x * 0.5 + 0.5, uv.y)).r;
      gl_FragColor = vec4(col, a);
    }
  `;

  function parseRgb(str) {
    const m = str.match(/(\d+)\D+(\d+)\D+(\d+)/);
    return m
      ? [Number(m[1]) / 255, Number(m[2]) / 255, Number(m[3]) / 255]
      : [0.85, 0.83, 0.78];
  }

  function computeFit(aspect, cw, ch, alignBottom = false) {
    if (!(aspect > 0) || !(cw > 0) || !(ch > 0)) {
      return { scaleX: 1, scaleY: 1, offsetX: 0, offsetY: 0 };
    }
    if ((cw <= 600 && ch > cw) || aspect > cw / ch) {
      const sy = cw / aspect / ch;
      return {
        scaleX: 1,
        scaleY: sy,
        offsetX: 0,
        offsetY: alignBottom && sy > 1 ? 1 - sy : (1 - sy) / 2,
      };
    }
    const sx = (ch * aspect) / cw;
    return { scaleX: sx, scaleY: 1, offsetX: (1 - sx) / 2, offsetY: 0 };
  }

  function matMul(a, b) {
    return a.map((row) =>
      [0, 1, 2, 3].map(
        (col) =>
          row[0] * b[0][col] +
          row[1] * b[1][col] +
          row[2] * b[2][col] +
          row[3] * b[3][col]
      )
    );
  }

  function matTranslate(tx, ty) {
    return [
      [1, 0, 0, tx],
      [0, 1, 0, ty],
      [0, 0, 1, 0],
      [0, 0, 0, 1],
    ];
  }

  function sampleAntaFrame(antaTrack, frameFloat) {
    const frames = antaTrack.fotogrammi;
    if (!frames.length || !frames[0]) return { th: 0, tx: 0, ty: 0, op: 1 };
    const last = frames.length - 1;
    const clamped = Math.min(last, Math.max(0, frameFloat));
    const idx = Math.floor(clamped);
    const cur = frames[idx];
    if (!cur) return { th: 0, tx: 0, ty: 0, op: 0 };
    const next = frames[Math.min(last, idx + 1)] ?? cur;
    const t = clamped - idx;
    const lerp = (k) => cur[k] + t * (next[k] - cur[k]);
    return { th: lerp(0), tx: lerp(1), ty: lerp(2), op: lerp(3) };
  }

  function computeAntaMatrix3d(antaTrack, sample, fitBox, elemInfo) {
    const { origine, k, aspect } = fitBox;
    const cx = origine[0] + 0.5 * k;
    const cy = origine[1] + (0.5 * k) / aspect;
    const hingeX = origine[0] + antaTrack.cerniera * k;
    const focal = antaTrack.fuoco * k;
    const cosTh = Math.cos(sample.th);
    const sinTh = Math.sin(sample.th);

    let m = matTranslate(sample.tx * k, (sample.ty * k) / aspect);
    m = matMul(m, matTranslate(cx, cy));
    m = matMul(m, [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [0, 0, -1 / focal, 1],
    ]);
    m = matMul(m, matTranslate(-cx, -cy));
    m = matMul(m, matTranslate(hingeX, 0));
    m = matMul(m, [
      [cosTh, 0, -sinTh, 0],
      [0, 1, 0, 0],
      [sinTh, 0, cosTh, 0],
      [0, 0, 0, 1],
    ]);
    m = matMul(m, matTranslate(-hingeX, 0));

    const cosInc = Math.cos(elemInfo.inclina);
    const sinInc = Math.sin(elemInfo.inclina);
    m = matMul(
      matTranslate(-elemInfo.pos[0], -elemInfo.pos[1]),
      matMul(m, matTranslate(elemInfo.pos[0], elemInfo.pos[1]))
    );
    m = matMul(
      m,
      matMul(
        matTranslate(elemInfo.w / 2, elemInfo.h / 2),
        matMul(
          [
            [cosInc, -sinInc, 0, 0],
            [sinInc, cosInc, 0, 0],
            [0, 0, 1, 0],
            [0, 0, 0, 1],
          ],
          matTranslate(-elemInfo.w / 2, -elemInfo.h / 2)
        )
      )
    );

    const flat = [0, 1, 2, 3].flatMap((col) => [0, 1, 2, 3].map((row) => m[row][col]));
    return `matrix3d(${flat.map((v) => +v.toFixed(6)).join(",")})`;
  }

  function compileShader(gl, type, source) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, source);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function initEnvelopeIntro() {
    const introEl = document.getElementById("music-intro");
    const canvasEl = document.getElementById("busta-canvas");
    const videoEl = document.getElementById("busta-video");
    const loaderEl = document.getElementById("busta-loader");
    const cartiglioEl = document.getElementById("busta-cartiglio");
    const monogramCanvas = document.getElementById("cartiglio-monogram");
    const audioEl = document.getElementById("bg-audio");
    const musicToggleBtn = document.getElementById("music-toggle");

    if (!introEl || !canvasEl || !videoEl) {
      unlockReveals();
      return;
    }

    // Resolve CSS custom property URLs relative to document baseURI
    const posterAbs = new URL("assets/invite/avorio_rosa-poster.jpg", window.location.href).href;
    const sagomaAbs = new URL("assets/invite/etichetta/cartiglio-sagoma.webp", window.location.href).href;
    const corniceAbs = new URL("assets/invite/etichetta/cartiglio-cornice.webp", window.location.href).href;

    introEl.style.setProperty("--busta-poster", `url("${posterAbs}")`);
    videoEl.style.backgroundImage = `url("${posterAbs}")`;
    videoEl.style.backgroundSize = "cover";
    videoEl.style.backgroundPosition = "center";

    if (cartiglioEl) {
      cartiglioEl.style.setProperty("--cartiglio-sagoma", `url("${sagomaAbs}")`);
      cartiglioEl.style.setProperty("--cartiglio-cornice", `url("${corniceAbs}")`);
    }

    // Draw Parisienne diagonal monogram on cartiglio
    const redrawMonogram = () => {
      glyphLayoutCache.clear();
      renderCartiglioMonogram(monogramCanvas, CONFIG.couple.monogram, CONFIG.cartiglioInk);
    };
    redrawMonogram();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(redrawMonogram);
    }
    if (typeof ResizeObserver !== "undefined" && monogramCanvas) {
      new ResizeObserver(() =>
        renderCartiglioMonogram(monogramCanvas, CONFIG.couple.monogram, CONFIG.cartiglioInk)
      ).observe(monogramCanvas);
    }

    // Convert embedded base64 MP4 into an instant in-memory Blob URL (works offline + over file://!)
    let videoBlobUrl = null;
    if (typeof window.__AVORIO_ROSA_MP4_B64 === "string" && window.__AVORIO_ROSA_MP4_B64.length > 100) {
      try {
        const binary = atob(window.__AVORIO_ROSA_MP4_B64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: "video/mp4" });
        videoBlobUrl = URL.createObjectURL(blob);
        videoEl.src = videoBlobUrl;
      } catch (_) {
        // Keep standard assets/video/avorio_rosa.mp4 src
      }
    }

    // Force browser to decode frame 0 immediately so WebGL paints closed envelope right away
    videoEl.addEventListener(
      "loadedmetadata",
      () => {
        if (videoEl.paused && videoEl.currentTime === 0) {
          try {
            videoEl.currentTime = 0.001;
          } catch (_) {}
        }
      },
      { once: true }
    );
    videoEl.load();

    // Lock scroll at top while envelope cover is active
    const prevScrollRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const savedOverflow = {
      html: docEl.style.overflow,
      body: document.body.style.overflow,
      gutter: docEl.style.scrollbarGutter,
    };
    docEl.style.scrollbarGutter = "stable";
    docEl.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // Sync audio toggle UI
    function syncAudioUI(playing) {
      if (!musicToggleBtn) return;
      musicToggleBtn.classList.toggle("is-playing", playing);
      musicToggleBtn.setAttribute("aria-pressed", String(playing));
      musicToggleBtn.setAttribute("aria-label", playing ? "Tạm dừng nhạc" : "Phát nhạc");
    }

    if (audioEl) {
      audioEl.addEventListener("play", () => syncAudioUI(true));
      audioEl.addEventListener("pause", () => syncAudioUI(false));
    }

    if (musicToggleBtn && audioEl) {
      musicToggleBtn.addEventListener("click", () => {
        if (audioEl.paused) {
          audioEl.play().catch(() => syncAudioUI(false));
        } else {
          audioEl.pause();
        }
      });
    }

    // Setup WebGL side-by-side alpha renderer
    let gl = null;
    for (const ctxName of ["webgl", "experimental-webgl", "webgl2"]) {
      try {
        gl = canvasEl.getContext(ctxName, {
          premultipliedAlpha: true,
          alpha: true,
          antialias: false,
        });
        if (gl) break;
      } catch (_) {}
    }

    let stopEngine = null;

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = vs ? compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER) : null;
      const prog = vs && fs ? gl.createProgram() : null;

      if (vs && fs && prog) {
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);

        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW
          );
          const aPos = gl.getAttribLocation(prog, "aPos");
          gl.enableVertexAttribArray(aPos);
          gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

          const tex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

          const uScaleLoc = gl.getUniformLocation(prog, "uScale");
          const uOffsetLoc = gl.getUniformLocation(prog, "uOffset");
          gl.uniform3fv(
            gl.getUniformLocation(prog, "uOutside"),
            parseRgb(KEYED_SPEC.panel)
          );
          gl.uniform3fv(
            gl.getUniformLocation(prog, "uOutsideTop"),
            parseRgb(KEYED_SPEC.panel)
          );

          docEl.classList.add("has-busta-fiocco", "has-busta-panel");
          docEl.style.setProperty("--busta-inner", KEYED_SPEC.inner);
          docEl.style.setProperty("--busta-panel", KEYED_SPEC.panel);
          // Pre-position underlying .invito at initial frame 0 scale (0.88)
          docEl.style.setProperty("--busta-scale", String(KEYED_SPEC.track[0][0]));

          const getClientH = () => docEl.clientHeight || window.innerHeight || 0;
          let maxCoverH = 0;
          let cachedAntaElem = null;

          const onResizeViewport = () => {
            const h = getClientH();
            docEl.style.setProperty("--busta-vh", `${h}px`);
            docEl.style.setProperty("--busta-origin-y", `${(h / 2).toFixed(2)}px`);
            maxCoverH = Math.max(maxCoverH, h, window.innerHeight || 0, window.screen?.height || 0);
            docEl.style.setProperty("--busta-cover-h", `${maxCoverH}px`);
            cachedAntaElem = null;
          };
          onResizeViewport();
          window.addEventListener("resize", onResizeViewport);

          let rafId = 0;
          let stopped = false;
          let curW = 0,
            curH = 0;
          let hasPaintedLive = false;
          let hasTexture = false;
          let lastVideoTime = -1;
          let maxTrackFrame = 0;
          let maxAntaFrame = 0;
          let lastMatrixStr = "";
          let lastOpStr = "";
          const pixelProbe = new Uint8Array(4);

          const onSeeked = () => {
            lastVideoTime = -1;
          };
          videoEl.addEventListener("seeked", onSeeked);

          const renderLoop = () => {
            if (stopped) return;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const targetW = Math.round(canvasEl.clientWidth * dpr);
            const targetH = Math.round(canvasEl.clientHeight * dpr);
            if (targetW !== curW || targetH !== curH) {
              curW = targetW;
              curH = targetH;
              canvasEl.width = targetW;
              canvasEl.height = targetH;
              gl.viewport(0, 0, targetW, targetH);
            }

            if (
              videoEl.readyState >= 2 &&
              videoEl.videoWidth > 0 &&
              !videoEl.ended &&
              videoEl.currentTime + 0.0001 >= lastVideoTime
            ) {
              lastVideoTime = videoEl.currentTime;
              try {
                gl.texImage2D(
                  gl.TEXTURE_2D,
                  0,
                  gl.RGBA,
                  gl.RGBA,
                  gl.UNSIGNED_BYTE,
                  videoEl
                );
                hasTexture = true;
              } catch (err) {
                console.warn("[busta] WebGL texImage2D error:", err);
                stopped = true;
                return;
              }
            }

            if (!hasTexture) {
              rafId = requestAnimationFrame(renderLoop);
              return;
            }

            const cssW = canvasEl.clientWidth || 1;
            const cssH = canvasEl.clientHeight || 1;
            const visH = Math.min(cssH, getClientH() || cssH);
            const fit = computeFit(KEYED_SPEC.aspect, cssW, visH, false);
            const hRatio = visH / cssH;

            gl.uniform2f(uScaleLoc, fit.scaleX, fit.scaleY * hRatio);
            gl.uniform2f(uOffsetLoc, fit.offsetX, fit.offsetY * hRatio);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

            if (!hasPaintedLive && curW > 0 && curH > 0) {
              const px = Math.min(curW - 1, Math.max(0, Math.round((fit.offsetX + fit.scaleX / 2) * curW)));
              const py = Math.min(curH - 1, Math.max(0, Math.round((fit.offsetY * hRatio + (fit.scaleY * hRatio) / 2) * curH)));
              try {
                gl.readPixels(px, curH - 1 - py, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixelProbe);
                if (pixelProbe[3] > 8) {
                  hasPaintedLive = true;
                  introEl.classList.add("is-live");
                }
              } catch (_) {
                hasPaintedLive = true;
                introEl.classList.add("is-live");
              }
            }

            if (hasPaintedLive) {
              // 1. Scale & translate underlying .invito page
              const rawIdx = videoEl.ended
                ? KEYED_SPEC.track.length - 1
                : Math.max(
                    maxTrackFrame,
                    Math.min(
                      KEYED_SPEC.track.length - 1,
                      Math.round((videoEl.currentTime || 0) * KEYED_SPEC.fps)
                    )
                  );
              maxTrackFrame = rawIdx;
              const [trScale, trY] = KEYED_SPEC.track[rawIdx];
              docEl.style.setProperty("--busta-scale", String(trScale));
              docEl.style.setProperty("--busta-dy", `${((trY - 0.5) * visH).toFixed(2)}px`);

              // 2. 3D perspective matrix3d on front-door cartiglio
              const rawAnta = videoEl.ended
                ? KEYED_SPEC.antaTrack.fotogrammi.length - 1
                : (videoEl.currentTime || 0) * KEYED_SPEC.fps;
              const antaFrame = Math.max(maxAntaFrame, rawAnta);
              maxAntaFrame = antaFrame;
              const sample = sampleAntaFrame(KEYED_SPEC.antaTrack, antaFrame);

              if (!cachedAntaElem || !cachedAntaElem.el.isConnected) {
                const el = document.querySelector(
                  ".music-intro--su-anta .music-intro__cartiglio, .music-intro--su-anta .music-intro__names"
                );
                const parent = el?.offsetParent;
                if (el && parent) {
                  const pRect = parent.getBoundingClientRect();
                  const incDeg =
                    parseFloat(getComputedStyle(el).getPropertyValue("--etichetta-inclina")) || 0;
                  cachedAntaElem = {
                    el,
                    pos: [pRect.left + el.offsetLeft, pRect.top + el.offsetTop],
                    w: el.offsetWidth,
                    h: el.offsetHeight,
                    inclina: (incDeg * Math.PI) / 180,
                  };
                }
              }

              if (cachedAntaElem) {
                const mStr = computeAntaMatrix3d(
                  KEYED_SPEC.antaTrack,
                  sample,
                  {
                    origine: [fit.offsetX * cssW, fit.offsetY * visH],
                    k: fit.scaleX * cssW,
                    aspect: KEYED_SPEC.aspect,
                  },
                  cachedAntaElem
                );
                if (mStr !== lastMatrixStr) {
                  lastMatrixStr = mStr;
                  docEl.style.setProperty("--busta-anta-m", mStr);
                }
              }

              const opStr = sample.op.toFixed(3);
              if (opStr !== lastOpStr) {
                lastOpStr = opStr;
                docEl.style.setProperty("--busta-anta-op", opStr);
              }
            }

            rafId = requestAnimationFrame(renderLoop);
          };

          rafId = requestAnimationFrame(renderLoop);

          stopEngine = () => {
            if (stopped) return;
            stopped = true;
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", onResizeViewport);
            videoEl.removeEventListener("seeked", onSeeked);
            docEl.classList.remove("has-busta-fiocco", "has-busta-panel");
            [
              "--busta-panel",
              "--busta-panel-top",
              "--busta-scale",
              "--busta-dy",
              "--busta-vh",
              "--busta-origin-y",
              "--busta-cover-h",
              "--busta-inner",
              "--busta-anta-m",
              "--busta-anta-op",
            ].forEach((prop) => docEl.style.removeProperty(prop));
            try {
              gl.deleteTexture(tex);
              gl.deleteBuffer(buf);
              gl.deleteProgram(prog);
              gl.deleteShader(vs);
              gl.deleteShader(fs);
            } catch (_) {}
          };
        }
      }
    }

    // Opening state machine
    let isStarted = false;
    let isClosing = false;
    let isFinished = false;

    function finishCover() {
      if (isFinished) return;
      isFinished = true;
      if (stopEngine) stopEngine();
      if (videoBlobUrl) {
        URL.revokeObjectURL(videoBlobUrl);
        videoBlobUrl = null;
      }
      docEl.style.overflow = savedOverflow.html;
      document.body.style.overflow = savedOverflow.body;
      docEl.style.scrollbarGutter = savedOverflow.gutter;
      history.scrollRestoration = prevScrollRestoration;

      introEl.hidden = true;
      introEl.style.display = "none";
      if (musicToggleBtn) {
        musicToggleBtn.hidden = false;
      }
      unlockReveals();
      window.dispatchEvent(new Event("invito:cover-open"));
    }

    function beginClosing() {
      if (isClosing || isFinished) return;
      isClosing = true;
      introEl.classList.add("is-closing");
      // Safety fallback in case transitionend doesn't fire (e.g. tab hidden)
      window.setTimeout(finishCover, 1100);
    }

    introEl.addEventListener("transitionend", (e) => {
      if (isClosing && e.target === introEl && e.propertyName === "opacity") {
        finishCover();
      }
    });

    videoEl.addEventListener("playing", () => {
      if (loaderEl) loaderEl.hidden = true;
    });

    videoEl.addEventListener("timeupdate", () => {
      if (!isStarted) return;
      const t = videoEl.currentTime || 0;
      if (t >= KEYED_SPEC.reveal && !revealUnlocked) {
        unlockReveals();
      }
      if (t >= KEYED_SPEC.clear) {
        beginClosing();
      }
    });

    videoEl.addEventListener("ended", beginClosing);
    videoEl.addEventListener("error", finishCover);

    function startOpening() {
      if (isStarted) return;
      isStarted = true;
      introEl.classList.add("is-started");

      if (audioEl) {
        audioEl.play().catch(() => {});
      }

      if (loaderEl && videoEl.readyState < 3) {
        loaderEl.hidden = false;
      }

      if (videoEl.currentTime > 0.05) {
        videoEl.currentTime = 0;
      }
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (loaderEl) loaderEl.hidden = true;
          })
          .catch(() => {
            if (loaderEl) loaderEl.hidden = true;
            finishCover();
          });
      }
    }

    introEl.addEventListener("click", startOpening);
    introEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startOpening();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. LIVE COUNTDOWN TIMER
     ------------------------------------------------------------------------ */
  function initCountdown() {
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");
    const clockEl = document.getElementById("count-clock");
    const target = new Date(CONFIG.couple.weddingDate).getTime();

    function tick() {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff / 3600000) % 24);
      const mins = Math.floor((diff / 60000) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(days);
      if (clockEl) clockEl.setAttribute("data-cifre", String(String(days).length));
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
      if (minsEl) minsEl.textContent = String(mins).padStart(2, "0");
      if (secsEl) secsEl.textContent = String(secs).padStart(2, "0");
    }
    tick();
    window.setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE NAV, GIFT IBAN, RSVP & FAQ
     ------------------------------------------------------------------------ */
  function initPageInteractions() {
    // Top nav scroll state & mobile toggle
    const nav = document.getElementById("nav");
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (nav) {
      const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    if (navToggle && navMenu) {
      navToggle.addEventListener("click", () => {
        const open = navMenu.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(open));
      });
      navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navMenu.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Gift IBAN reveal & copy
    const ibanToggle = document.getElementById("iban-toggle-btn");
    const ibanPanel = document.getElementById("gift-iban-panel");
    const ibanCopy = document.getElementById("iban-copy-btn");
    const ibanValue = document.getElementById("iban-value");

    if (ibanToggle && ibanPanel) {
      ibanToggle.addEventListener("click", () => {
        const open = ibanPanel.classList.toggle("is-open");
        ibanToggle.setAttribute("aria-expanded", String(open));
        ibanToggle.textContent = open ? "Ẩn số tài khoản (IBAN)" : "Hiện số tài khoản (IBAN)";
      });
    }

    if (ibanCopy && ibanValue) {
      ibanCopy.addEventListener("click", () => {
        const val = ibanValue.textContent.trim();
        const done = () => {
          ibanCopy.classList.add("is-copied");
          ibanCopy.textContent = "Đã sao chép!";
          window.setTimeout(() => {
            ibanCopy.classList.remove("is-copied");
            ibanCopy.textContent = "Sao chép";
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(done, done);
        } else {
          done();
        }
      });
    }

    // RSVP attendance choice buttons & submission
    document.querySelectorAll(".guest").forEach((guestEl) => {
      const buttons = guestEl.querySelectorAll(".choice__opt");
      const dietField = guestEl.querySelector(".guest-diet-field");
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-choice");
          buttons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });
          if (dietField) {
            dietField.hidden = val === "no";
          }
        });
      });
    });

    const rsvpForm = document.getElementById("rsvp-form");
    const rsvpToast = document.getElementById("rsvp-toast");
    if (rsvpForm && rsvpToast) {
      rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        rsvpToast.hidden = false;
        window.setTimeout(() => {
          rsvpToast.hidden = true;
        }, 4500);
      });
    }

    // FAQ accordion
    document.querySelectorAll(".faq").forEach((faqEl) => {
      const btn = faqEl.querySelector(".faq__q");
      const panel = faqEl.querySelector(".faq__a");
      if (!btn || !panel) return;
      btn.addEventListener("click", () => {
        const willOpen = !faqEl.classList.contains("is-open");
        document.querySelectorAll(".faq.is-open").forEach((other) => {
          other.classList.remove("is-open");
          other.querySelector(".faq__q")?.setAttribute("aria-expanded", "false");
          const p = other.querySelector(".faq__a");
          if (p) p.style.maxHeight = "";
        });
        if (willOpen) {
          faqEl.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = "999px";
        }
      });
    });

    // Bottom quick navigation active highlight & footer hide
    const bottomNav = document.getElementById("bottomnav");
    const invitoRoot = document.getElementById("invito-root");
    if (bottomNav && invitoRoot) {
      const updateBarraH = () => {
        invitoRoot.style.setProperty("--barra-h", `${bottomNav.offsetHeight}px`);
      };
      updateBarraH();
      window.addEventListener("resize", updateBarraH);

      const footerEl = document.querySelector(".invito .foot");
      if (footerEl && typeof IntersectionObserver !== "undefined") {
        new IntersectionObserver(
          ([entry]) => {
            bottomNav.classList.toggle("is-hidden", entry.isIntersecting);
          },
          { rootMargin: "0px 0px -10% 0px", threshold: 0 }
        ).observe(footerEl);
      }
    }
  }

  initCountdown();
  initPageInteractions();
  initEnvelopeIntro();
})();
