/**
 * Riya weds Chandan — Cinematic Motion, Parallax, Audio & Interactivity Engine
 * Uses GSAP 3 + ScrollTrigger + Canvas FX + Independent Audio + Auto-Playback
 */
(function () {
  "use strict";

  const DATA = window.WEDDING_DATA;
  const REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ambient theatre tint per scene colour mood
  const SCENE_MOODS = {
    scene02: "rgba(222, 178, 134, 0.28)",
    scene03: "rgba(206, 132, 92, 0.36)",
    scene04: "rgba(224, 152, 118, 0.32)",
    scene05: "rgba(135, 38, 42, 0.48)",
    event01: "rgba(233, 170, 35, 0.34)",
    event02: "rgba(184, 92, 56, 0.36)",
    event03: "rgba(163, 33, 36, 0.42)",
    event04: "rgba(13, 29, 56, 0.58)",
    scene15: "rgba(13, 29, 56, 0.65)",
    scene16: "rgba(195, 168, 128, 0.24)",
    scene17: "rgba(196, 165, 118, 0.28)",
    scene18: "rgba(10, 26, 54, 0.7)"
  };

  /* ------------------------------------------------------------------------
     1. INDEPENDENT AUDIO CONTROLLER (seamless loop, tab visibility pause)
     ------------------------------------------------------------------------ */
  const audio = document.getElementById("bgAudio");
  const musicBtn = document.getElementById("musicToggleBtn");
  const musicBtnFarewell = document.getElementById("farewellMusicBtn");
  let userMuted = false;
  let audioStarted = false;

  if (audio && DATA.audio) {
    audio.volume = DATA.audio.volume || 0.72;
    audio.loop = true;
  }

  function updateMusicUI(playing) {
    const label = playing ? "Pause music" : "Play music";
    [musicBtn, musicBtnFarewell].forEach((b) => {
      if (!b) return;
      b.setAttribute("aria-label", label);
      b.classList.toggle("paused-state", !playing);
      if (b === musicBtnFarewell) {
        b.textContent = playing ? "Pause Music" : "Play Music";
      } else {
        b.innerHTML = playing
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><line x1="3" y1="3" x2="21" y2="21"/></svg>';
      }
    });
  }

  function playMusic() {
    if (!audio || userMuted) return;
    audioStarted = true;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => updateMusicUI(true)).catch(() => updateMusicUI(false));
    } else {
      updateMusicUI(true);
    }
  }

  function toggleMusic() {
    if (!audio) return;
    if (audio.paused) {
      userMuted = false;
      playMusic();
    } else {
      userMuted = true;
      audio.pause();
      updateMusicUI(false);
    }
  }

  if (musicBtn) musicBtn.addEventListener("click", toggleMusic);
  if (musicBtnFarewell) musicBtnFarewell.addEventListener("click", toggleMusic);

  document.addEventListener("visibilitychange", () => {
    if (!audio || !audioStarted) return;
    if (document.hidden) {
      audio.pause();
    } else if (!userMuted) {
      audio.play().catch(() => {});
    }
  });

  /* ------------------------------------------------------------------------
     2. INITIALIZE CANVAS VFX ENGINE
     ------------------------------------------------------------------------ */
  const fxController = window.initSceneFX ? window.initSceneFX() : { burst() {} };

  /* ------------------------------------------------------------------------
     3. OPENING SEQUENCE & SPLIT NAMASKAR HANDS CURTAIN REVEAL
     ------------------------------------------------------------------------ */
  const openingGate = document.getElementById("openingGate");
  const openBtn = document.getElementById("tapToOpenBtn");
  const curtain = document.getElementById("namaskarCurtain");
  const curtainL = document.getElementById("curtainLeft");
  const curtainR = document.getElementById("curtainRight");
  const floatingControls = document.getElementById("floatingControls");
  let invitationOpened = false;

  // Staggered opening entrance
  if (window.gsap && !REDUCED_MOTION) {
    gsap.from(".opening-bn, .opening-names, .opening-date, .opening-btn", {
      opacity: 0,
      y: 18,
      duration: 1.05,
      stagger: 0.28,
      ease: "power3.out",
      delay: 0.25
    });
    // Gentle camera push-in on opening Rajbari doors
    gsap.to("#openingGate .layer-bg", {
      scale: 1.06,
      duration: 9,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }

  function openInvitation() {
    if (invitationOpened) return;
    invitationOpened = true;
    playMusic();

    if (REDUCED_MOTION || !window.gsap) {
      openingGate.style.display = "none";
      document.body.classList.remove("gate-locked");
      floatingControls.classList.add("visible");
      return;
    }

    // Dramatically cross into painted Namaskar hands, then part LEFT & RIGHT outward!
    const tl = gsap.timeline({
      onComplete() {
        openingGate.style.display = "none";
        curtain.style.display = "none";
        document.body.classList.remove("gate-locked");
        floatingControls.classList.add("visible");
        ScrollTrigger.refresh();
        startAutoplay();
      }
    });

    tl.set(curtain, { opacity: 0, display: "flex" })
      .to(".opening-content", { opacity: 0, y: -16, duration: 0.45, ease: "power2.in" })
      .to("#openingGate .layer-bg", { scale: 1.12, duration: 0.9, ease: "power2.inOut" }, "<")
      .to(curtain, { opacity: 1, duration: 0.65, ease: "power2.out" }, "-=0.4")
      .set(openingGate, { opacity: 0 })
      .to({}, { duration: 0.35 })
      .to(curtainL, { xPercent: -102, rotation: -3, opacity: 0.3, duration: 1.55, ease: "power3.inOut" }, "part")
      .to(curtainR, { xPercent: 102, rotation: 3, opacity: 0.3, duration: 1.55, ease: "power3.inOut" }, "part")
      .to(curtain, { opacity: 0, duration: 0.45, ease: "power2.out" }, "-=0.35")
      .from("#scene02 .reveal-item", { opacity: 0, y: 20, duration: 0.9, stagger: 0.16, ease: "power3.out" }, "-=0.95");
  }

  if (openBtn) openBtn.addEventListener("click", openInvitation);

  /* ------------------------------------------------------------------------
     4. REAL MULTILAYER PARALLAX + CONTINUOUS GOLDEN ALPONA THREAD
     ------------------------------------------------------------------------ */
  if (window.gsap && window.ScrollTrigger && !REDUCED_MOTION) {
    gsap.registerPlugin(ScrollTrigger);

    // Continuous golden ornamental scroll thread SVG draw
    const threadPath = document.getElementById("goldenThreadPath");
    if (threadPath && threadPath.getTotalLength) {
      const len = threadPath.getTotalLength();
      threadPath.style.strokeDasharray = `${len}`;
      threadPath.style.strokeDashoffset = `${len}`;
      gsap.to(threadPath, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".cinema-shell",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8
        }
      });
    }

    // Apply genuine depth-speed parallax per layer inside every scene!
    document.querySelectorAll(".scene[data-parallax]").forEach((scene) => {
      const bg = scene.querySelector(".layer-bg");
      const fgTop = scene.querySelector(".layer-fg-top");
      const fx = scene.querySelector("canvas.fx-layer");
      const content = scene.querySelector(".scene-content");

      if (bg) {
        gsap.fromTo(
          bg,
          { yPercent: -4.5 },
          {
            yPercent: 4.5,
            ease: "none",
            scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: true }
          }
        );
        // Subtle living idle breathing camera drift even when not scrolling!
        gsap.to(bg, {
          scale: 1.032,
          x: scene.id === "scene03" ? 4 : -2,
          duration: 11 + Math.random() * 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }

      if (fgTop) {
        gsap.fromTo(
          fgTop,
          { yPercent: -10 },
          {
            yPercent: 18,
            ease: "none",
            scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: true }
          }
        );
        // Gentle floral sway
        gsap.to(fgTop, {
          rotation: 0.8,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }

      if (fx) {
        gsap.fromTo(
          fx,
          { yPercent: -5 },
          {
            yPercent: 9,
            ease: "none",
            scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: true }
          }
        );
      }

      if (content && scene.id !== "scene02" && scene.id !== "scene16" && scene.id !== "scene17") {
        const items = content.querySelectorAll(".reveal-item");
        if (items.length) {
          gsap.from(items, {
            opacity: 0,
            y: 22,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: scene,
              start: "top 68%",
              once: true
            }
          });
        }
      }
    });

    // Family letter subtle parchment reveal
    gsap.from("#scene16 .letter-inner", {
      opacity: 0,
      y: 26,
      scale: 0.985,
      duration: 1.05,
      ease: "power3.out",
      scrollTrigger: { trigger: "#scene16", start: "top 72%", once: true }
    });
  }

  // Update desktop theatre glow mood dynamically per active scene
  const moodObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && SCENE_MOODS[entry.target.id]) {
          document.body.style.setProperty("--ambient-tint", SCENE_MOODS[entry.target.id]);
        }
      });
    },
    { threshold: 0.45 }
  );
  document.querySelectorAll(".scene").forEach((s) => moodObserver.observe(s));

  /* ------------------------------------------------------------------------
     5. SIGNATURE SHUBHO DRISHTI — BRIDE-ONLY BETEL LEAF REVEAL
     ------------------------------------------------------------------------ */
  const leafWrap = document.getElementById("betelLeafWrap");
  const shubhoTapBtn = document.getElementById("shubhoTapBtn");
  const shubhoReplayBtn = document.getElementById("shubhoReplayBtn");
  const shubhoSkipBtn = document.getElementById("shubhoSkipBtn");
  const shubhoRevealed = document.getElementById("shubhoRevealedText");
  const shubhoPrompt = document.getElementById("shubhoPrompt");
  const shubhoGlow = document.getElementById("shubhoGlow");
  let shubhoDone = false;

  function revealShubhoDrishti(instant = false) {
    if (shubhoDone && !instant) return;
    shubhoDone = true;
    leafWrap.classList.add("revealed");

    if (instant || REDUCED_MOTION || !window.gsap) {
      leafWrap.style.transform = "translate3d(-8%, 54%, 0) rotate(-14deg) scale(0.92)";
      leafWrap.style.opacity = "0";
      shubhoPrompt.style.opacity = "0";
      shubhoPrompt.style.pointerEvents = "none";
      shubhoRevealed.style.opacity = "1";
      shubhoRevealed.style.transform = "translateY(0)";
      shubhoRevealed.style.pointerEvents = "auto";
      shubhoGlow.style.opacity = "0.75";
      return;
    }

    fxController.burst("scene05", 30);

    const tl = gsap.timeline();
    tl.to(shubhoPrompt, { opacity: 0, y: -6, duration: 0.3, ease: "power2.out", onComplete: () => (shubhoPrompt.style.pointerEvents = "none") })
      // Gentle cinematic push-in toward the couple
      .to("#scene05 .layer-bg", { scale: 1.075, duration: 2.1, ease: "power2.inOut" }, 0)
      // Bride gently tilts & lowers ONLY her decorated betel leaf downward naturally
      .to(
        leafWrap,
        {
          xPercent: -6,
          yPercent: 28,
          rotation: -8,
          duration: 1.15,
          ease: "power2.inOut"
        },
        0.15
      )
      .to(
        leafWrap,
        {
          xPercent: -12,
          yPercent: 86,
          rotation: -18,
          scale: 0.9,
          opacity: 0,
          duration: 1.1,
          ease: "power2.in"
        },
        1.05
      )
      // Warm sacred light blooms around their exchange of glances
      .to(shubhoGlow, { opacity: 0.85, duration: 1.3, ease: "power2.out" }, 0.6)
      // Wedding date fades in naturally inside the upper mandap space
      .to(
        shubhoRevealed,
        { opacity: 1, y: 0, duration: 0.95, ease: "power3.out", onStart: () => (shubhoRevealed.style.pointerEvents = "auto") },
        1.45
      );
  }

  function resetShubhoDrishti() {
    shubhoDone = false;
    leafWrap.classList.remove("revealed");
    if (window.gsap) {
      gsap.killTweensOf([leafWrap, "#scene05 .layer-bg", shubhoGlow, shubhoRevealed, shubhoPrompt]);
      gsap.to(leafWrap, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.7, ease: "power2.out" });
      gsap.to("#scene05 .layer-bg", { scale: 1, duration: 0.7, ease: "power2.out" });
      gsap.to(shubhoGlow, { opacity: 0, duration: 0.5 });
      gsap.to(shubhoRevealed, { opacity: 0, y: 12, duration: 0.4, onComplete: () => (shubhoRevealed.style.pointerEvents = "none") });
      gsap.to(shubhoPrompt, { opacity: 1, y: 0, duration: 0.5, onStart: () => (shubhoPrompt.style.pointerEvents = "auto") });
    } else {
      leafWrap.style.transform = "";
      leafWrap.style.opacity = "1";
    }
  }

  if (leafWrap) leafWrap.addEventListener("click", () => revealShubhoDrishti(false));
  if (shubhoTapBtn) shubhoTapBtn.addEventListener("click", () => revealShubhoDrishti(false));
  if (shubhoSkipBtn) shubhoSkipBtn.addEventListener("click", () => revealShubhoDrishti(true));
  if (shubhoReplayBtn) shubhoReplayBtn.addEventListener("click", resetShubhoDrishti);

  /* ------------------------------------------------------------------------
     6. GRAND RECEPTION CINEMATIC PULLBACK & REPLAY
     ------------------------------------------------------------------------ */
  const receptionReplayBtn = document.getElementById("receptionReplayBtn");
  function playReceptionPullback() {
    if (!window.gsap || REDUCED_MOTION) return;
    gsap.fromTo(
      "#scene15 .layer-bg",
      { scale: 1.13, yPercent: 2 },
      { scale: 1.0, yPercent: 0, duration: 4.5, ease: "power2.out" }
    );
    gsap.fromTo(
      "#scene15 .reveal-item",
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 1.05, stagger: 0.16, ease: "power3.out", delay: 0.35 }
    );
    fxController.burst("scene15", 16);
  }
  if (receptionReplayBtn) receptionReplayBtn.addEventListener("click", playReceptionPullback);

  /* ------------------------------------------------------------------------
     7. AUTO-PLAYBACK FILM ENGINE (Instant manual interruption + Resume!)
     ------------------------------------------------------------------------ */
  const autoplaySequence = [
    "scene02",
    "scene03",
    "scene04",
    "scene05", // pauses here for interaction
    "event01",
    "event02",
    "event03",
    "event04",
    "scene15",
    "scene16", // manual reading
    "scene17", // manual reading
    "scene18"
  ];
  const autoplayToggleBtn = document.getElementById("autoplayToggleBtn");
  const resumePill = document.getElementById("resumePill");
  let isAutoplaying = false;
  let autoplayTimer = null;
  let currentAutoIdx = 0;

  function setAutoplayUI(playing) {
    if (autoplayToggleBtn) {
      autoplayToggleBtn.setAttribute("aria-label", playing ? "Pause journey" : "Resume journey");
      autoplayToggleBtn.classList.toggle("paused-state", !playing);
      autoplayToggleBtn.innerHTML = playing
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.5v13l11-6.5z"/></svg>';
    }
    if (resumePill) {
      resumePill.classList.toggle("visible", !playing && invitationOpened);
    }
  }

  function stopAutoplay() {
    if (!isAutoplaying) return;
    isAutoplaying = false;
    clearTimeout(autoplayTimer);
    setAutoplayUI(false);
  }

  function detectCurrentSceneIndex() {
    const mid = window.innerHeight * 0.45;
    let best = 0;
    let bestDist = Infinity;
    autoplaySequence.forEach((id, idx) => {
      const el = document.getElementById(id);
      if (!el) return;
      const d = Math.abs(el.getBoundingClientRect().top - mid * 0.25);
      if (d < bestDist) {
        bestDist = d;
        best = idx;
      }
    });
    return best;
  }

  function scheduleNextAutoStep() {
    clearTimeout(autoplayTimer);
    if (!isAutoplaying) return;
    const id = autoplaySequence[currentAutoIdx];
    const dur = DATA.autoplayDurations[id];
    if (!dur) {
      // Stop gently at interactive / reading scenes
      stopAutoplay();
      return;
    }
    autoplayTimer = setTimeout(() => {
      if (!isAutoplaying) return;
      currentAutoIdx++;
      if (currentAutoIdx >= autoplaySequence.length) {
        stopAutoplay();
        return;
      }
      const nextEl = document.getElementById(autoplaySequence[currentAutoIdx]);
      if (nextEl) {
        isProgrammaticScroll = true;
        nextEl.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => (isProgrammaticScroll = false), 1100);
      }
      scheduleNextAutoStep();
    }, dur * 1000);
  }

  let isProgrammaticScroll = false;

  function startAutoplay() {
    if (REDUCED_MOTION) return;
    isAutoplaying = true;
    currentAutoIdx = detectCurrentSceneIndex();
    setAutoplayUI(true);
    scheduleNextAutoStep();
  }

  if (autoplayToggleBtn) {
    autoplayToggleBtn.addEventListener("click", () => {
      if (isAutoplaying) stopAutoplay();
      else startAutoplay();
    });
  }
  if (resumePill) {
    resumePill.addEventListener("click", () => {
      startAutoplay();
    });
  }

  // Stop autoplay IMMEDIATELY on manual wheel, touch, or scroll key!
  ["wheel", "touchstart", "pointerdown"].forEach((evt) => {
    window.addEventListener(
      evt,
      (e) => {
        if (isAutoplaying && !e.target.closest("#autoplayToggleBtn, #resumePill")) {
          stopAutoplay();
        }
      },
      { passive: true }
    );
  });

  /* ------------------------------------------------------------------------
     8. LIVE COUNTDOWN (2027-02-22T00:00:00+05:30)
     ------------------------------------------------------------------------ */
  const cdContainer = document.getElementById("countdownMount");
  const targetMs = new Date(DATA.meta.countdownTargetISO).getTime();

  function renderCountdown() {
    if (!cdContainer) return;
    const now = Date.now();
    const diff = targetMs - now;
    const dayMs = 24 * 60 * 60 * 1000;

    if (diff <= 0 && diff > -dayMs) {
      cdContainer.innerHTML = '<div class="countdown-status">Today we celebrate our wedding!</div>';
      return;
    }
    if (diff <= -dayMs) {
      cdContainer.innerHTML = '<div class="countdown-status">With gratitude for your blessings</div>';
      return;
    }

    const days = Math.floor(diff / dayMs);
    const hrs = Math.floor((diff % dayMs) / (60 * 60 * 1000));
    const mins = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
    const secs = Math.floor((diff % (60 * 1000)) / 1000);
    const pad = (n) => String(n).padStart(2, "0");

    cdContainer.innerHTML = `
      <div class="countdown-row" aria-label="Countdown to wedding day">
        <div class="cd-unit"><span class="cd-num">${days}</span><span class="cd-label">Days</span></div>
        <span class="cd-sep" aria-hidden="true">·</span>
        <div class="cd-unit"><span class="cd-num">${pad(hrs)}</span><span class="cd-label">Hours</span></div>
        <span class="cd-sep" aria-hidden="true">·</span>
        <div class="cd-unit"><span class="cd-num">${pad(mins)}</span><span class="cd-label">Minutes</span></div>
        <span class="cd-sep" aria-hidden="true">·</span>
        <div class="cd-unit"><span class="cd-num">${pad(secs)}</span><span class="cd-label">Seconds</span></div>
      </div>`;
  }
  renderCountdown();
  setInterval(renderCountdown, 1000);

  /* ------------------------------------------------------------------------
     9. EXPANDABLE DETAILS, LAZY MAPS, COPY ADDRESS, NAV & REPLAY
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-toggle-panel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.togglePanel);
      if (!target) return;
      const open = target.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? btn.dataset.labelClose : btn.dataset.labelOpen;
    });
  });

  // Lazy-load Google Map iframes when scrolled near Venue section (or on click)
  function loadMap(wrap) {
    if (!wrap || wrap.dataset.loaded === "1") return;
    wrap.dataset.loaded = "1";
    const iframe = document.createElement("iframe");
    iframe.src = wrap.dataset.embed;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.title = wrap.dataset.title || "Venue Map";
    iframe.setAttribute("allowfullscreen", "");
    wrap.innerHTML = "";
    wrap.appendChild(iframe);
  }

  const mapIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadMap(entry.target);
          mapIO.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "200px 0px" }
  );
  document.querySelectorAll(".map-frame-wrap[data-embed]").forEach((w) => {
    mapIO.observe(w);
    const b = w.querySelector("[data-load-map]");
    if (b) b.addEventListener("click", () => loadMap(w));
  });

  // Copy Address with toast feedback
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.querySelectorAll("[data-copy-address]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const txt = btn.dataset.copyAddress;
      try {
        await navigator.clipboard.writeText(txt);
        showToast("Address copied");
      } catch {
        const ta = document.createElement("textarea");
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast("Address copied");
      }
    });
  });

  // Smooth jump buttons
  document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopAutoplay();
      const target = document.getElementById(btn.dataset.scrollTo);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Minimal Navigation Drawer
  const navToggleBtn = document.getElementById("navToggleBtn");
  const navDrawer = document.getElementById("navDrawer");
  const navCloseBtn = document.getElementById("navCloseBtn");

  if (navToggleBtn && navDrawer) {
    navToggleBtn.addEventListener("click", () => {
      stopAutoplay();
      navDrawer.classList.add("open");
    });
    navCloseBtn.addEventListener("click", () => navDrawer.classList.remove("open"));
    navDrawer.addEventListener("click", (e) => {
      if (e.target === navDrawer) navDrawer.classList.remove("open");
    });
    navDrawer.querySelectorAll("[data-nav-target]").forEach((b) => {
      b.addEventListener("click", () => {
        navDrawer.classList.remove("open");
        const el = document.getElementById(b.dataset.navTarget);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // Farewell actions
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      stopAutoplay();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const replayInviteBtn = document.getElementById("replayInviteBtn");
  if (replayInviteBtn) {
    replayInviteBtn.addEventListener("click", () => {
      resetShubhoDrishti();
      window.scrollTo({ top: 0, behavior: "instant" });
      setTimeout(() => startAutoplay(), 200);
    });
  }
})();
