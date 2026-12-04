// shatter.js — 3D Glass Fracture & Gravity Fall Transition
(function () {
  const style = document.createElement("style");
  style.textContent = `
    #shatterStage {
      position: fixed;
      inset: 0;
      z-index: 99999;
      pointer-events: all;
      perspective: 1100px;
      overflow: hidden;
      background:
        radial-gradient(ellipse 60% 45% at 50% 0%, rgba(56,189,248,.18), transparent 70%),
        radial-gradient(ellipse 50% 40% at 80% 90%, rgba(99,102,241,.16), transparent 70%),
        #05060b;
    }
    .glass-reveal-card {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.94);
      width: 92%;
      max-width: 410px;
      background: linear-gradient(165deg, rgba(14,18,34,.95), rgba(8,10,20,.98));
      border: 1px solid rgba(56,189,248,.35);
      border-radius: 18px;
      padding: 30px 28px;
      color: #fff;
      text-align: center;
      box-shadow: 0 24px 60px rgba(0,0,0,.9), 0 0 45px rgba(56,189,248,.22);
      transition: transform 0.65s cubic-bezier(.22,1,.36,1);
    }
    #shatterStage.active .glass-reveal-card {
      transform: translate(-50%, -50%) scale(1);
    }
    .glass-shard {
      position: absolute;
      inset: 0;
      will-change: transform, opacity;
      box-shadow: inset 0 0 0 1px rgba(255,255,255,0.45);
      filter: drop-shadow(0 12px 18px rgba(0,0,0,0.75));
      transition:
        transform 1.15s cubic-bezier(0.32, 0.04, 0.72, 0.25),
        opacity 1.1s ease-in;
    }
    .crack-flash {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at var(--cx, 50%) var(--cy, 50%), rgba(255,255,255,0.65), transparent 55%);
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

    // Build overlay with Login preview underneath the glass
    const stage = document.createElement("div");
    stage.id = "shatterStage";
    stage.innerHTML = `
      <div class="glass-reveal-card">
        <div style="width:34px;height:34px;margin:0 auto 12px;border-radius:9px;background:linear-gradient(135deg,#38bdf8,#6366f1);display:grid;place-items:center;font-weight:800">N</div>
        <h2 style="font-size:21px;margin-bottom:6px">Welcome to AI Nexus</h2>
        <p style="font-size:12px;color:#8b92a8;margin-bottom:18px">Unlocking your isolated AI workspaces...</p>
        <div style="height:38px;border-radius:9px;background:#060811;border:1px solid rgba(255,255,255,.1);margin-bottom:10px"></div>
        <div style="height:38px;border-radius:9px;background:#060811;border:1px solid rgba(255,255,255,.1);margin-bottom:14px"></div>
        <div style="height:40px;border-radius:10px;background:linear-gradient(135deg,#38bdf8,#6366f1)"></div>
      </div>
    `;
    document.body.appendChild(stage);

    // Generate jittered grid vertices for realistic jagged glass triangles
    const cols = 8;
    const rows = 6;
    const pts = [];
    for (let r = 0; r <= rows; r++) {
      const rowPts = [];
      for (let c = 0; c <= cols; c++) {
        let x = (c / cols) * 100;
        let y = (r / rows) * 100;
        if (c > 0 && c < cols) x += (Math.random() - 0.5) * (70 / cols);
        if (r > 0 && r < rows) y += (Math.random() - 0.5) * (70 / rows);
        rowPts.push([x, y]);
      }
      pts.push(rowPts);
    }

    // Clone current page once as the glass surface template
    const pageSnapshot = document.createElement("div");
    pageSnapshot.style.cssText = `position:fixed;inset:0;width:${vw}px;height:${vh}px;overflow:hidden;background:#05060b;pointer-events:none;`;
    pageSnapshot.innerHTML = document.body.innerHTML;
    const extraStage = pageSnapshot.querySelector("#shatterStage");
    if (extraStage) extraStage.remove();

    const shards = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p1 = pts[r][c];
        const p2 = pts[r][c + 1];
        const p3 = pts[r + 1][c + 1];
        const p4 = pts[r + 1][c];

        // Split each quad diagonally into 2 sharp glass triangles
        const tris = Math.random() > 0.5
          ? [[p1, p2, p3], [p1, p3, p4]]
          : [[p1, p2, p4], [p2, p3, p4]];

        tris.forEach((tri) => {
          const shard = document.createElement("div");
          shard.className = "glass-shard";
          shard.style.clipPath = `polygon(${tri[0][0]}% ${tri[0][1]}%, ${tri[1][0]}% ${tri[1][1]}%, ${tri[2][0]}% ${tri[2][1]}%)`;
          shard.appendChild(pageSnapshot.cloneNode(true));

          // Specular glass edge highlight
          const sheen = document.createElement("div");
          sheen.style.cssText = "position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,0.22),transparent 45%,rgba(125,211,252,0.16));pointer-events:none;";
          shard.appendChild(sheen);

          stage.appendChild(shard);

          const cxPct = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
          const cyPct = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
          shards.push({ el: shard, cx: (cxPct / 100) * vw, cy: (cyPct / 100) * vh });
        });
      }
    }

    // White impact flash at click point
    const flash = document.createElement("div");
    flash.className = "crack-flash";
    flash.style.setProperty("--cx", `${clickX}px`);
    flash.style.setProperty("--cy", `${clickY}px`);
    stage.appendChild(flash);

    // Trigger outward burst + gravity fall on next animation frame
    requestAnimationFrame(() => {
      stage.classList.add("active");
      flash.style.opacity = "0";

      shards.forEach(({ el, cx, cy }) => {
        const dx = cx - clickX;
        const dy = cy - clickY;
        const dist = Math.hypot(dx, dy) + 1;
        const push = Math.min(180, 14000 / dist);
        const outX = (dx / dist) * push + (Math.random() - 0.5) * 90;
        const fallY = vh + 260 + Math.random() * 240;
        const rotX = (Math.random() - 0.5) * 160;
        const rotY = (Math.random() - 0.5) * 160;
        const rotZ = (Math.random() - 0.5) * 110;
        const delay = Math.min(0.18, dist / 4500);

        el.style.transitionDelay = `${delay.toFixed(3)}s`;
        el.style.transform = `translate3d(${outX.toFixed(1)}px, ${fallY.toFixed(1)}px, -120px) rotateX(${rotX.toFixed(0)}deg) rotateY(${rotY.toFixed(0)}deg) rotateZ(${rotZ.toFixed(0)}deg)`;
        el.style.opacity = "0.15";
      });
    });

    setTimeout(() => {
      window.location.href = targetUrl;
    }, 1050);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('a.login, a[href="login.html"], a[href="#login"]').forEach((link) => {
      link.href = "login.html";
      link.addEventListener("click", (e) => triggerGlassShatter(e, "login.html"));
    });
  });
})();
