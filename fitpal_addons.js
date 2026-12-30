(function() {
  const navAvatar = document.getElementById("navAvatar");
  if (navAvatar) {
    navAvatar.title = "Open Profile & Goal Settings";
    navAvatar.onclick = function() {
      const m = document.getElementById("profileModal");
      if (m) {
        m.style.display = m.style.display === "block" ? "none" : "block";
        if (m.style.display === "block" && typeof applyUserProfileUI === "function") applyUserProfileUI();
      }
    };
  }

  const navBottom = document.querySelector(".nav-bottom");
  const container = document.querySelector(".container");
  const sig = document.querySelector(".sig");

  if (navBottom && container && sig) {
    navBottom.style.gridTemplateColumns = "1fr 1fr 1fr";
    const smartBtn = document.createElement("button");
    smartBtn.type = "button";
    smartBtn.className = "nav-btn";
    smartBtn.innerText = "🧮 BMI & Food AI";
    smartBtn.onclick = function() {
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      smartBtn.classList.add("active");
      document.getElementById("workoutSection").style.display = "none";
      document.getElementById("dietSection").style.display = "none";
      document.getElementById("smartToolsSection").style.display = "block";
    };
    navBottom.appendChild(smartBtn);

    navBottom.querySelectorAll(".nav-btn").forEach((btn, idx) => {
      if (idx < 2) {
        const origClick = btn.onclick;
        btn.onclick = function(e) {
          document.getElementById("smartToolsSection").style.display = "none";
          if (origClick) origClick.call(this, e);
        };
      }
    });

    const smartSec = document.createElement("div");
    smartSec.id = "smartToolsSection";
    smartSec.style.display = "none";
    smartSec.innerHTML = `
      <div class="card" style="margin-bottom:12px;">
        <div class="ex-title">📸 Food Calorie &amp; Protein Finder (Name or Photo)</div>
        <div class="ex-tip" style="margin-bottom:10px;">Type food name (e.g., 2 Idli, 150g Chicken, 3 Eggs, Biryani, Chapati) or select a food photo:</div>
        <div class="inputs" style="flex-wrap:wrap;">
          <input type="text" id="foodQueryInput" placeholder="e.g. 150g chicken / 2 dosa" style="flex:1; min-width:160px;" />
          <label class="t-btn" style="cursor:pointer; display:inline-flex; align-items:center;">
            📷 Pic
            <input type="file" id="foodPicInput" accept="image/*" style="display:none;" onchange="window.scanFoodPic(this)" />
          </label>
          <button type="button" class="t-btn" style="background:linear-gradient(90deg,#10b981,#059669);" onclick="window.analyzeFoodText()">Check Kcal</button>
        </div>
        <div id="foodPicPreview" style="margin-top:8px;"></div>
        <div id="foodResultBox" style="margin-top:10px; font-size:13px; color:#fbbf24; font-weight:700;"></div>
      </div>

      <div class="card">
        <div class="ex-title">🧮 Smart BMI, Ideal Weight &amp; Age Diet Planner</div>
        <div class="ex-tip" style="margin-bottom:10px;">Enter Age, Height, Weight &amp; Goal to get BMI, Ideal Weight &amp; Custom Diet Plan:</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
          <div>
            <label style="font-size:11px; color:#94a3b8; font-weight:700;">Age (Years)</label>
            <input type="number" id="bmiAge" value="28" style="width:100%; margin-top:3px;" />
          </div>
          <div>
            <label style="font-size:11px; color:#94a3b8; font-weight:700;">Height (cm)</label>
            <input type="number" id="bmiHeight" value="170" style="width:100%; margin-top:3px;" />
          </div>
          <div>
            <label style="font-size:11px; color:#94a3b8; font-weight:700;">Current Weight (kg)</label>
            <input type="number" step="0.1" id="bmiWeight" value="64.1" style="width:100%; margin-top:3px;" />
          </div>
          <div>
            <label style="font-size:11px; color:#94a3b8; font-weight:700;">Goal</label>
            <select id="bmiGoal" style="width:100%; margin-top:3px; background:#050914; border:1px solid #334155; color:#fff; padding:8px; border-radius:10px; font-weight:700;">
              <option value="cut">Fat Loss / Lean Cut</option>
              <option value="maintain">Maintain Fit</option>
              <option value="bulk">Lean Muscle Gain</option>
            </select>
          </div>
        </div>
        <button type="button" class="save-sheet-btn" onclick="window.calculateSmartBMI()">⚡ Calculate BMI &amp; Generate Diet Plan</button>
        <div id="bmiOutputBox" style="margin-top:12px; font-size:13px; line-height:1.6; color:#e2e8f0;"></div>
      </div>
    `;
    container.insertBefore(smartSec, sig);
  }

  const FOOD_DB = [
    { keys: ["idli"], name: "Idli (1 piece)", kcal: 58, prot: 2 },
    { keys: ["dosa", "masala dosa"], name: "Plain/Chapati Dosa (1)", kcal: 120, prot: 3.5 },
    { keys: ["chapati", "roti"], name: "Chapati / Roti (1 medium)", kcal: 105, prot: 3 },
    { keys: ["rice", "annam"], name: "Cooked White/Brown Rice (1 cup)", kcal: 205, prot: 4 },
    { keys: ["chicken"], name: "Chicken Breast/Curry (100g)", kcal: 165, prot: 31 },
    { keys: ["egg", "eggs"], name: "Whole Boiled/Omelette Egg (1)", kcal: 75, prot: 6.3 },
    { keys: ["egg white"], name: "Egg White (1)", kcal: 17, prot: 3.6 },
    { keys: ["soya", "soya chunks"], name: "Soya Chunks (50g raw)", kcal: 172, prot: 26 },
    { keys: ["paneer"], name: "Paneer (100g)", kcal: 265, prot: 18 },
    { keys: ["dal", "pappu"], name: "Thick Dal / Pappu (1 bowl)", kcal: 150, prot: 8 },
    { keys: ["curd", "yogurt"], name: "Curd / Perugu (1 cup)", kcal: 98, prot: 5 },
    { keys: ["sprouts"], name: "Moong/Chana Sprouts (1 cup)", kcal: 110, prot: 8 },
    { keys: ["biryani"], name: "Chicken Biryani (1 plate)", kcal: 580, prot: 28 },
    { keys: ["oats"], name: "Oats (50g dry)", kcal: 190, prot: 6.5 },
    { keys: ["banana"], name: "Banana (1 medium)", kcal: 105, prot: 1.3 },
    { keys: ["milk"], name: "Toned Milk (1 glass 250ml)", kcal: 125, prot: 8 },
    { keys: ["whey", "protein"], name: "Whey Protein (1 scoop)", kcal: 120, prot: 24 },
    { keys: ["almond", "almonds", "badam"], name: "Almonds / Badam (5 pcs)", kcal: 35, prot: 1.3 },
    { keys: ["chana", "roasted chana"], name: "Roasted Chana (40g)", kcal: 145, prot: 8 }
  ];

  window.analyzeFoodText = function(overrideText) {
    const raw = (overrideText || document.getElementById("foodQueryInput").value).trim().toLowerCase();
    const box = document.getElementById("foodResultBox");
    if (!raw) { box.innerHTML = "⚠️ Please type a food item name first!"; return; }

    let mult = 1;
    const gramMatch = raw.match(/(\d+)\s*(g|gm|grams)/);
    const numMatch = raw.match(/^(\d+(\.\d+)?)/);
    if (gramMatch) mult = parseFloat(gramMatch[1]) / 100;
    else if (numMatch) mult = parseFloat(numMatch[1]);

    const found = FOOD_DB.find(f => f.keys.some(k => raw.includes(k)));
    if (found) {
      const k = Math.round(found.kcal * mult);
      const p = Math.round(found.prot * mult * 10) / 10;
      box.innerHTML = `
        <div style="background:#060b19; border:1px solid #38bdf8; padding:10px; border-radius:10px;">
          <div style="color:#fff; font-size:14px;">🍽️ ${found.name} (×${mult})</div>
          <div style="color:#38bdf8; margin:4px 0;">🔥 Calories: <b>${k} kcal</b> &nbsp;|&nbsp; 💪 Protein: <b>${p}g</b></div>
          <button type="button" class="t-btn" style="margin:4px 0 0 0; background:#10b981;" onclick="window.logExtraFood('${found.name}', ${k}, ${p})">+ Add to Today's Food Intake</button>
        </div>`;
    } else {
      box.innerHTML = `⚠️ "${raw}" not in offline list — enter custom calories below:<br/>
        <div style="display:flex; gap:6px; margin-top:6px;">
          <input type="number" id="customFoodKcal" placeholder="kcal" style="width:80px;" />
          <input type="number" id="customFoodProt" placeholder="Prot (g)" style="width:80px;" />
          <button type="button" class="t-btn" onclick="window.logExtraFood('${raw}', +document.getElementById('customFoodKcal').value, +document.getElementById('customFoodProt').value)">+ Add</button>
        </div>`;
    }
  };

  window.scanFoodPic = function(input) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById("foodPicPreview").innerHTML = `<img src="${e.target.result}" style="max-height:110px; border-radius:10px; border:1px solid #38bdf8;" />`;
      const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]/g, " ");
      const matched = FOOD_DB.find(f => f.keys.some(k => cleanName.toLowerCase().includes(k)));
      if (matched) {
        document.getElementById("foodQueryInput").value = matched.keys[0];
        window.analyzeFoodText(matched.keys[0]);
      } else {
        document.getElementById("foodResultBox").innerHTML = `📷 Photo loaded! Select what food is in the pic:<br/>
          <div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:6px;">
            ${["150g chicken", "3 eggs", "2 idli", "1 cup rice", "2 chapati", "1 plate biryani", "50g soya"].map(item =>
              `<button type="button" class="step-chip" onclick="document.getElementById('foodQueryInput').value='${item}'; window.analyzeFoodText('${item}')">${item}</button>`
            ).join("")}
          </div>`;
      }
    };
    reader.readAsDataURL(file);
  };

  window.logExtraFood = function(name, kcal, prot) {
    if (!kcal) return;
    const todayKey = "extraFood_" + new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    const cur = JSON.parse(localStorage.getItem(todayKey) || '{"kcal":0,"prot":0}');
    cur.kcal += kcal;
    cur.prot += prot;
    localStorage.setItem(todayKey, JSON.stringify(cur));    alert(`✅ Added ${name} (+${kcal} kcal, +${prot}g Protein) to today's log!`);
    if (typeof updateFitPalStats === "function") updateFitPalStats();
  };

  window.calculateSmartBMI = function() {
    const age = parseInt(document.getElementById("bmiAge").value, 10) || 28;
    const hCm = parseFloat(document.getElementById("bmiHeight").value) || 170;
    const wt = parseFloat(document.getElementById("bmiWeight").value) || 64;
    const goal = document.getElementById("bmiGoal").value;

    const hM = hCm / 100;
    const bmi = (wt / (hM * hM)).toFixed(1);
    const idealMin = Math.round(19.5 * hM * hM * 10) / 10;
    const idealMax = Math.round(23.5 * hM * hM * 10) / 10;

    let status = "Normal / Fit ✅";
    if (bmi < 18.5) status = "Underweight ⚠️";
    else if (bmi >= 25 && bmi < 30) status = "Overweight ⚠️";
    else if (bmi >= 30) status = "Obese 🚨";

    const bmr = Math.round(10 * wt + 6.25 * hCm - 5 * age + 5);
    const tdee = Math.round(bmr * 1.45);
    let recKcal = tdee;
    let planText = "";

    if (goal === "cut") {
      recKcal = Math.max(1450, tdee - 450);
      planText = "• Morning: Black Coffee + 5 Almonds\n• Breakfast: 4 Egg Whites + 2 Whole Eggs + Sprouts\n• Lunch: 1 Small Cup Rice + 150g Chicken/Soya + Curd\n• Dinner: 2 Thin Rotis + 100g Chicken/Paneer + Salad (No Rice)";
    } else if (goal === "bulk") {
      recKcal = tdee + 300;
      planText = "• Morning: Banana + Oats + Milk\n• Breakfast: 4 Whole Eggs + 3 Rotis\n• Lunch: 1.5 Cups Rice + 180g Chicken/Paneer + Dal + Curd\n• Dinner: 3 Rotis + 150g Chicken/Soya + Veggies";
    } else {
      planText = "• Balanced 3 Meals + 1 Protein Snack • Keep Sugar & Deep-Fried food minimal.";
    }
    const recProt = Math.round(wt * 1.9);

    document.getElementById("bmiOutputBox").innerHTML = `
      <div style="background:#060b19; border:1px solid #10b981; padding:12px; border-radius:12px;">
        <div style="font-size:15px; font-weight:900; color:#38bdf8;">📊 BMI: ${bmi} (${status})</div>
        <div style="color:#fbbf24; font-weight:700; margin-top:4px;">🎯 Ideal Weight for ${hCm}cm (Age ${age}): <b>${idealMin} kg – ${idealMax} kg</b></div>
        <div style="color:#10b981; font-weight:700; margin-top:4px;">🔥 Recommended Daily Target: <b>${recKcal} kcal/day</b> | 💪 Protein: <b>${recProt}g/day</b></div>
        <div style="margin-top:8px; padding-top:8px; border-top:1px solid #1e293b; white-space:pre-line; font-size:12.5px;"><b>🥗 Suggested Diet Plan:</b>\n${planText}</div>
      </div>`;
  };
})();

