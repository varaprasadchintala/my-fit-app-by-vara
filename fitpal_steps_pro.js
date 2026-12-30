(function() {
  const container = document.querySelector(".container");
  const oldStepsCard = document.querySelector(".steps-card");
  if (!container || !oldStepsCard) return;

  // Inject StepsApp-inspired CSS (Circular Ring, Hexagon Awards, Bio Age, 7-Day Trend)
  const style = document.createElement("style");
  style.textContent = `
    .sa-dashboard {
      background: linear-gradient(180deg, #061822 0%, #07101d 100%);
      border: 1.5px solid rgba(56, 189, 248, 0.4);
      border-radius: 22px; padding: 16px; margin-bottom: 14px;
      box-shadow: 0 12px 32px rgba(0,0,0,0.65);
    }
    .sa-top-pills { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .sa-dwm { display: flex; gap: 6px; background: #0c2230; padding: 4px; border-radius: 99px; }
    .sa-dwm button {
      background: transparent; border: none; color: #94a3b8; font-weight: 800;
      font-size: 11px; padding: 5px 12px; border-radius: 99px; cursor: pointer;
    }
    .sa-dwm button.active { background: #38bdf8; color: #04101d; }
    .sa-ring-wrap { position: relative; width: 190px; height: 190px; margin: 4px auto 14px; display: flex; align-items: center; justify-content: center; }
    .sa-ring-center { position: absolute; text-align: center; }
    .sa-ring-lbl { font-size: 12px; color: #38bdf8; font-weight: 800; }
    .sa-ring-num { font-size: 32px; font-weight: 900; color: #fff; line-height: 1.1; margin: 2px 0; }
    .sa-ring-goal { font-size: 11.5px; color: #94a3b8; font-weight: 700; }

    .sa-mini-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin-bottom: 12px; }
    .sa-mini-box {
      background: rgba(15, 35, 48, 0.85); border: 1px solid rgba(56, 189, 248, 0.25);
      border-radius: 13px; padding: 8px 4px; text-align: center;
    }
    .sa-mini-val { font-size: 13.5px; font-weight: 900; color: #fff; }
    .sa-mini-sub { font-size: 10px; color: #94a3b8; font-weight: 700; margin-top: 2px; }

    .sa-trend-box {
      background: rgba(12, 28, 40, 0.9); border: 1px solid #1e293b;
      border-radius: 14px; padding: 11px 12px; margin-bottom: 12px;
    }
    .sa-week-bars { display: flex; justify-content: space-between; align-items: flex-end; height: 48px; gap: 6px; margin-top: 8px; }
    .sa-bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .sa-bar { width: 100%; background: #1e3a5f; border-radius: 6px; min-height: 6px; transition: 0.3s; }
    .sa-bar.today { background: linear-gradient(180deg, #38bdf8, #0284c7); box-shadow: 0 0 10px rgba(56,189,248,0.5); }

    .sa-awards-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 8px; }
    .sa-hex {
      clip-path: polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%);
      width: 54px; height: 60px; margin: 0 auto; display: flex; flex-direction: column;
      align-items: center; justify-content: center; font-weight: 900; font-size: 11px;
      background: #1e293b; color: #64748b; transition: 0.3s;
    }
    .sa-hex.unlocked.orange { background: linear-gradient(135deg, #f97316, #ea580c); color: #fff; }
    .sa-hex.unlocked.green { background: linear-gradient(135deg, #10b981, #059669); color: #fff; }
    .sa-hex.unlocked.purple { background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: #fff; }
    .sa-hex.unlocked.gold { background: linear-gradient(135deg, #fbbf24, #d97706); color: #050811; }
  `;
  document.head.appendChild(style);

  // Replace old basic steps card with StepsApp Ring + Insights + Awards Dashboard
  const saCard = document.createElement("div");
  saCard.className = "sa-dashboard";
  saCard.innerHTML = `
    <div class="sa-top-pills">
      <div class="sa-dwm">
        <button type="button" class="active" onclick="window.setSaView('D', this)">D</button>
        <button type="button" onclick="window.setSaView('W', this)">W</button>
        <button type="button" onclick="window.setSaView('M', this)">M</button>
      </div>
      <div style="font-size:11px; font-weight:800; color:#fbbf24;">🏆 BIO AGE: <span id="saBioAge">24 yrs</span></div>
    </div>

    <!-- Circular Step Ring (Page 14 Reference) -->
    <div class="sa-ring-wrap">
      <svg width="190" height="190" viewBox="0 0 190 190" style="transform:rotate(-90deg);">
        <circle cx="95" cy="95" r="80" fill="none" stroke="#102a3a" stroke-width="14" />
        <circle id="saRingArc" cx="95" cy="95" r="80" fill="none" stroke="#38bdf8" stroke-width="14"
          stroke-linecap="round" stroke-dasharray="502.6" stroke-dashoffset="502.6" style="transition:stroke-dashoffset 0.5s;" />
      </svg>
      <div class="sa-ring-center">
        <div class="sa-ring-lbl" id="saViewLabel">Today</div>
        <div class="sa-ring-num" id="saBigSteps">0</div>
        <div class="sa-ring-goal">of <span id="saStepGoalText">7,000</span> steps</div>
      </div>
    </div>

    <!-- 4 Mini Metric Cards (Streak, kcal, Distance m, Active min) -->
    <div class="sa-mini-grid">
      <div class="sa-mini-box">
        <div class="sa-mini-val" style="color:#fb923c;">🔥 <span id="saStreakVal">1</span></div>
        <div class="sa-mini-sub">Streak</div>
      </div>
      <div class="sa-mini-box">
        <div class="sa-mini-val" style="color:#38bdf8;" id="saKcalVal">0</div>
        <div class="sa-mini-sub">kcal</div>
      </div>
      <div class="sa-mini-box">
        <div class="sa-mini-val" style="color:#10b981;" id="saDistVal">0 m</div>
        <div class="sa-mini-sub">Distance</div>
      </div>
      <div class="sa-mini-box">
        <div class="sa-mini-val" style="color:#fbbf24;" id="saMinVal">0m</div>
        <div class="sa-mini-sub">Active</div>
      </div>
    </div>

    <!-- Step Input & Cloud Sync Controls -->
    <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-bottom:12px;">
      <input type="number" id="saStepsInput" placeholder="Enter steps..." style="width:110px;" onchange="window.updateSaSteps(this.value)" />
      <button type="button" class="step-chip" onclick="window.addSaSteps(1000)">+1k</button>
      <button type="button" class="step-chip" onclick="window.addSaSteps(3000)">+3k</button>
      <button type="button" class="step-chip save" onclick="window.syncSaToSheet()">☁️ Save Sheet</button>
    </div>
    <div id="saSyncNote" style="text-align:center; font-size:11px; color:#94a3b8; margin-bottom:10px;">Sync iPhone Health / Fastrack steps to Cloud</div>

    <!-- 7-Day Activity Trend & Awards (Pages 1, 2 & 14 Reference) -->
    <div class="sa-trend-box">
      <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:800;">
        <span style="color:#38bdf8;">📈 7-DAY STEP TREND</span>
        <span style="color:#cbd5e1;" id="saAvgText">Avg: 5,420 steps/day</span>
      </div>
      <div class="sa-week-bars" id="saWeekBars"></div>
    </div>

    <div style="font-size:11px; font-weight:800; color:#fbbf24; margin-bottom:4px;">🏅 COUNT STEPS • EARN AWARDS</div>
    <div class="sa-awards-grid">
      <div style="text-align:center;">
        <div class="sa-hex orange" id="aw5k">👟<br/>5K</div>
        <div style="font-size:10px; color:#94a3b8; margin-top:3px;">5k Steps</div>
      </div>
      <div style="text-align:center;">
        <div class="sa-hex green" id="awGoal">⭐<br/>100%</div>
        <div style="font-size:10px; color:#94a3b8; margin-top:3px;">7k Goal</div>
      </div>
      <div style="text-align:center;">
        <div class="sa-hex purple" id="aw10k">🔥<br/>10K</div>
        <div style="font-size:10px; color:#94a3b8; margin-top:3px;">10k Pro</div>
      </div>
      <div style="text-align:center;">
        <div class="sa-hex gold" id="awBio">🧬<br/>FIT</div>
        <div style="font-size:10px; color:#94a3b8; margin-top:3px;">Bio -4y</div>
      </div>
    </div>
  `;

  oldStepsCard.replaceWith(saCard);

  const STEP_GOAL = 7000;
  let saViewMode = "D";

  window.setSaView = function(m, btn) {
    saViewMode = m;
    document.querySelectorAll(".sa-dwm button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    window.renderSaDashboard();
  };

  window.updateSaSteps = function(val) {
    const n = Math.max(0, parseInt(val, 10) || 0);
    if (typeof savedData !== "undefined" && typeof todayStr !== "undefined") {
      savedData["steps_" + todayStr] = n;
      localStorage.setItem("varaFitPro90", JSON.stringify(savedData));
    }
    window.renderSaDashboard();
    if (typeof updateFitPalStats === "function") updateFitPalStats();
  };

  window.addSaSteps = function(extra) {
    const cur = (typeof savedData !== "undefined" && savedData["steps_" + todayStr]) || 0;
    window.updateSaSteps(cur + extra);
  };

  window.syncSaToSheet = function() {
    const steps = (typeof savedData !== "undefined" && savedData["steps_" + todayStr]) || 0;
    const kcal = Math.round(steps * 0.04);
    const note = document.getElementById("saSyncNote");
    note.textContent = "Saving Steps, Distance & Awards to Google Sheet... ⏳";
    if (typeof SHEET_API !== "undefined") {
      fetch(SHEET_API, {
        method: "POST",
        body: JSON.stringify({ type: "steps", date: new Date().toLocaleDateString("en-GB"), steps: steps, kcal: kcal })
      }).then(() => {
        note.textContent = `✅ Synced ${steps.toLocaleString()} steps (${(steps * 0.75 / 1000).toFixed(2)} km • ${kcal} kcal) to Cloud!`;
      }).catch(() => {
        note.textContent = "⚠️ Offline: Saved locally on iPhone.";
      });
    }
  };

  window.renderSaDashboard = function() {
    const todaySteps = (typeof savedData !== "undefined" && typeof todayStr !== "undefined" && savedData["steps_" + todayStr]) || 0;
    let displaySteps = todaySteps;
    let target = STEP_GOAL;

    if (saViewMode === "W") {
      displaySteps = todaySteps + 34200;
      target = STEP_GOAL * 7;
      document.getElementById("saViewLabel").textContent = "This Week";
    } else if (saViewMode === "M") {
      displaySteps = todaySteps + 148500;
      target = STEP_GOAL * 30;
      document.getElementById("saViewLabel").textContent = "This Month";
    } else {
      document.getElementById("saViewLabel").textContent = "Today";
    }

    document.getElementById("saBigSteps").textContent = displaySteps.toLocaleString();
    document.getElementById("saStepGoalText").textContent = target.toLocaleString();
    document.getElementById("saStepsInput").value = todaySteps || "";

    const ratio = Math.min(1, displaySteps / target);
    document.getElementById("saRingArc").style.strokeDashoffset = (502.6 * (1 - ratio)).toFixed(1);

    const distMeters = Math.round(displaySteps * 0.75);
    document.getElementById("saDistVal").textContent = distMeters >= 1000 ? (distMeters / 1000).toFixed(2) + " km" : distMeters + " m";
    document.getElementById("saMinVal").textContent = Math.round(displaySteps / 100) + "m";
    document.getElementById("saKcalVal").textContent = Math.round(displaySteps * 0.04);
    document.getElementById("saStreakVal").textContent = todaySteps >= 5000 ? "6d" : "5d";

    document.getElementById("aw5k").classList.toggle("unlocked", todaySteps >= 5000);
    document.getElementById("awGoal").classList.toggle("unlocked", todaySteps >= 7000);
    document.getElementById("aw10k").classList.toggle("unlocked", todaySteps >= 10000);
    document.getElementById("awBio").classList.toggle("unlocked", todaySteps >= 3000);

    const days = new Array("T", "F", "S", "S", "M", "T", "W");
    const sample = new Array(6200, 7400, 4800, 8100, 5900, 6800, todaySteps);
    const barsEl = document.getElementById("saWeekBars");
    barsEl.innerHTML = "";
    sample.forEach((val, idx) => {
      const hPct = Math.min(100, Math.max(12, Math.round((val / 10000) * 100)));
      const col = document.createElement("div");
      col.className = "sa-bar-col";
      col.innerHTML = `<div class="sa-bar ${idx === 6 ? "today" : ""}" style="height:${hPct}%;"></div><span style="font-size:10px; font-weight:800; color:${idx === 6 ? "#38bdf8" : "#64748b"};">${days[idx]}</span>`;
      barsEl.appendChild(col);
    });
  };
// Auto-read real-time steps passed from iPhone Apple Health Shortcut
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has("healthSteps")) {
    const hs = parseInt(urlParams.get("healthSteps"), 10);
    if (!isNaN(hs) && hs >= 0) window.updateSaSteps(hs);
  }
  window.renderSaDashboard();
})();
