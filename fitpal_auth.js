(function() {
  // 1. Auto-fix the Profile Modal buttons (Removes duplicate Login box & makes Logout full-width)
  const oldLoginInput = document.getElementById("loginEmailInput");
  if (oldLoginInput && oldLoginInput.parentElement) {
    oldLoginInput.parentElement.innerHTML =
      '<button type="button" class="t-btn" style="margin:0; width:100%; background:#ef4444;" onclick="logoutUser()">🚪 Logout &amp; Switch Account</button>';
  }

  // 2. Full-Screen Attractive Login / Sign-In Screen
  const authOverlay = document.createElement("div");
  authOverlay.id = "fitpalAuthScreen";
  authOverlay.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    background: radial-gradient(circle at 20% 20%, #1e3a8a 0%, #050811 55%, #02040a 100%);
    display: flex; align-items: center; justify-content: center; padding: 18px;
    overflow-y: auto;
  `;

  authOverlay.innerHTML = `
    <div style="width:100%; max-width:410px; background:rgba(15, 23, 42, 0.92); backdrop-filter:blur(16px); border:1.5px solid rgba(56, 189, 248, 0.45); border-radius:24px; padding:26px 22px; box-shadow:0 20px 50px rgba(0,0,0,0.8); color:#f8fafc; text-align:center;">
      <div style="width:68px; height:68px; margin:0 auto 12px; border-radius:20px; background:linear-gradient(135deg,#0f172a,#1e3a8a); border:2px solid #fbbf24; display:flex; align-items:center; justify-content:center; font-size:32px; box-shadow:0 0 25px rgba(251,191,36,0.3);">
        💪
      </div>
      <div style="font-size:11px; font-weight:900; letter-spacing:1.8px; color:#fbbf24;">90-DAY TRANSFORMATION ENGINE</div>
      <h2 style="margin:4px 0 6px; font-size:24px; font-weight:900; color:#fff;">VARA <span style="color:#38bdf8;">FITPAL PRO</span></h2>
      <p style="margin:0 0 18px; font-size:12.5px; color:#94a3b8;">Track Workouts, Indian Macros, Steps &amp; BMI in Cloud</p>

      <button type="button" onclick="window.handleAuthSubmit('varaprasad@fitpal.pro', 'Vara', '66kg → 60kg')" style="width:100%; padding:12px; border-radius:12px; border:1px solid #fbbf24; background:rgba(251,191,36,0.14); color:#fbbf24; font-weight:800; font-size:13px; cursor:pointer; margin-bottom:14px;">
        ⚡ Quick Sign In as Varaprasad
      </button>

      <div style="display:flex; align-items:center; gap:8px; margin-bottom:14px; color:#64748b; font-size:11px; font-weight:700;">
        <div style="flex:1; height:1px; background:#1e293b;"></div>
        <span>OR SIGN IN WITH EMAIL</span>
        <div style="flex:1; height:1px; background:#1e293b;"></div>
      </div>

      <div style="text-align:left; display:flex; flex-direction:column; gap:10px; margin-bottom:16px;">
        <div>
          <label style="font-size:11px; color:#cbd5e1; font-weight:700;">Your Name</label>
          <input type="text" id="authNameIn" placeholder="e.g. Varaprasad / Ravi" style="width:100%; margin-top:4px; padding:11px 12px; background:#050914; border:1px solid #334155; color:#fff; border-radius:11px; font-size:14px;" />
        </div>
        <div>
          <label style="font-size:11px; color:#cbd5e1; font-weight:700;">Email Address *</label>
          <input type="email" id="authEmailIn" placeholder="you@example.com" style="width:100%; margin-top:4px; padding:11px 12px; background:#050914; border:1px solid #334155; color:#fff; border-radius:11px; font-size:14px;" />
        </div>
        <div>
          <label style="font-size:11px; color:#cbd5e1; font-weight:700;">Fitness Goal</label>
          <select id="authGoalIn" style="width:100%; margin-top:4px; padding:11px 12px; background:#050914; border:1px solid #334155; color:#fff; border-radius:11px; font-size:13.5px; font-weight:700;">
            <option value="Fat Loss Cut">🔥 Fat Loss / Lean Cut</option>
            <option value="Muscle Gain">💪 Lean Muscle Gain</option>
            <option value="Stay Fit">⚡ Daily Fitness &amp; Steps</option>
          </select>
        </div>
      </div>

      <button type="button" onclick="window.submitCustomAuth()" style="width:100%; padding:14px; border:none; border-radius:13px; background:linear-gradient(90deg, #38bdf8, #2563eb); color:#fff; font-weight:900; font-size:15px; cursor:pointer; box-shadow:0 8px 20px rgba(37,99,235,0.45);">
        🚀 Sign In &amp; Open Dashboard
      </button>

      <div style="margin-top:14px; font-size:11px; color:#64748b;">
        Separate Cloud Sync per Email • Engineered by Varaprasad Chintala
      </div>
    </div>
  `;
  document.body.appendChild(authOverlay);

  function refreshAuthGate() {
    const loggedFlag = localStorage.getItem("fitpal_is_authenticated");
    const activeEm = localStorage.getItem("fitpal_active_email");
    if (loggedFlag === "true" && activeEm && activeEm !== "guest@fitpal.pro") {
      authOverlay.style.display = "none";
    } else {
      authOverlay.style.display = "flex";
    }
  }

  window.submitCustomAuth = function() {
    const em = document.getElementById("authEmailIn").value.trim().toLowerCase();
    const nm = document.getElementById("authNameIn").value.trim();
    const gl = document.getElementById("authGoalIn").value;
    if (!em || !em.includes("@")) {
      alert("Please enter a valid email address!");
      return;
    }
    const finalName = nm || em.split("@")[0].replace(/[^a-zA-Z]/g, "") || "Athlete";
    window.handleAuthSubmit(em, finalName.charAt(0).toUpperCase() + finalName.slice(1), gl);
  };

  window.handleAuthSubmit = function(email, name, goalLabel) {
    localStorage.setItem("fitpal_is_authenticated", "true");
    localStorage.setItem("fitpal_active_email", email);

    if (typeof currentUserEmail !== "undefined") currentUserEmail = email;

    const cfgKey = "varaFitCfg_" + email.toLowerCase();
    const existingCfg = JSON.parse(localStorage.getItem(cfgKey) || "null");
    const newCfg = existingCfg || {
      name: name,
      wtRange: email === "varaprasad@fitpal.pro" ? "66kg → 60kg" : goalLabel,
      kcalGoal: email === "varaprasad@fitpal.pro" ? 1650 : (goalLabel.includes("Gain") ? 2200 : 1750),
      protGoal: email === "varaprasad@fitpal.pro" ? 130 : 120
    };
    localStorage.setItem(cfgKey, JSON.stringify(newCfg));

    if (typeof userCfg !== "undefined") userCfg = newCfg;
    if (typeof savedData !== "undefined") {
      savedData = JSON.parse(localStorage.getItem("varaFitPro90_" + email.toLowerCase()) || "{}");
    }

    if (typeof applyUserProfileUI === "function") applyUserProfileUI();
    if (typeof renderWorkouts === "function") renderWorkouts();
    if (typeof renderDiet === "function") renderDiet();

    authOverlay.style.display = "none";
    const modal = document.getElementById("profileModal");
    if (modal) modal.style.display = "none";
  };

  const origLogout = window.logoutUser;
  window.logoutUser = function() {
    localStorage.setItem("fitpal_is_authenticated", "false");
    if (typeof origLogout === "function") origLogout();
    const modal = document.getElementById("profileModal");
    if (modal) modal.style.display = "none";
    authOverlay.style.display = "flex";
  };

  refreshAuthGate();
})();
