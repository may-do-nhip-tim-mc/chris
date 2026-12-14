(function () {
  const B = window.CHRIS_BELL;
  const root = document.getElementById("chris-bell-root");
  if (!B || !root) return;

  const esc = (v) =>
    String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const BASES = [
    "https://cdn.jsdelivr.net/gh/may-do-nhip-tim-mc/chris@main/sfx/",
    "https://cdn.jsdelivr.net/gh/may-do-nhip-tim-mc/chris@main/",
    "https://raw.githubusercontent.com/may-do-nhip-tim-mc/chris/main/sfx/",
    "https://raw.githubusercontent.com/may-do-nhip-tim-mc/chris/main/"
  ];

  const IMG_FILES = [
    B.img || "whoosh_bell_gif_shiny__by_ratintank_dcvgqhf.gif",
    "bell.gif"
  ];
  const SFX_FILE = B.sfx || "SmallBells.mp3";
  const believes = !(
    B.believe === false ||
    B.believe === 0 ||
    String(B.believe ?? "true").trim().toLowerCase() === "false"
  );

  // Pixel-art SVG fallback matching the golden bell + teal ribbon if GIF isn't loaded
  const FALLBACK_SVG = `<svg viewBox="0 0 24 24" width="76" height="76" style="image-rendering:pixelated;display:block">
    <rect x="11" y="1" width="2" height="2" fill="#f59e0b"/>
    <rect x="6" y="2" width="4" height="3" fill="#14b8a6"/><rect x="14" y="2" width="4" height="3" fill="#14b8a6"/>
    <rect x="10" y="3" width="4" height="2" fill="#0d9488"/>
    <rect x="8" y="5" width="8" height="2" fill="#f59e0b"/>
    <rect x="6" y="7" width="12" height="8" fill="#fbbf24"/>
    <rect x="7" y="8" width="2" height="5" fill="#fef3c7"/>
    <rect x="4" y="15" width="16" height="4" fill="#d97706"/>
    <rect x="5" y="15" width="14" height="2" fill="#f59e0b"/>
    <rect x="10" y="19" width="4" height="3" fill="#b45309"/>
  </svg>`;

  const style = document.createElement("style");
  style.textContent = `
    #chris-bell-root{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;max-width:400px;margin:10px auto;color:#e8eef5;line-height:1.45}
    @keyframes cbSwing{
      0%{transform:rotate(0deg)}
      14%{transform:rotate(-20deg)}
      28%{transform:rotate(18deg)}
      42%{transform:rotate(-14deg)}
      56%{transform:rotate(11deg)}
      70%{transform:rotate(-7deg)}
      84%{transform:rotate(4deg)}
      100%{transform:rotate(0deg)}
    }
    @keyframes cbRipple{
      0%{transform:scale(.72);opacity:.8}
      100%{transform:scale(1.68);opacity:0}
    }
    @keyframes cbSnow{
      0%{transform:translateY(-10px);opacity:0}
      20%{opacity:.6}
      85%{opacity:.45}
      100%{transform:translateY(170px);opacity:0}
    }
    @keyframes cbWave{
      0%,100%{transform:scaleY(.35)}
      50%{transform:scaleY(1)}
    }
    .cb-card{position:relative;overflow:hidden;border-radius:16px;padding:15px 15px 13px;border:1px solid ${believes ? "rgba(251,191,36,.32)" : "rgba(148,163,184,.22)"};background:${believes ? "radial-gradient(circle at 50% 18%,rgba(56,189,248,.14),rgba(13,20,34,.96) 66%)" : "linear-gradient(180deg,#141820 0%,#0d1016 100%)"};box-shadow:0 12px 28px rgba(0,0,0,.48);text-align:center;cursor:pointer;user-select:none}
    .cb-snow{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}
    .cb-snow i{position:absolute;top:-8px;width:3px;height:3px;border-radius:50%;background:rgba(226,238,255,.75);animation:cbSnow 5.5s linear infinite}
    .cb-snow i:nth-child(1){left:12%;animation-duration:5.2s;animation-delay:0s}
    .cb-snow i:nth-child(2){left:28%;animation-duration:6.6s;animation-delay:1.1s;width:2px;height:2px}
    .cb-snow i:nth-child(3){left:49%;animation-duration:5.9s;animation-delay:2.3s}
    .cb-snow i:nth-child(4){left:71%;animation-duration:6.2s;animation-delay:.6s;width:2.5px;height:2.5px}
    .cb-snow i:nth-child(5){left:88%;animation-duration:5.4s;animation-delay:1.8s}
    .cb-inner{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:8px}
    .cb-title{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:${believes ? "#fde68a" : "#94a3b8"}}
    .cb-stage{position:relative;width:104px;height:96px;display:flex;align-items:center;justify-content:center;margin:2px 0}
    .cb-glow{position:absolute;width:82px;height:82px;border-radius:50%;background:radial-gradient(circle,rgba(251,191,36,.32) 0%,rgba(125,211,252,.12) 48%,transparent 72%);opacity:${believes ? ".9" : "0"};pointer-events:none}
    .cb-ring{position:absolute;width:74px;height:74px;border-radius:50%;border:1.5px solid rgba(253,224,71,.75);opacity:0;pointer-events:none}
    .cb-stage.ringing .cb-ring{animation:cbRipple 1.15s ease-out forwards}
    .cb-stage.ringing .cb-ring.r2{border-color:rgba(125,211,252,.65);animation-delay:.22s}
    .cb-bell-wrap{position:relative;z-index:2;transform-origin:50% 10%;display:flex;align-items:center;justify-content:center;filter:${believes ? "drop-shadow(0 4px 12px rgba(251,191,36,.35))" : "saturate(.72) brightness(.9) drop-shadow(0 4px 8px rgba(0,0,0,.55))"}}
    .cb-bell-wrap.shaking{animation:cbSwing .88s ease-in-out}
    .cb-bell-img{width:80px;height:80px;object-fit:contain;image-rendering:pixelated;display:block}
    .cb-cap{font-size:12.5px;color:${believes ? "#e6eef8" : "#cbd5e1"};margin:0;max-width:340px;font-style:italic}
    .cb-btn{border:1px solid ${believes ? "rgba(251,191,36,.45)" : "rgba(148,163,184,.3)"};background:${believes ? "rgba(251,191,36,.14)" : "rgba(30,41,59,.75)"};color:${believes ? "#fef3c7" : "#cbd5e1"};border-radius:999px;padding:5px 14px;font-size:11.5px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:transform .12s,background .15s}
    .cb-btn:active{transform:scale(.96)}
    .cb-status{font-size:11px;min-height:16px;color:${believes ? "#93c5fd" : "#64748b"};font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
    .cb-bars{display:inline-flex;align-items:center;gap:2px;height:11px;vertical-align:middle;margin-right:4px}
    .cb-bars i{display:block;width:2px;height:100%;background:#fde047;border-radius:2px;animation:cbWave .75s ease-in-out infinite}
    .cb-bars i:nth-child(2){animation-delay:.16s}
    .cb-bars i:nth-child(3){animation-delay:.32s}
  `;
  root.innerHTML = "";
  root.appendChild(style);

  const card = document.createElement("div");
  card.className = "cb-card";
  card.innerHTML = `
    <div class="cb-snow"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="cb-inner">
      <div class="cb-title">❄️ ${esc(B.title || "Chiếc Chuông Bạc")}</div>
      <div class="cb-stage" data-role="stage">
        <div class="cb-glow"></div>
        <div class="cb-ring"></div>
        <div class="cb-ring r2"></div>
        <div class="cb-bell-wrap" data-role="bellwrap"></div>
      </div>
      ${B.caption ? `<p class="cb-cap">${esc(B.caption)}</p>` : ""}
      <button class="cb-btn" type="button" data-role="shakebtn">🔔 Lắc chuông</button>
      <div class="cb-status" data-role="status">Chạm vào chiếc chuông để lắc</div>
    </div>
  `;
  root.appendChild(card);

  const elStage = card.querySelector('[data-role="stage"]');
  const elBellWrap = card.querySelector('[data-role="bellwrap"]');
  const elStatus = card.querySelector('[data-role="status"]');

  const imgCandidates = [];
  if (B.img && /^https?:\/\//i.test(B.img)) {
    imgCandidates.push(B.img);
  } else {
    IMG_FILES.forEach((fn) => {
      BASES.forEach((base) => imgCandidates.push(base + encodeURIComponent(fn)));
    });
  }

  function mountBellVisual() {
    let idx = 0;
    const img = document.createElement("img");
    img.className = "cb-bell-img";
    img.alt = "Silver Bell";
    img.onerror = () => {
      idx += 1;
      if (idx < imgCandidates.length) {
        img.src = imgCandidates[idx];
      } else {
        elBellWrap.innerHTML = FALLBACK_SVG;
      }
    };
    img.src = imgCandidates[0];
    elBellWrap.innerHTML = "";
    elBellWrap.appendChild(img);
  }
  mountBellVisual();

  // Pre-probe live MP3 URL so iOS Safari plays synchronously inside the user tap gesture
  const audioCandidates = /^https?:\/\//i.test(SFX_FILE)
    ? [SFX_FILE]
    : BASES.map((base) => base + encodeURIComponent(SFX_FILE));
  let resolvedAudioUrl = audioCandidates[0];
  let audioEl = null;
  let shakeTimer = null;

  function preprobeAudio() {
    if (!believes || audioCandidates.length < 2 || typeof fetch !== "function") return;
    (async () => {
      for (const u of audioCandidates) {
        try {
          const res = await fetch(u, { method: "HEAD" });
          if (res && res.ok) {
            resolvedAudioUrl = u;
            return;
          }
        } catch (_) {}
      }
    })();
  }
  preprobeAudio();

  function triggerVisualShake(withSparkle) {
    elBellWrap.classList.remove("shaking");
    elStage.classList.remove("ringing");
    void elBellWrap.offsetWidth;
    elBellWrap.classList.add("shaking");
    if (withSparkle) elStage.classList.add("ringing");
    clearTimeout(shakeTimer);
    shakeTimer = setTimeout(() => {
      elBellWrap.classList.remove("shaking");
      elStage.classList.remove("ringing");
    }, 1250);
  }

  function playBellAudio(isAuto) {
    if (!believes) {
      triggerVisualShake(false);
      elStatus.textContent = "...không có âm thanh nào vang lên.";
      return;
    }

    triggerVisualShake(true);

    const vol = Math.max(0.1, Math.min(1, Number(B.vol ?? 0.78)));
    if (!audioEl) {
      audioEl = new Audio();
      audioEl.addEventListener("ended", () => {
        elStatus.textContent = "Chạm lại để lắc chuông";
      });
    }

    const startIdx = Math.max(0, audioCandidates.indexOf(resolvedAudioUrl));
    let tried = 0;

    const tryPlayAt = (idx) => {
      if (tried >= audioCandidates.length) {
        elStatus.textContent = "Không tải được tệp SmallBells.mp3 trên CDN";
        return;
      }
      tried += 1;
      const url = audioCandidates[idx % audioCandidates.length];
      audioEl.onerror = () => {
        if (tried < audioCandidates.length) {
          tryPlayAt(idx + 1);
        } else {
          elStatus.textContent = "Không tải được tệp SmallBells.mp3 trên CDN";
        }
      };
      try {
        audioEl.pause();
      } catch (_) {}
      audioEl.src = url;
      audioEl.currentTime = 0;
      audioEl.volume = vol;

      const p = audioEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          resolvedAudioUrl = url;
          elStatus.innerHTML = `<span class="cb-bars"><i></i><i></i><i></i></span> Tiếng chuông ngân trong vắt...`;
        }).catch((err) => {
          if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) {
            elStatus.textContent = isAuto ? "Chạm vào chiếc chuông để lắc" : "Chạm lại để nghe tiếng chuông";
          } else if (tried < audioCandidates.length) {
            tryPlayAt(idx + 1);
          } else {
            elStatus.textContent = "Không tải được tệp SmallBells.mp3 trên CDN";
          }
        });
      } else {
        resolvedAudioUrl = url;
        elStatus.innerHTML = `<span class="cb-bars"><i></i><i></i><i></i></span> Tiếng chuông ngân trong vắt...`;
      }
    };

    tryPlayAt(startIdx);
  }

  card.addEventListener("click", () => {
    playBellAudio(false);
  });

  if (B.autoplay !== false) {
    if (believes) {
      playBellAudio(true);
    } else {
      triggerVisualShake(false);
      elStatus.textContent = "Chạm vào chiếc chuông để lắc";
    }
  }
})();
