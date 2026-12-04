// shatter.js — Ultra-Smooth 60fps 3D Glass Fracture & Fall Transition
(function () {
  const style = document.createElement("style");
  style.textContent = `
    #shatterStage {
      position: fixed;
      inset: 0;
      z-index: 99999;
      perspective: 1000px;
      overflow: hidden;
      pointer-events: all;
    }
    #loginUnderlay {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: none;
      background: #05060b;
    }
    .glass-shard {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(16, 22, 42, 0.94), rgba(6, 8, 16, 0.96));
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      box-shadow:
        inset 0 0 0 1.5px rgba(255, 255, 255, 0.55),
        inset 0 0 24px rgba(125, 211, 252, 0.25);
      will-change: transform, opacity;
      transition:
        transform 1.1s cubic-bezier(0.32, 0.04, 0.72, 0.25),
        opacity 1.05s ease-in;
    }
    .crack-flash {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at var(--cx, 85%) var(--cy, 5%), rgba(255, 255, 255, 0.85), transparent 50%);
      opacity: 1;
      pointer-events: none;
      transition: opacity 0.35s ease-out;
    }
  `;
  document.head.appendChild(style);

  function triggerGlassShatter(e, targetUrl) {
    if (e) e.preventDefault();
    if (document.getElementById("shatterStage")) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const clickX = e && e.clientX ? e.clientX : vw * 0.85;
    const clickY = e && e.clientY ? e.clientY : 32;

    const stage = document.createElement("div");
    stage.id = "shatterStage";

    // Load the real login.html directly underneath the glass shards
    const iframe = document.createElement("iframe");
    iframe.id = "loginUnderlay";
    iframe.src = targetUrl;
    stage.appendChild(iframe);

    // Generate 64 jagged triangular glass shards
    const cols = 8;
    const rows = 4;
    const pts = [];
    for (let r = 0; r <= rows; r++) {
      const rowPts = [];
      for (let c = 0; c <= cols; c++) {
        let x = (c / cols) * 100;
        let y = (r / rows) * 100;
        if (c > 0 && c < cols) x += (Math.random() - 0.5) * (65 / cols);
        if (r > 0 && r < rows) y += (Math.random() - 0.5) * (65 / rows);
        rowPts.push([x, y]);
      }
      pts.push(rowPts);
    }

    const shards = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p1 = pts[r][c];
        const p2 = pts[r][c + 1];
        const p3 = pts[r + 1][c + 1];
        const p4 = pts[r + 1][c];

        const tris = Math.random() > 0.5
          ? [[p1, p2, p3], [p1, p3, p4]]
          : [[p1, p2, p4], [p2, p3, p4]];

        tris.forEach((tri) => {
          const shard = document.createElement("div");
          shard.className = "glass-shard";
          shard.style.clipPath = `polygon(${tri[0][0]}% ${tri[0][1]}%, ${tri[1][0]}% ${tri[1][1]}%, ${tri[2][0]}% ${tri[2][1]}%)`;
          stage.appendChild(shard);

          const cxPct = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
          const cyPct = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
          shards.push({ el: shard, cx: (cxPct / 100) * vw, cy: (cyPct / 100) * vh });
        });
      }
    }

    const flash = document.createElement("div");
    flash.className = "crack-flash";
    flash.style.setProperty("--cx", `${clickX}px`);
    flash.style.setProperty("--cy", `${clickY}px`);
    stage.appendChild(flash);

    document.body.appendChild(stage);

    // Force browser paint so shards are visible before falling
    stage.getBoundingClientRect();

    requestAnimationFrame(() => {
      flash.style.opacity = "0";

      shards.forEach(({ el, cx, cy }) => {
        const dx = cx - clickX;
        const dy = cy - clickY;
        const dist = Math.hypot(dx, dy) + 1;
        const push = Math.min(160, 12000 / dist);
        const outX = (dx / dist) * push + (Math.random() - 0.5) * 80;
        const fallY = vh + 240 + Math.random() * 200;
        const rotX = (Math.random() - 0.5) * 150;
        const rotY = (Math.random() - 0.5) * 150;
        const rotZ = (Math.random() - 0.5) * 90;
        const delay = Math.min(0.16, dist / 5000);

        el.style.transitionDelay = `${delay.toFixed(3)}s`;
        el.style.transform = `translate3d(${outX.toFixed(1)}px, ${fallY.toFixed(1)}px, -100px) rotateX(${rotX.toFixed(0)}deg) rotateY(${rotY.toFixed(0)}deg) rotateZ(${rotZ.toFixed(0)}deg)`;
        el.style.opacity = "0";
      });
    });

    // Cleanly navigate to login.html once the shards fall off screen
    setTimeout(() => {
      window.location.assign(targetUrl);
    }, 1150);
  }

  function bindLoginLinks() {
    document.querySelectorAll('a.login, a[href="login.html"], a[href="#login"]').forEach((link) => {
      link.setAttribute("href", "login.html");
      link.addEventListener("click", (e) => triggerGlassShatter(e, "login.html"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindLoginLinks);
  } else {
    bindLoginLinks();
  }
})();
