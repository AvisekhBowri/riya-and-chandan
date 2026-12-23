/**
 * Dedicated 60 FPS GPU-Friendly Canvas Environmental VFX Engine
 * Supports:
 * - Flickering brass diya lights & rising embers
 * - Natural drifting flower petals (marigold / jasmine / rose / hibiscus)
 * - Animated water reflection shimmer
 * - Gentle steam over Aiburo Bhaat food
 * - Distant flying birds over Save the Date sunrise
 * - 28 small multi-depth floating sky lanterns with inner flame flicker
 * - Soft golden fireflies
 * Automatically pauses off-screen canvases & honors reduced-motion.
 */
(function () {
  "use strict";

  const REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IS_LOW_END = (navigator.hardwareConcurrency || 4) <= 2;

  class SceneFX {
    constructor(canvas, type) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d", { alpha: true });
      this.type = type;
      this.active = false;
      this.rafId = null;
      this.lastTime = 0;
      this.t = Math.random() * 100;
      this.width = 0;
      this.height = 0;
      this.dpr = Math.min(window.devicePixelRatio || 1, IS_LOW_END ? 1 : 1.75);
      this.items = [];
      this.burstItems = [];
      this.resize();
      this.initItems();
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      this.width = Math.max(1, rect.width || window.innerWidth);
      this.height = Math.max(1, rect.height || window.innerHeight);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    initItems() {
      const w = this.width;
      const h = this.height;
      this.items = [];

      if (this.type === "opening") {
        // Gentle golden embers + occasional petals around brass diyas
        const n = IS_LOW_END ? 10 : 18;
        for (let i = 0; i < n; i++) {
          this.items.push({
            kind: i % 4 === 0 ? "petal" : "ember",
            x: Math.random() * w,
            y: h * (0.35 + Math.random() * 0.65),
            r: 1.4 + Math.random() * 2.4,
            vy: i % 4 === 0 ? 12 + Math.random() * 16 : -(10 + Math.random() * 18),
            vx: (Math.random() - 0.5) * 14,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.35 + Math.random() * 0.55,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 1.4
          });
        }
      } else if (this.type === "petals-morning" || this.type === "haldi") {
        const count = this.type === "haldi" ? (IS_LOW_END ? 12 : 22) : (IS_LOW_END ? 8 : 14);
        const palette =
          this.type === "haldi"
            ? ["#F5B81D", "#FFD147", "#E98E17", "#FFDC73"]
            : ["#FFF6E5", "#F8D5C4", "#F4ABA3", "#FFEAC8"];
        for (let i = 0; i < count; i++) {
          this.items.push({
            x: Math.random() * w,
            y: Math.random() * h,
            rx: 4 + Math.random() * 4.5,
            ry: 2.2 + Math.random() * 2.5,
            vy: 18 + Math.random() * 24,
            swayAmp: 12 + Math.random() * 20,
            swayFreq: 0.6 + Math.random() * 0.8,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 1.8,
            color: palette[i % palette.length],
            alpha: 0.55 + Math.random() * 0.38
          });
        }
      } else if (this.type === "river-golden" || this.type === "sunrise") {
        // Water shimmer glints + soft drifting petals + distant birds for sunrise
        const glints = IS_LOW_END ? 18 : 30;
        for (let i = 0; i < glints; i++) {
          this.items.push({
            kind: "glint",
            x: Math.random() * w,
            y: h * (this.type === "sunrise" ? 0.72 + Math.random() * 0.25 : 0.60 + Math.random() * 0.35),
            len: 14 + Math.random() * 42,
            phase: Math.random() * Math.PI * 2,
            speed: 0.8 + Math.random() * 1.5,
            alpha: 0.14 + Math.random() * 0.28
          });
        }
        const petals = this.type === "sunrise" ? 6 : 9;
        for (let i = 0; i < petals; i++) {
          this.items.push({
            kind: "petal",
            x: Math.random() * w,
            y: Math.random() * h * 0.85,
            rx: 3.5 + Math.random() * 3,
            ry: 2 + Math.random() * 1.8,
            vy: 12 + Math.random() * 15,
            vx: 8 + Math.random() * 10,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 1.2,
            color: i % 2 === 0 ? "#F7C5A8" : "#FFF2DC",
            alpha: 0.5 + Math.random() * 0.35
          });
        }
        if (this.type === "sunrise") {
          for (let i = 0; i < 6; i++) {
            this.items.push({
              kind: "bird",
              x: -30 - Math.random() * w * 0.7,
              y: h * (0.28 + Math.random() * 0.26),
              size: 4 + Math.random() * 3.5,
              vx: 14 + Math.random() * 12,
              phase: Math.random() * Math.PI * 2
            });
          }
        }
      } else if (this.type === "steam") {
        // Gentle rising steam above Aiburo Bhaat banana-leaf feast
        const count = IS_LOW_END ? 8 : 14;
        for (let i = 0; i < count; i++) {
          this.items.push({
            x: w * (0.42 + Math.random() * 0.26),
            y: h * (0.76 + Math.random() * 0.14),
            r: 10 + Math.random() * 18,
            vy: -(12 + Math.random() * 14),
            phase: Math.random() * Math.PI * 2,
            life: Math.random()
          });
        }
      } else if (this.type === "fire") {
        // Sacred Homa fire glow embers + delicate rose/jasmine petals
        const count = IS_LOW_END ? 12 : 22;
        for (let i = 0; i < count; i++) {
          this.items.push({
            kind: i % 3 === 0 ? "petal" : "ember",
            x: i % 3 === 0 ? Math.random() * w : w * (0.34 + Math.random() * 0.24),
            y: i % 3 === 0 ? Math.random() * h * 0.6 : h * (0.68 + Math.random() * 0.2),
            r: 1.3 + Math.random() * 2.2,
            vy: i % 3 === 0 ? 15 + Math.random() * 18 : -(18 + Math.random() * 26),
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 1.6,
            color: i % 2 === 0 ? "#D8423A" : "#FFF3DA"
          });
        }
      } else if (this.type === "shubho-drishti") {
        // Warm golden bokeh dust motes inside mandap
        const n = IS_LOW_END ? 10 : 18;
        for (let i = 0; i < n; i++) {
          this.items.push({
            kind: "mote",
            x: Math.random() * w,
            y: Math.random() * h,
            r: 1.2 + Math.random() * 2.6,
            vy: -(5 + Math.random() * 9),
            phase: Math.random() * Math.PI * 2,
            alpha: 0.25 + Math.random() * 0.45
          });
        }
      } else if (this.type === "lanterns-night" || this.type === "lanterns-farewell") {
        // 28 small multi-depth sky lanterns distributed naturally in the sky
        // Never oversized! Kept small & atmospheric so faces & text remain clear.
        const lanternCount = IS_LOW_END ? 18 : 28;
        const maxLanternY = this.type === "lanterns-night" ? 0.56 : 0.66;
        for (let i = 0; i < lanternCount; i++) {
          const depth = Math.random(); // 0 = far tiny blurry, 1 = nearer small crisp
          const scale = 0.42 + depth * 0.78;
          this.items.push({
            kind: "lantern",
            x: Math.random() * w,
            y: Math.random() * h * maxLanternY + h * 0.02,
            depth,
            w: 6.5 * scale,
            h: 9.2 * scale,
            vy: -(5.5 + depth * 11.5),
            swayAmp: 6 + depth * 12,
            swayFreq: 0.35 + Math.random() * 0.45,
            phase: Math.random() * Math.PI * 2,
            flickerFreq: 3.2 + Math.random() * 3.5,
            alpha: 0.38 + depth * 0.55
          });
        }
        // Subtle glowing fireflies near lower foliage/water
        const flies = IS_LOW_END ? 8 : 16;
        for (let i = 0; i < flies; i++) {
          this.items.push({
            kind: "firefly",
            x: Math.random() * w,
            y: h * (0.58 + Math.random() * 0.38),
            r: 1.1 + Math.random() * 1.4,
            phase: Math.random() * Math.PI * 2,
            vx: (Math.random() - 0.5) * 10,
            vy: (Math.random() - 0.5) * 8
          });
        }
        // Water shimmer glints
        const glints = IS_LOW_END ? 14 : 24;
        for (let i = 0; i < glints; i++) {
          this.items.push({
            kind: "glint",
            x: Math.random() * w,
            y: h * (0.72 + Math.random() * 0.22),
            len: 12 + Math.random() * 36,
            phase: Math.random() * Math.PI * 2,
            speed: 0.7 + Math.random() * 1.3,
            alpha: 0.14 + Math.random() * 0.26
          });
        }
      }
    }

    triggerPetalBurst(count = 26) {
      if (REDUCED_MOTION) return;
      const w = this.width;
      const colors = ["#FFF3DE", "#FFD6B0", "#D94A40", "#F7B955"];
      for (let i = 0; i < count; i++) {
        this.burstItems.push({
          x: w * (0.12 + Math.random() * 0.76),
          y: -15 - Math.random() * 120,
          rx: 4 + Math.random() * 4.5,
          ry: 2.2 + Math.random() * 2.5,
          vy: 36 + Math.random() * 44,
          swayAmp: 16 + Math.random() * 24,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 2.4,
          color: colors[i % colors.length],
          alpha: 0.85
        });
      }
    }

    start() {
      if (this.active || REDUCED_MOTION) return;
      this.active = true;
      this.lastTime = performance.now();
      const loop = (now) => {
        if (!this.active) return;
        const dt = Math.min(0.05, (now - this.lastTime) / 1000);
        this.lastTime = now;
        this.t += dt;
        this.draw(dt);
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    stop() {
      this.active = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    drawPetal(ctx, p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawLantern(ctx, l) {
      const flicker = 0.86 + 0.14 * Math.sin(this.t * l.flickerFreq + l.phase);
      // Natural fade near very top edge
      const topFade = Math.min(1, Math.max(0, l.y / (this.height * 0.14)));
      const bottomFade = Math.min(1, Math.max(0, (this.height * 0.68 - l.y) / (this.height * 0.12)));
      const alpha = l.alpha * topFade * bottomFade * flicker;
      if (alpha <= 0.01) return;

      const x = l.x + Math.sin(this.t * l.swayFreq + l.phase) * l.swayAmp;
      const y = l.y;

      ctx.save();
      ctx.translate(x, y);

      // Soft outer warm halo
      const haloR = l.h * 2.15;
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, haloR);
      grad.addColorStop(0, `rgba(255, 195, 92, ${alpha * 0.42})`);
      grad.addColorStop(0.45, `rgba(235, 130, 40, ${alpha * 0.15})`);
      grad.addColorStop(1, "rgba(235, 130, 40, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Tiny trapezoidal sky lantern body
      ctx.globalAlpha = alpha;
      const bodyGrad = ctx.createLinearGradient(0, -l.h / 2, 0, l.h / 2);
      bodyGrad.addColorStop(0, "#D96A22");
      bodyGrad.addColorStop(0.55, "#F6A83B");
      bodyGrad.addColorStop(1, "#FFF2B2");
      ctx.fillStyle = bodyGrad;

      const tw = l.w * 0.56;
      const bw = l.w * 0.36;
      ctx.beginPath();
      ctx.moveTo(-tw, -l.h / 2);
      ctx.quadraticCurveTo(0, -l.h * 0.62, tw, -l.h / 2);
      ctx.lineTo(bw, l.h / 2);
      ctx.lineTo(-bw, l.h / 2);
      ctx.closePath();
      ctx.fill();

      // Inner bright core flame dot
      ctx.fillStyle = `rgba(255, 250, 224, ${0.9 * flicker})`;
      ctx.beginPath();
      ctx.arc(0, l.h * 0.25, Math.max(1, l.w * 0.16), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    draw(dt) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle glowing pulse for opening brass diyas & sacred homa fire
      if (this.type === "opening") {
        const flick = 0.88 + 0.12 * Math.sin(this.t * 6.5) * Math.cos(this.t * 3.1);
        const diyaPts = [
          [0.145, 0.80],
          [0.855, 0.80],
          [0.09, 0.90],
          [0.91, 0.90],
          [0.50, 0.66]
        ];
        diyaPts.forEach(([px, py], idx) => {
          const f = flick * (0.9 + 0.1 * Math.sin(this.t * 5 + idx * 2));
          const r = idx === 4 ? w * 0.26 : w * 0.14;
          const g = ctx.createRadialGradient(w * px, h * py, 0, w * px, h * py, r);
          g.addColorStop(0, `rgba(255, 198, 92, ${0.18 * f})`);
          g.addColorStop(1, "rgba(255, 160, 40, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(w * px, h * py, r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (this.type === "fire") {
        const flick = 0.85 + 0.15 * Math.sin(this.t * 8.2);
        const fx = w * 0.43;
        const fy = h * 0.78;
        const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, w * 0.28);
        g.addColorStop(0, `rgba(255, 190, 75, ${0.26 * flick})`);
        g.addColorStop(0.5, `rgba(220, 95, 30, ${0.10 * flick})`);
        g.addColorStop(1, "rgba(220, 95, 30, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(fx, fy, w * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of this.items) {
        if (p.kind === "lantern") {
          p.y += p.vy * dt;
          if (p.y < -25) {
            p.y = h * (this.type === "lanterns-night" ? 0.56 : 0.65) + Math.random() * 20;
            p.x = Math.random() * w;
          }
          this.drawLantern(ctx, p);
        } else if (p.kind === "firefly") {
          p.x += p.vx * dt;
          p.y += p.vy * dt + Math.sin(this.t * 1.4 + p.phase) * 0.2;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < h * 0.55 || p.y > h * 0.96) p.vy *= -1;
          const a = 0.2 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(this.t * 2.4 + p.phase), 2);
          ctx.save();
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
          g.addColorStop(0, `rgba(255, 224, 120, ${a})`);
          g.addColorStop(1, "rgba(255, 180, 50, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === "glint") {
          const a = p.alpha * (0.35 + 0.65 * Math.sin(this.t * p.speed + p.phase) ** 2);
          const gx = p.x + Math.sin(this.t * 0.6 + p.phase) * 8;
          ctx.save();
          ctx.fillStyle =
            this.type === "lanterns-night" || this.type === "lanterns-farewell"
              ? `rgba(255, 214, 130, ${a})`
              : `rgba(255, 240, 195, ${a})`;
          ctx.beginPath();
          ctx.ellipse(gx, p.y, p.len * 0.5, 1.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === "bird") {
          p.x += p.vx * dt;
          if (p.x > w + 35) {
            p.x = -35;
            p.y = h * (0.28 + Math.random() * 0.25);
          }
          const wing = Math.sin(this.t * 5.2 + p.phase) * p.size * 0.65;
          ctx.save();
          ctx.strokeStyle = "rgba(92, 56, 42, 0.52)";
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(p.x - p.size, p.y - wing);
          ctx.quadraticCurveTo(p.x - p.size * 0.4, p.y - p.size * 0.3, p.x, p.y);
          ctx.quadraticCurveTo(p.x + p.size * 0.4, p.y - p.size * 0.3, p.x + p.size, p.y - wing);
          ctx.stroke();
          ctx.restore();
        } else if (this.type === "steam") {
          p.life += dt * 0.16;
          if (p.life >= 1) {
            p.life = 0;
            p.x = w * (0.42 + Math.random() * 0.26);
            p.y = h * (0.76 + Math.random() * 0.08);
          }
          const sy = p.y + p.life * -h * 0.18;
          const sx = p.x + Math.sin(this.t * 1.1 + p.phase) * 14;
          const sr = p.r * (0.8 + p.life * 1.1);
          const a = Math.sin(p.life * Math.PI) * 0.11;
          const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
          g.addColorStop(0, `rgba(255, 248, 232, ${a})`);
          g.addColorStop(1, "rgba(255, 248, 232, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "ember" || p.kind === "mote") {
          p.y += p.vy * dt;
          p.x += Math.sin(this.t * 1.1 + p.phase) * 8 * dt;
          if (p.y < h * 0.12) {
            p.y = this.type === "fire" ? h * 0.85 : h * 0.96;
            p.x = this.type === "fire" ? w * (0.34 + Math.random() * 0.24) : Math.random() * w;
          }
          const a = (p.alpha || 0.7) * (0.45 + 0.55 * Math.sin(this.t * 2.5 + p.phase));
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.5);
          g.addColorStop(0, `rgba(255, 224, 145, ${a})`);
          g.addColorStop(1, "rgba(255, 160, 50, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Falling petal
          p.y += p.vy * dt;
          p.x += (p.vx || Math.sin(this.t * (p.swayFreq || 0.8) + p.phase) * (p.swayAmp || 16)) * dt;
          p.rot += (p.vr || 1) * dt;
          if (p.y > h + 18 || p.x > w + 25) {
            p.y = -18;
            p.x = Math.random() * w;
          }
          this.drawPetal(ctx, p);
        }
      }

      // Draw triggered petal burst (e.g. Shubho Drishti reveal)
      for (let i = this.burstItems.length - 1; i >= 0; i--) {
        const b = this.burstItems[i];
        b.y += b.vy * dt;
        b.x += Math.sin(this.t * 1.4 + b.phase) * b.swayAmp * dt;
        b.rot += b.vr * dt;
        if (b.y > h + 20) {
          this.burstItems.splice(i, 1);
          continue;
        }
        b.alpha = Math.min(0.88, Math.max(0, (h - b.y) / (h * 0.35)));
        this.drawPetal(ctx, b);
      }
    }
  }

  window.initSceneFX = function () {
    const instances = new Map();
    const canvases = document.querySelectorAll("canvas.fx-layer[data-fx]");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const fx = instances.get(entry.target);
          if (!fx) return;
          if (entry.isIntersecting) fx.start();
          else fx.stop();
        });
      },
      { threshold: 0.05 }
    );

    canvases.forEach((c) => {
      const fx = new SceneFX(c, c.dataset.fx);
      instances.set(c, fx);
      io.observe(c);
    });

    let rTimer;
    window.addEventListener("resize", () => {
      clearTimeout(rTimer);
      rTimer = setTimeout(() => {
        instances.forEach((fx) => {
          fx.resize();
          fx.initItems();
        });
      }, 150);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        instances.forEach((fx) => fx.stop());
      } else {
        instances.forEach((fx, el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom > 0 && r.top < window.innerHeight) fx.start();
        });
      }
    });

    return {
      burst(sceneId, count = 28) {
        const el = document.querySelector(`#${sceneId} canvas.fx-layer`);
        if (el && instances.has(el)) instances.get(el).triggerPetalBurst(count);
      }
    };
  };
})();
