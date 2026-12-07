// Crisp 100% offline HiDPI Canvas2D renderer:
// - Global depth-sorted 3D CAD engine for geometric scenes (Floor, Wings, Exhaust, Crash)
// - Clean 2D year-labelled engineering graphs for PU & ERS Progression (2026 -> 2027 -> 2028)

(function () {
  const C26 = "#38bdf8";
  const C26_FILL = "rgba(56, 189, 248, 0.18)";
  const C27 = "#f43f5e";
  const C27_FILL = "rgba(244, 63, 94, 0.24)";
  const C28 = "#a855f7";
  const C28_FILL = "rgba(168, 85, 247, 0.22)";
  const CLOAD = "#f59e0b";
  const CGRID = "rgba(148, 163, 184, 0.10)";
  const CBASE = "rgba(148, 163, 184, 0.10)";
  const CBASE_STROKE = "rgba(148, 163, 184, 0.42)";

  const SCENES = {
    floor: {
      is3D: true,
      title: "1. Front Floor, Bib, Plank & LED Shift (+300 mm)",
      arts: "C3.5.7 · C3.6.1–2 · C3.18.5 · App. C2 §8, §9, §11, §34",
      desc: "In 2027 the forward floor bib, plank nose, front plank hole, and bib stay all shift 300 mm rearward. Simultaneously, the Floor Leading Edge Device (RV-FLOOR-LED) narrows by 120 mm/side (Y=600→480) and drops from 5 to 3 vane sections, while the Front Floor upward stiffness test moves from XF=500 to XF=800 at a lower 6,000 N max load.",
      cam: { yaw: -0.68, pitch: 0.56, dist: 1380 },
      metrics: [
        { label: "RV-PLANK Front Edge", v26: "XF = 430 mm", v27: "XF = 730 mm (+300 mm)" },
        { label: "RV-FLOOR-BIB Span", v26: "XF = 425..725 mm", v27: "XF = 725..1025 mm" },
        { label: "Front Plank Hole & Flex Test", v26: "XF = 500 · ≤ 8000 N", v27: "XF = 800 · ≤ 6000 N" },
        { label: "RV-FLOOR-LED Width & Sections", v26: "Y ≤ 600 mm · 5 vanes", v27: "Y ≤ 480 mm · 3 vanes" }
      ]
    },
    wings: {
      is3D: true,
      title: "2. Active Aero (300 ms), FW Flex (10 mm) & Raised RW",
      arts: "C3.10.10 · C3.11.6–7 · C3.18.2 · App. C2 §30, §33",
      desc: "Animated Straight Mode ↔ Corner Mode cycle: 2027 flaps complete transition in 300 ms (25% faster than 2026's 400 ms — see live timing bars at bottom-left). Front Wing symmetric flex tightens from 15 mm to 10 mm under 1,000 N. Rear Wing profiles rise +20 mm (Z=725→745), the SM fairing drops 30 mm with a chamfer, and a new Pylon Brace links the twin pylons.",
      cam: { yaw: -0.56, pitch: 0.36, dist: 1460 },
      metrics: [
        { label: "Active Aero Transition Time", v26: "≤ 400 ms", v27: "≤ 300 ms (-25%)" },
        { label: "Front Wing Flex (1000 N Sym/Asym)", v26: "≤ 15 mm / ≤ 20 mm", v27: "≤ 10 mm / ≤ 15 mm" },
        { label: "RV-RW-PROFILES Lower Z", v26: "Z = 725 mm", v27: "Z = 745 mm (+20 mm)" },
        { label: "RW Flap Hangers & Pylon Brace", v26: "4 Hangers · No Brace", v27: "8 Hangers · Brace Z=400..590" }
      ]
    },
    exhaust: {
      is3D: true,
      title: "3. Exhaust Exclusion Zone & Tailpipe Bracket",
      arts: "C2.3.7 · C3.9.2 · C3.9.3 · C3.9.4",
      desc: "Article C2.3.7 adds a cylindrical keep-out zone around the rear exhaust tailpipe between XR=385 and XDIF=800, coaxial with the tailpipe (0–2.5° tail-up) and 20 mm larger in diameter (+10 mm radial clearance). Forward of XR=385 (XR=185..385), a dedicated 'Tailpipe Bracket' (C3.9.3) connects Tailpipe to Tail.",
      cam: { yaw: -0.72, pitch: 0.34, dist: 860 },
      metrics: [
        { label: "Exhaust Exclusion Cylinder (C2.3.7)", v26: "Not specified", v27: "⌀_pipe + 20 mm (XR=385..XDIF=800)" },
        { label: "Tailpipe Exit & Angle", v26: "XR=390..400 · 0–2.5°", v27: "XR=390..400 · 0–2.5°" },
        { label: "Tailpipe Bracket (C3.9.3)", v26: "Generic support", v27: "RV-TAILPIPE-BRACKET XR=185..385" },
        { label: "Wall Thickness Envelope", v26: "0.5–3.0 mm", v27: "≥ 0.5 mm, ≤ 3.0 mm normal to ID" }
      ]
    },
    pu: {
      is3D: false,
      title: "4. Power Unit & ERS Progression (2026 → 2027 → 2028)",
      arts: "C5.2.3–10 · C5.3.2 · C5.12.6 · Appendix C7",
      desc: "Year-labelled engineering graphs comparing the 2026 baseline, 2027 Issue 04 increases, and the 2028 upgrades locked into Appendix C7. Top-left plots the exact C5.2.3/C5.2.4 fuel energy flow curves vs RPM; top-right contrasts 2026's speed-taper MGU-K curves with 2027's tiered propulsion caps (350/300/250 kW) and 375→400 kW DC ceiling.",
      cam: { yaw: 0, pitch: 0, dist: 1000 },
      metrics: [
        { label: "ICE Fuel Energy Flow (C5.2.3)", v26: "3,000 MJ/h", v27: "3,150 MJ/h (2028: 3,400)" },
        { label: "ERS-K Max DC Power (C5.2.7)", v26: "350 kW", v27: "375 kW (2028: 400 kW)" },
        { label: "ES Delta SoC Window (C5.2.9)", v26: "4.0 MJ", v27: "4.5 MJ (2028: 5.0 MJ)" },
        { label: "Turbo Intake Pressure (C5.3.2)", v26: "< 4.8 barA", v27: "< 5.0 barA (2028: 5.5 barA)" }
      ]
    },
    crash: {
      is3D: true,
      title: "5. Crash & Structural Load Tests (Survival Cell, FIS & RIS)",
      arts: "C12.7(d) · C13.1–C13.7 · C13.10",
      desc: "Visualizes key 2027 structural test changes across the Survival Cell, Front Impact Structure (FIS), and Rear Impact Structure (RIS): static hold times drop from 30 s to 5 s, FIS homologation drops from 2 noses to 1 (random path), FIS lateral failure gains a 73.5 kN cap, 12 kg driver ballast is added to frontal impact, and C12.7 front-floor compliance must sit outside the Survival Cell.",
      cam: { yaw: -0.62, pitch: 0.38, dist: 1380 },
      metrics: [
        { label: "Static Load Hold Time (C13.3–C13.7)", v26: "30 s (Roll: 10 s)", v27: "5 s standardized" },
        { label: "FIS Homologation Samples (C13.6.2)", v26: "2 identical FISs", v27: "1 FIS (random day-of path)" },
        { label: "FIS Lateral Failure @ XA=-900", v26: "> 52.5 kN (no cap)", v27: "52.5 kN < F < 73.5 kN" },
        { label: "Frontal Impact & Front Floor", v26: "No ballast specified", v27: "+12 kg ballast · C12.7 outside cell" }
      ]
    }
  };

  class CADViewer {
    constructor(canvas, inspectorEl) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.inspectorEl = inspectorEl;
      this.sceneId = "floor";
      this.mode = "compare";
      this.animating = true;
      this.t = 0;
      this.yaw = SCENES.floor.cam.yaw;
      this.pitch = SCENES.floor.cam.pitch;
      this.dist = SCENES.floor.cam.dist;
      this.dragging = false;
      this.lastX = 0;
      this.lastY = 0;

      // Global draw queues for proper painter's sorting
      this.polys = [];
      this.lines = [];
      this.arrows = [];
      this.labels = [];

      this.resizeCanvas();
      window.addEventListener("resize", () => this.resizeCanvas());
      this.bindEvents();
      this.updateInspector();
      this.updateChromeForScene();
      this.loop();
    }

    resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.canvas.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width || 840));
      const h = Math.max(420, Math.round(rect.height || 490));
      this.w = w;
      this.h = h;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    bindEvents() {
      const c = this.canvas;
      c.addEventListener("pointerdown", (e) => {
        if (!SCENES[this.sceneId].is3D) return;
        this.dragging = true;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        c.setPointerCapture(e.pointerId);
      });
      c.addEventListener("pointermove", (e) => {
        if (!this.dragging || !SCENES[this.sceneId].is3D) return;
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.yaw += dx * 0.008;
        this.pitch = Math.max(-1.15, Math.min(1.25, this.pitch + dy * 0.008));
      });
      c.addEventListener("pointerup", () => { this.dragging = false; });
      c.addEventListener("wheel", (e) => {
        if (!SCENES[this.sceneId].is3D) return;
        e.preventDefault();
        this.dist = Math.max(540, Math.min(2200, this.dist + e.deltaY * 0.85));
      }, { passive: false });
    }

    setScene(id) {
      if (!SCENES[id]) return;
      this.sceneId = id;
      const cam = SCENES[id].cam;
      this.yaw = cam.yaw;
      this.pitch = cam.pitch;
      this.dist = cam.dist;
      this.updateInspector();
      this.updateChromeForScene();
    }

    updateChromeForScene() {
      const is3D = SCENES[this.sceneId].is3D;
      const hint = document.querySelector(".cad-hint");
      const resetBtn = document.getElementById("cad-reset-btn");
      const animBtn = document.getElementById("cad-animate-btn");
      this.canvas.style.cursor = is3D ? "grab" : "default";
      if (hint) hint.textContent = is3D ? "Drag to orbit · Scroll to zoom" : "2D Engineering Charts · Toggle 2026 / Overlay / 2027 above";
      if (resetBtn) resetBtn.style.display = is3D ? "" : "none";
      if (animBtn) animBtn.style.display = is3D ? "" : "none";
    }

    setMode(mode) { this.mode = mode; }

    resetView() {
      const cam = SCENES[this.sceneId].cam;
      this.yaw = cam.yaw;
      this.pitch = cam.pitch;
      this.dist = cam.dist;
    }

    toggleAnimate() {
      this.animating = !this.animating;
      return this.animating;
    }

    updateInspector() {
      const s = SCENES[this.sceneId];
      this.inspectorEl.innerHTML = `
        <div class="cad-arts">${s.arts}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="cad-metrics">
          ${s.metrics.map(m => `
            <div class="cad-metric">
              <strong>${m.label}</strong>
              <div class="m-vals"><span class="v26">2026: ${m.v26}</span><br><span class="v27">2027: ${m.v27}</span></div>
            </div>
          `).join("")}
        </div>
      `;
    }

    // ---- 3D PROJECTION & GLOBAL DEPTH-SORTED QUEUE ----
    project(x, y, z) {
      const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
      const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);

      const x1 = x * cy - y * sy;
      const y1 = x * sy + y * cy;
      const z1 = z;

      const y2 = y1 * cp - z1 * sp;
      const z2 = y1 * sp + z1 * cp;

      const fov = Math.min(this.w, this.h) * 1.45;
      const depth = this.dist + y2;
      const scale = fov / Math.max(140, depth);
      return {
        x: this.w * 0.5 + x1 * scale,
        y: this.h * 0.55 - z2 * scale,
        depth,
        scale
      };
    }

    begin3D() {
      this.polys = [];
      this.lines = [];
      this.arrows = [];
      this.labels = [];
    }

    qLine(p1, p2, color, width = 1.3, dash = []) {
      const a = this.project(p1[0], p1[1], p1[2]);
      const b = this.project(p2[0], p2[1], p2[2]);
      this.lines.push({ a, b, color, width, dash, depth: (a.depth + b.depth) * 0.5 });
    }

    qPoly(pts, fill, stroke, width = 1.4, dash = [], layerBias = 0) {
      const proj = pts.map(p => this.project(p[0], p[1], p[2]));
      const depth = proj.reduce((s, p) => s + p.depth, 0) / proj.length + layerBias;
      this.polys.push({ proj, fill, stroke, width, dash, depth });
    }

    qBox(x0, x1, y0, y1, z0, z1, fill, stroke, width = 1.4, dash = [], layerBias = 0) {
      const v = [
        [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]
      ];
      const faces = [
        [0, 1, 2, 3], [4, 5, 6, 7],
        [0, 1, 5, 4], [2, 3, 7, 6],
        [0, 3, 7, 4], [1, 2, 6, 5]
      ];
      faces.forEach(f => this.qPoly(f.map(i => v[i]), fill, stroke, width, dash, layerBias));
    }

    qCylinderX(x0, x1, yC, zC, radius, slopeDeg, fill, stroke, segs = 20, dash = [], layerBias = 0) {
      const dz = Math.tan((slopeDeg * Math.PI) / 180) * (x1 - x0);
      const r0 = [], r1 = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const dy = Math.cos(a) * radius;
        const dzr = Math.sin(a) * radius;
        r0.push([x0, yC + dy, zC + dzr]);
        r1.push([x1, yC + dy, zC + dz + dzr]);
      }
      for (let i = 0; i < segs; i++) {
        const n = (i + 1) % segs;
        this.qPoly([r0[i], r0[n], r1[n], r1[i]], fill, null, 0, [], layerBias);
      }
      for (let i = 0; i < segs; i++) {
        const n = (i + 1) % segs;
        this.qLine(r0[i], r0[n], stroke, 1.7, dash);
        this.qLine(r1[i], r1[n], stroke, 1.7, dash);
        if (i % 5 === 0) this.qLine(r0[i], r1[i], stroke, 1.1, dash);
      }
    }

    qArrow(p1, p2, color, label = "", labelOff = [10, -10]) {
      const a = this.project(p1[0], p1[1], p1[2]);
      const b = this.project(p2[0], p2[1], p2[2]);
      this.arrows.push({ a, b, color });
      if (label) {
        this.qLabel(p2, label, color, labelOff[0], labelOff[1], false);
      }
    }

    qLabel(pt, text, color = "#e2e8f0", ox = 10, oy = -14, leader = true) {
      const p = this.project(pt[0], pt[1], pt[2]);
      this.labels.push({ x: p.x, y: p.y, text, color, ox, oy, leader });
    }

    flush3D() {
      const ctx = this.ctx;
      // 1. Background lines (grid etc.) & regular lines sorted back-to-front with polys
      const items = [
        ...this.polys.map(p => ({ type: "poly", depth: p.depth, d: p })),
        ...this.lines.map(l => ({ type: "line", depth: l.depth, d: l }))
      ];
      items.sort((a, b) => b.depth - a.depth);

      for (const it of items) {
        if (it.type === "poly") {
          const { proj, fill, stroke, width, dash } = it.d;
          ctx.save();
          ctx.beginPath();
          proj.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
          ctx.closePath();
          if (fill) { ctx.fillStyle = fill; ctx.fill(); }
          if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = width;
            ctx.setLineDash(dash);
            ctx.stroke();
          }
          ctx.restore();
        } else {
          const { a, b, color, width, dash } = it.d;
          ctx.save();
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.setLineDash(dash);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 2. Arrows on top
      for (const ar of this.arrows) {
        ctx.save();
        ctx.strokeStyle = ar.color;
        ctx.fillStyle = ar.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(ar.a.x, ar.a.y);
        ctx.lineTo(ar.b.x, ar.b.y);
        ctx.stroke();
        const ang = Math.atan2(ar.b.y - ar.a.y, ar.b.x - ar.a.x);
        const sz = 8.5;
        ctx.beginPath();
        ctx.moveTo(ar.b.x, ar.b.y);
        ctx.lineTo(ar.b.x - sz * Math.cos(ang - 0.45), ar.b.y - sz * Math.sin(ang - 0.45));
        ctx.lineTo(ar.b.x - sz * Math.cos(ang + 0.45), ar.b.y - sz * Math.sin(ang + 0.45));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 3. Callout labels with simple overlap avoidance
      const placed = [];
      ctx.save();
      ctx.font = "600 11px ui-monospace, SFMono-Regular, Menlo, monospace";
      for (const lb of this.labels) {
        const tw = ctx.measureText(lb.text).width;
        const padX = 6, boxH = 18;
        let bx = Math.max(10, Math.min(this.w - tw - padX * 2 - 10, lb.x + lb.ox));
        let by = Math.max(46, Math.min(this.h - boxH - 12, lb.y + lb.oy - boxH * 0.5));

        // Push down slightly if colliding with an earlier label box
        for (let tries = 0; tries < 5; tries++) {
          const hit = placed.some(r => !(bx + tw + padX * 2 < r.x || bx > r.x + r.w || by + boxH < r.y || by > r.y + r.h));
          if (!hit) break;
          by += boxH + 4;
        }
        placed.push({ x: bx, y: by, w: tw + padX * 2, h: boxH });

        if (lb.leader) {
          ctx.strokeStyle = lb.color;
          ctx.lineWidth = 1;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.moveTo(lb.x, lb.y);
          ctx.lineTo(bx + (bx > lb.x ? 0 : tw + padX * 2), by + boxH * 0.5);
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.fillStyle = lb.color;
          ctx.beginPath();
          ctx.arc(lb.x, lb.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = "rgba(8, 11, 16, 0.88)";
        ctx.strokeStyle = lb.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, tw + padX * 2, boxH, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = lb.color;
        ctx.fillText(lb.text, bx + padX, by + 12.5);
      }
      ctx.restore();
    }

    qGroundGrid(size = 480, step = 96, z = -30) {
      for (let v = -size; v <= size; v += step) {
        this.qLine([v, -size, z], [v, size, z], CGRID, 1);
        this.qLine([-size, v, z], [size, v, z], CGRID, 1);
      }
    }

    drawMiniAxisTriad() {
      // Screen-space corner orientation indicator
      const cx = this.w - 58, cy = this.h - 52, len = 28;
      const cyw = Math.cos(this.yaw), syw = Math.sin(this.yaw);
      const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
      const rot = (x, y, z) => {
        const x1 = x * cyw - y * syw;
        const y1 = x * syw + y * cyw;
        const z2 = y1 * sp + z * cp;
        return [cx + x1 * len, cy - z2 * len];
      };
      const axes = [
        { v: rot(1, 0, 0), c: "#ef4444", t: "+X" },
        { v: rot(0, 1, 0), c: "#22c55e", t: "+Y" },
        { v: rot(0, 0, 1), c: "#38bdf8", t: "+Z" }
      ];
      const ctx = this.ctx;
      ctx.save();
      ctx.font = "700 10px ui-monospace, SFMono-Regular, Menlo, monospace";
      axes.forEach(a => {
        ctx.strokeStyle = a.c;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(a.v[0], a.v[1]);
        ctx.stroke();
        ctx.fillStyle = a.c;
        ctx.fillText(a.t, a.v[0] + 3, a.v[1] + 3);
      });
      ctx.restore();
    }

    show26() { return this.mode === "2026" || this.mode === "compare"; }
    show27() { return this.mode === "2027" || this.mode === "compare"; }

    // ==================== SCENE 1: FLOOR BIB, PLANK & LED ====================
    renderFloorScene() {
      this.begin3D();
      this.qGroundGrid(480, 96, -24);
      const sx = (xf) => (xf - 1020) * 0.52;
      const sy = (y) => y * 0.52;
      const sz = (z) => z * 0.65;

      // Tapered Main Floor deck (reference)
      this.qPoly([
        [sx(1025), sy(-240), sz(12)], [sx(1150), sy(-680), sz(12)],
        [sx(1720), sy(-680), sz(12)], [sx(1720), sy(680), sz(12)],
        [sx(1150), sy(680), sz(12)], [sx(1025), sy(240), sz(12)]
      ], CBASE, CBASE_STROKE, 1.2, [], 15);

      if (this.show26()) {
        // 2026 Bib (XF=425..725)
        this.qBox(sx(425), sx(725), sy(-125), sy(125), sz(0), sz(48), C26_FILL, C26, 1.5, [5, 3]);
        // 2026 Plank front extension (XF=430..730)
        this.qBox(sx(430), sx(1580), sy(-72), sy(72), sz(-10), sz(0), "rgba(56,189,248,0.10)", C26, 1.2, [4, 3]);
        // 2026 LED (Y=310..600) with 5 distinct vane slices
        for (const side of [-1, 1]) {
          this.qBox(sx(1075), sx(1225), sy(side * 310), sy(side * 600), sz(50), sz(145), "rgba(56,189,248,0.08)", C26, 1.2, [4, 3]);
          for (let k = 0; k < 5; k++) {
            const yy = side * (325 + k * 65);
            this.qPoly([
              [sx(1080), sy(yy), sz(52)], [sx(1220), sy(yy), sz(52)],
              [sx(1220), sy(yy), sz(140)], [sx(1080), sy(yy), sz(140)]
            ], C26_FILL, C26, 1.2);
          }
        }
        this.qArrow([sx(500), 0, sz(-140)], [sx(500), 0, sz(-12)], C26, "2026 Flex: 8 kN @ XF=500", [-145, 18]);
        this.qLabel([sx(425), sy(125), sz(48)], "2026 Bib (XF=425)", C26, -125, -24);
        this.qLabel([sx(1150), sy(600), sz(145)], "2026 LED (Y=600, 5 vanes)", C26, 14, -18);
      }

      if (this.show27()) {
        const pulse = this.animating ? Math.sin(this.t * 2.6) * 5 : 0;
        // 2027 Bib (XF=725..1025)
        this.qBox(sx(725), sx(1025), sy(-175), sy(175), sz(0), sz(48), C27_FILL, C27, 2.0);
        // 2027 Plank (XF=730..1580)
        this.qBox(sx(730), sx(1580), sy(-72), sy(72), sz(-10), sz(0), "rgba(244,63,94,0.16)", C27, 1.7);
        // 2027 Angled Bib Stay
        for (const yy of [-32, 32]) {
          this.qPoly([
            [sx(625), sy(yy), sz(265)], [sx(725), sy(yy), sz(0)],
            [sx(825), sy(yy), sz(0)], [sx(825), sy(yy), sz(265)]
          ], "rgba(244,63,94,0.22)", C27, 1.6);
        }
        // 2027 LED narrowed (Y=310..480) with 3 distinct vane slices
        for (const side of [-1, 1]) {
          this.qBox(sx(1075), sx(1225), sy(side * 310), sy(side * 480), sz(50), sz(145), "rgba(244,63,94,0.12)", C27, 1.8);
          for (let k = 0; k < 3; k++) {
            const yy = side * (330 + k * 65);
            this.qPoly([
              [sx(1080), sy(yy), sz(52)], [sx(1220), sy(yy), sz(52)],
              [sx(1220), sy(yy), sz(140)], [sx(1080), sy(yy), sz(140)]
            ], C27_FILL, C27, 1.7);
          }
        }
        this.qArrow([sx(800), 0, sz(-140 + pulse)], [sx(800), 0, sz(-12)], CLOAD, "2027 Flex: 6 kN @ XF=800", [14, 18]);
        this.qLabel([sx(725), sy(-175), sz(48)], "2027 Bib (XF=725)", C27, -110, 26);
        this.qLabel([sx(1150), sy(-480), sz(145)], "2027 LED (Y=480, 3 vanes)", C27, 16, 18);
      }

      if (this.mode === "compare") {
        this.qArrow([sx(430), 0, sz(92)], [sx(725), 0, sz(92)], CLOAD, "+300 mm Rearward Shift", [-55, -24]);
      }
      this.flush3D();
      this.drawMiniAxisTriad();
    }

    // ==================== SCENE 2: ACTIVE AERO & WINGS ====================
    renderWingsScene() {
      this.begin3D();
      this.qGroundGrid(480, 96, -24);

      const cycle = this.animating ? (this.t % 3.2) : 0.65;
      const open26 = cycle < 0.4 ? 0 : cycle < 0.8 ? (cycle - 0.4) / 0.4 : cycle < 2.0 ? 1 : cycle < 2.4 ? 1 - (cycle - 2.0) / 0.4 : 0;
      const open27 = cycle < 0.4 ? 0 : cycle < 0.7 ? (cycle - 0.4) / 0.3 : cycle < 2.0 ? 1 : cycle < 2.3 ? 1 - (cycle - 2.0) / 0.3 : 0;

      // Clean simplified car body + nosecone
      this.qBox(-210, 220, -60, 60, 18, 118, CBASE, CBASE_STROKE, 1.1);
      // Tapered nosecone
      this.qPoly([[-365, -24, 38], [-210, -56, 22], [-210, 56, 22], [-365, 24, 38]], CBASE, CBASE_STROKE, 1.1);
      this.qPoly([[-365, -24, 62], [-210, -56, 110], [-210, 56, 110], [-365, 24, 62]], CBASE, CBASE_STROKE, 1.1);
      // Rear wing twin pylons
      for (const py of [-32, 32]) {
        this.qPoly([[275, py, 95], [320, py, 95], [320, py, 212], [285, py, 212]], CBASE, CBASE_STROKE, 1.3);
      }

      const flexWave = this.animating ? (0.5 + 0.5 * Math.sin(this.t * 2.2)) : 1;
      const d26 = 15 * flexWave;
      const d27 = 10 * flexWave;

      if (this.show26()) {
        // 2026 FW mainplane + endplates
        this.qBox(-420, -345, -295, 295, 22 - d26 * 1.1, 38 - d26 * 1.1, C26_FILL, C26, 1.4, [4, 3]);
        const fTilt26 = 34 * (1 - open26 * 0.78);
        this.qPoly([
          [-345, -280, 38], [-290, -280, 38 + fTilt26],
          [-290, 280, 38 + fTilt26], [-345, 280, 38]
        ], C26_FILL, C26, 1.4, [4, 3]);

        // 2026 RW (Z=725 -> 194) + tall SM fairing
        this.qBox(270, 385, -195, 195, 194, 242, C26_FILL, C26, 1.4, [4, 3]);
        this.qBox(270, 385, -11, 11, 194, 298, "rgba(56,189,248,0.12)", C26, 1.2, [4, 3]);
        this.qLabel([330, 195, 194], "2026 RW (Z=725) · 400ms", C26, 14, 18);
      }

      if (this.show27()) {
        // 2027 FW mainplane (stiffer 10mm) + endplates
        this.qBox(-420, -345, -295, 295, 22 - d27 * 1.1, 38 - d27 * 1.1, C27_FILL, C27, 1.9);
        for (const ey of [-295, 295]) {
          this.qPoly([
            [-420, ey, 16], [-295, ey, 16], [-295, ey, 90], [-405, ey, 72]
          ], "rgba(244,63,94,0.18)", C27, 1.5);
        }
        const fTilt27 = 34 * (1 - open27 * 0.78);
        this.qPoly([
          [-345, -280, 38], [-290, -280, 38 + fTilt27],
          [-290, 280, 38 + fTilt27], [-345, 280, 38]
        ], C27_FILL, C27, 1.9);

        // 2027 RW raised +20mm (Z=745 -> 212) + endplates + moving flap
        this.qBox(270, 345, -195, 195, 212, 232, C27_FILL, C27, 1.9);
        const rTilt27 = 42 * (1 - open27 * 0.8);
        this.qPoly([
          [345, -192, 224], [398, -192, 224 + rTilt27],
          [398, 192, 224 + rTilt27], [345, 192, 224]
        ], "rgba(244,63,94,0.32)", C27, 1.9);
        for (const ey of [-195, 195]) {
          this.qPoly([
            [270, ey, 175], [398, ey, 175], [398, ey, 274], [270, ey, 260]
          ], "rgba(244,63,94,0.16)", C27, 1.5);
        }
        // Chamfered SM Fairing (Z=970 -> 284)
        this.qPoly([
          [270, 0, 212], [270, 0, 284], [345, 0, 284], [395, 0, 258], [395, 0, 212]
        ], "rgba(244,63,94,0.28)", C27, 1.7);
        // New RW Pylon Brace (Z=400..590)
        this.qBox(285, 318, -32, 32, 136, 150, "rgba(245,158,11,0.35)", CLOAD, 2.0);
        this.qLabel([305, 34, 143], "New RW Pylon Brace (C3.11.7e)", CLOAD, 16, 4);
        this.qLabel([330, -195, 265], "2027 RW (Z=745) · 300ms", C27, -145, -22);
      }

      this.qArrow([-385, -210, 140], [-385, -210, 44], CLOAD, "1000N Flex: 15→10 mm", [-125, -20]);
      this.qArrow([-385, 210, 140], [-385, 210, 44], CLOAD);

      this.flush3D();
      this.drawMiniAxisTriad();

      // Clean 2D Active Aero Transition timing overlay (bottom-left)
      const ctx = this.ctx;
      const bx = 14, by = this.h - 70, bw = 210, bh = 56;
      ctx.save();
      ctx.fillStyle = "rgba(8, 11, 16, 0.88)";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 7);
      ctx.fill();
      ctx.stroke();

      ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText("ACTIVE AERO TRANSITION", bx + 10, by + 14);

      // 2026 bar
      ctx.fillStyle = C26;
      ctx.fillText("2026 (400ms)", bx + 10, by + 31);
      ctx.fillStyle = "rgba(56,189,248,0.18)";
      ctx.fillRect(bx + 92, by + 23, 106, 9);
      ctx.fillStyle = C26;
      ctx.fillRect(bx + 92, by + 23, Math.round(106 * open26), 9);

      // 2027 bar
      ctx.fillStyle = C27;
      ctx.fillText("2027 (300ms)", bx + 10, by + 47);
      ctx.fillStyle = "rgba(244,63,94,0.18)";
      ctx.fillRect(bx + 92, by + 39, 106, 9);
      ctx.fillStyle = C27;
      ctx.fillRect(bx + 92, by + 39, Math.round(106 * open27), 9);
      ctx.restore();
    }

    // ==================== SCENE 3: EXHAUST EXCLUSION ZONE ====================
    renderExhaustScene() {
      this.begin3D();
      this.qGroundGrid(380, 76, -24);

      // Rear tail fairing / gearbox shroud reference
      this.qBox(-235, 10, -115, 115, 20, 175, CBASE, CBASE_STROKE, 1.2);
      // Exhaust Tailpipe (radius 50 -> 100mm dia, 2.2 deg tail up)
      this.qCylinderX(-250, 14, 0, 118, 46, 2.2, "rgba(203,213,225,0.20)", "#cbd5e1", 20);
      this.qLabel([-230, 0, 180], "Exhaust Tailpipe (⌀90–130mm, 0–2.5°)", "#cbd5e1", -90, -24);

      if (this.show26()) {
        this.qBox(-120, -28, -12, 12, 50, 76, C26_FILL, C26, 1.5, [4, 3]);
        this.qLabel([-80, 18, 55], "2026 Generic Support (No Exclusion Zone)", C26, -110, 26);
      }

      if (this.show27()) {
        // Dedicated Tailpipe Bracket (XR=185..385)
        this.qBox(-175, -18, -16, 16, 42, 74, C27_FILL, C27, 2.0);
        this.qLabel([-115, -20, 44], "2027 Tailpipe Bracket (XR=185..385)", C27, -120, 24);

        // Exhaust Exclusion Zone (XR=385..XDIF=800, dia +20mm)
        const pulse = this.animating ? Math.sin(this.t * 2.8) * 2.2 : 0;
        this.qCylinderX(0, 220, 0, 126, 62 + pulse, 2.2, "rgba(244,63,94,0.18)", C27, 22, [6, 3]);
        this.qArrow([0, 0, 208], [220, 0, 217], CLOAD, "2027 Exclusion Cylinder (+20 mm ⌀)", [-120, -22]);
        this.qLabel([0, 66, 126], "XR = 385", CLOAD, 10, 16);
        this.qLabel([220, 66, 134], "XDIF = 800", CLOAD, 10, 16);
      }

      this.flush3D();
      this.drawMiniAxisTriad();
    }

    // ==================== SCENE 4: 2D YEAR-LABELLED PU & ERS GRAPHS ====================
    renderPUGraphs2D() {
      const ctx = this.ctx;
      const padTop = 52, padBot = 14, padSide = 16, gap = 14;
      const cw = (this.w - padSide * 2 - gap) / 2;
      const ch = (this.h - padTop - padBot - gap) / 2;

      const drawCard = (x, y, w, h, title, subtitle) => {
        ctx.save();
        ctx.fillStyle = "rgba(15, 20, 30, 0.92)";
        ctx.strokeStyle = "#263248";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 8);
        ctx.fill();
        ctx.stroke();

        ctx.font = "700 11.5px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.fillStyle = "#e6edf7";
        ctx.fillText(title, x + 12, y + 18);
        ctx.font = "500 10px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.fillStyle = "#7f92b0";
        ctx.fillText(subtitle, x + 12, y + 31);
        ctx.restore();
      };

      // ---- GRAPH 1 (Top-Left): ICE Fuel Energy Flow vs RPM (C5.2.3 & C5.2.4) ----
      const g1x = padSide, g1y = padTop;
      drawCard(g1x, g1y, cw, ch, "ICE Fuel Energy Flow vs RPM", "C5.2.3 & C5.2.4 · 2026 / 2027 / 2028");
      {
        const px = g1x + 44, py = g1y + 42, pw = cw - 58, ph = ch - 68;
        const rpmMin = 4000, rpmMax = 13500, efMin = 1000, efMax = 3600;
        const mx = (r) => px + ((r - rpmMin) / (rpmMax - rpmMin)) * pw;
        const my = (v) => py + ph - ((v - efMin) / (efMax - efMin)) * ph;

        ctx.save();
        // Grid & axes
        ctx.strokeStyle = "rgba(148,163,184,0.12)";
        ctx.fillStyle = "#6c7c96";
        ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
        [1500, 2500, 3000, 3400].forEach(v => {
          const yy = my(v);
          ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + pw, yy); ctx.stroke();
          ctx.fillText(String(v), px - 34, yy + 3);
        });
        [5000, 8000, 10500, 13000].forEach(r => {
          const xx = mx(r);
          ctx.beginPath(); ctx.moveTo(xx, py); ctx.lineTo(xx, py + ph); ctx.stroke();
          ctx.fillText((r / 1000) + "k", xx - 10, py + ph + 14);
        });

        const plotCurve = (slope, intercept, cap, color, label, dash = []) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.2;
          ctx.setLineDash(dash);
          ctx.beginPath();
          for (let r = rpmMin; r <= rpmMax; r += 250) {
            const val = r < 10500 ? Math.min(cap, slope * r + intercept) : cap;
            const xx = mx(r), yy = my(val);
            r === rpmMin ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy);
          }
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = color;
          ctx.font = "700 10px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.fillText(label, mx(10700), my(cap) - 4);
        };

        if (this.show26()) plotCurve(0.27, 165, 3000, C26, "2026: 3000 MJ/h");
        if (this.show27()) {
          plotCurve(0.284, 168, 3150, C27, "2027: 3150 MJ/h");
          plotCurve(0.306, 187, 3400, C28, "2028: 3400 MJ/h", [5, 3]);
        }
        ctx.restore();
      }

      // ---- GRAPH 2 (Top-Right): ERS-K Power Ceilings & 2027 Propulsion Tiers ----
      const g2x = padSide + cw + gap, g2y = padTop;
      drawCard(g2x, g2y, cw, ch, "ERS-K DC Ceiling & 2027 Propulsion Tiers", "C5.2.7 & C5.2.8 · kW by Year & Mode");
      {
        const px = g2x + 38, py = g2y + 42, pw = cw - 52, ph = ch - 72;
        const maxV = 430;
        const my = (v) => py + ph - (v / maxV) * ph;

        const bars = [];
        if (this.show26()) {
          bars.push({ lbl: "2026", sub: "DC Max", val: 350, c: C26, f: C26_FILL });
        }
        if (this.show27()) {
          bars.push({ lbl: "2027", sub: "DC Max", val: 375, c: C27, f: C27_FILL });
          bars.push({ lbl: "2027", sub: "Overtake", val: 350, c: CLOAD, f: "rgba(245,158,11,0.22)" });
          bars.push({ lbl: "2027", sub: "Normal/Q", val: 300, c: C27, f: "rgba(244,63,94,0.16)" });
          bars.push({ lbl: "2027", sub: "Sector", val: 250, c: C27, f: "rgba(244,63,94,0.11)" });
          bars.push({ lbl: "2028", sub: "DC Max", val: 400, c: C28, f: C28_FILL });
        }

        ctx.save();
        ctx.strokeStyle = "rgba(148,163,184,0.12)";
        ctx.fillStyle = "#6c7c96";
        ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
        [100, 200, 300, 400].forEach(v => {
          const yy = my(v);
          ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + pw, yy); ctx.stroke();
          ctx.fillText(v + "", px - 28, yy + 3);
        });

        const bw = Math.min(44, (pw - 16) / Math.max(1, bars.length) - 8);
        const step = pw / Math.max(1, bars.length);
        bars.forEach((b, i) => {
          const bx = px + step * i + (step - bw) * 0.5;
          const by = my(b.val);
          const bh = py + ph - by;
          ctx.fillStyle = b.f;
          ctx.strokeStyle = b.c;
          ctx.lineWidth = 1.8;
          ctx.fillRect(bx, by, bw, bh);
          ctx.strokeRect(bx, by, bw, bh);

          ctx.fillStyle = b.c;
          ctx.font = "700 10px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.textAlign = "center";
          ctx.fillText(b.val + "kW", bx + bw * 0.5, by - 5);
          ctx.fillStyle = "#cbd5e1";
          ctx.fillText(b.lbl, bx + bw * 0.5, py + ph + 12);
          ctx.fillStyle = "#7f92b0";
          ctx.font = "9px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.fillText(b.sub, bx + bw * 0.5, py + ph + 23);
        });
        ctx.restore();
      }

      // Helper for clean year-labelled progression bar/line charts (Bottom row)
      const drawYearStepChart = (x, y, w, h, title, sub, unit, minV, maxV, pts) => {
        drawCard(x, y, w, h, title, sub);
        const px = x + 44, py = y + 44, pw = w - 64, ph = h - 70;
        const my = (v) => py + ph - ((v - minV) / (maxV - minV)) * ph;

        ctx.save();
        ctx.strokeStyle = "rgba(148,163,184,0.12)";
        ctx.fillStyle = "#6c7c96";
        ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
        const ticks = 4;
        for (let i = 0; i <= ticks; i++) {
          const v = minV + ((maxV - minV) * i) / ticks;
          const yy = my(v);
          ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + pw, yy); ctx.stroke();
          ctx.fillText(v.toFixed(1), px - 34, yy + 3);
        }

        const visible = pts.filter(p => (p.yr === "2026" && this.show26()) || (p.yr !== "2026" && this.show27()));
        const step = pw / Math.max(1, pts.length);
        const bw = Math.min(62, step * 0.52);

        // Connecting trend line across visible points
        if (visible.length > 1) {
          ctx.strokeStyle = "rgba(226,232,240,0.45)";
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          visible.forEach((p, idx) => {
            const gi = pts.indexOf(p);
            const cx = px + step * gi + step * 0.5;
            const cy = my(p.val);
            idx === 0 ? ctx.moveTo(cx, cy) : ctx.lineTo(cx, cy);
          });
          ctx.stroke();
          ctx.setLineDash([]);
        }

        visible.forEach(p => {
          const gi = pts.indexOf(p);
          const cx = px + step * gi + step * 0.5;
          const bx = cx - bw * 0.5;
          const by = my(p.val);
          const bh = py + ph - by;

          ctx.fillStyle = p.f;
          ctx.strokeStyle = p.c;
          ctx.lineWidth = 2;
          ctx.fillRect(bx, by, bw, bh);
          ctx.strokeRect(bx, by, bw, bh);

          ctx.fillStyle = p.c;
          ctx.textAlign = "center";
          ctx.font = "700 11px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.fillText(p.val.toFixed(1) + " " + unit, cx, by - 7);
          ctx.fillStyle = "#e2e8f0";
          ctx.fillText(p.yr, cx, py + ph + 15);
        });
        ctx.restore();
      };

      // ---- GRAPH 3 (Bottom-Left): ES Delta SoC (C5.2.9) ----
      drawYearStepChart(
        padSide, padTop + ch + gap, cw, ch,
        "Energy Store Usable ΔSoC Window",
        "C5.2.9 · Max on-track state-of-charge swing (MJ)",
        "MJ", 3.0, 5.5,
        [
          { yr: "2026", val: 4.0, c: C26, f: C26_FILL },
          { yr: "2027", val: 4.5, c: C27, f: C27_FILL },
          { yr: "2028", val: 5.0, c: C28, f: C28_FILL }
        ]
      );

      // ---- GRAPH 4 (Bottom-Right): Turbo Boost Limit (C5.3.2) ----
      drawYearStepChart(
        padSide + cw + gap, padTop + ch + gap, cw, ch,
        "Turbocharger Max Intake Air Pressure",
        "C5.3.2 · Absolute manifold pressure ceiling (barA)",
        "barA", 4.0, 6.0,
        [
          { yr: "2026", val: 4.8, c: C26, f: C26_FILL },
          { yr: "2027", val: 5.0, c: C27, f: C27_FILL },
          { yr: "2028", val: 5.5, c: C28, f: C28_FILL }
        ]
      );
    }

    // ==================== SCENE 5: CRASH & STRUCTURAL TESTS ====================
    renderCrashScene() {
      this.begin3D();
      this.qGroundGrid(480, 96, -24);

      // Survival Cell monocoque (-140..175)
      this.qBox(-140, 175, -78, 78, 12, 138, CBASE, CBASE_STROKE, 1.4);
      // Roll hoop
      for (const yy of [-22, 22]) {
        this.qPoly([[65, yy, 138], [110, yy, 138], [94, yy * 0.7, 240], [76, yy * 0.7, 240]], "rgba(148,163,184,0.16)", "#cbd5e1", 1.4);
      }

      // Tapered FIS Nosecone (-395..-140)
      const fisFill = this.show27() ? C27_FILL : C26_FILL;
      const fisStroke = this.show27() ? C27 : C26;
      const n0 = [[-395, -28, 34], [-140, -70, 18], [-140, 70, 18], [-395, 28, 34]];
      const n1 = [[-395, -28, 62], [-140, -70, 124], [-140, 70, 124], [-395, 28, 62]];
      this.qPoly(n0, fisFill, fisStroke, 1.6);
      this.qPoly(n1, fisFill, fisStroke, 1.6);
      this.qPoly([n0[0], n0[1], n1[1], n1[0]], fisFill, fisStroke, 1.6);
      this.qPoly([n0[2], n0[3], n1[3], n1[2]], fisFill, fisStroke, 1.6);
      this.qPoly([n0[0], n0[3], n1[3], n1[0]], fisFill, fisStroke, 1.6);

      // Gearbox + RIS (200..405)
      this.qBox(175, 260, -56, 56, 18, 110, CBASE, CBASE_STROKE, 1.2);
      this.qBox(260, 405, -40, 40, 26, 98, "rgba(56,189,248,0.12)", C26, 1.5);

      const pulse = this.animating ? Math.sin(this.t * 2.8) * 12 : 0;

      if (this.show26()) {
        this.qLabel([-360, 40, 66], "2026: 2 FISs · >52.5kN (no cap)", C26, -130, -32);
        this.qLabel([85, 30, 240], "2026 Static Hold: 30s (Roll 10s)", C26, 16, -24);
      }

      if (this.show27()) {
        // FIS Lateral Push-off @ XA = -900
        this.qArrow([-330, -175 - pulse, 52], [-330, -45, 52], CLOAD, "FIS Fail: 52.5–73.5 kN (1 FIS)", [-130, 20]);
        // +12kg Driver Ballast inside cockpit
        this.qBox(-25, 35, -30, 30, 16, 48, "rgba(244,63,94,0.45)", C27, 1.9);
        this.qLabel([5, 0, 50], "+12 kg Driver Ballast (C13.2)", C27, -70, -44);
        // C12.7 Front Floor Structure outside cell
        this.qBox(-182, -145, -24, 24, -14, 14, "rgba(245,158,11,0.35)", CLOAD, 1.9);
        this.qLabel([-165, 24, 0], "C12.7 Outside Survival Cell", CLOAD, -40, 26);
        // Standardized 5s hold
        this.qArrow([85, 0, 315 - pulse * 0.4], [85, 0, 244], C27, "Static Hold: 30s → 5s", [14, -10]);
        // RIS 40kN
        this.qArrow([340, 0, 178], [340, 0, 102], CLOAD, "RIS 40 kN (5s)", [12, -10]);
      }

      this.flush3D();
      this.drawMiniAxisTriad();
    }

    render() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      if (this.sceneId === "floor") this.renderFloorScene();
      else if (this.sceneId === "wings") this.renderWingsScene();
      else if (this.sceneId === "exhaust") this.renderExhaustScene();
      else if (this.sceneId === "pu") this.renderPUGraphs2D();
      else if (this.sceneId === "crash") this.renderCrashScene();
    }

    loop() {
      if (this.animating && SCENES[this.sceneId].is3D) {
        this.t += 0.016;
      }
      this.render();
      requestAnimationFrame(() => this.loop());
    }
  }

  window.F1CADViewer = CADViewer;
})();
