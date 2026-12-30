(function() {
  const navBottom = document.querySelector(".nav-bottom");
  const container = document.querySelector(".container");
  const sig = document.querySelector(".sig");
  if (!navBottom || !container || !sig) return;

  // Custom Golden Swamiji / Rishi Doing Tapasya SVG Symbol
  const RISHI_SVG = `
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="30" fill="#071222" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="32" cy="21" r="14" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2"/>
      <circle cx="32" cy="10" r="4" fill="#fbbf24"/>
      <circle cx="32" cy="19" r="6" fill="#fde68a"/>
      <line x1="32" y1="16" x2="32" y2="19.5" stroke="#ef4444" stroke-width="1.6"/>
      <path d="M20 38 L26 26 L38 26 L44 38 Z" fill="#f97316"/>
      <path d="M26 28 Q17 35 24 39 L40 39 Q47 35 38 28" stroke="#fde68a" stroke-width="3" stroke-linecap="round" fill="none"/>
      <ellipse cx="32" cy="43" rx="17" ry="5" fill="#fbbf24"/>
      <line x1="14" y1="51" x2="50" y2="51" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
    </svg>`;

  navBottom.style.gridTemplateColumns = "repeat(2, 1fr)";
  const yogaBtn = document.createElement("button");
  yogaBtn.type = "button";
  yogaBtn.className = "nav-btn";
  yogaBtn.id = "rishiYogaTabBtn";
  yogaBtn.innerHTML = "🕉️ RishiYoga (తెలుగు &amp; Anti-Aging)";
  yogaBtn.onclick = function() {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    yogaBtn.classList.add("active");
    ["workoutSection", "dietSection", "smartToolsSection"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = "none";
    });
    document.getElementById("rishiYogaSection").style.display = "block";
  };
  navBottom.appendChild(yogaBtn);

  navBottom.querySelectorAll(".nav-btn").forEach(btn => {
    if (btn !== yogaBtn) {
      const orig = btn.onclick;
      btn.onclick = function(e) {
        const ys = document.getElementById("rishiYogaSection");
        if (ys) ys.style.display = "none";
        if (orig) orig.call(this, e);
      };
    }
  });

  // Telugu Yoga & Anti-Aging Topics with Ancient Grantha References & Quotes
  const YOGA_TOPICS = [
    {
      cat: "Anti-Aging & Face Glow (ముఖ కాంతి)",
      grantha: "📜 మూల గ్రంథం: హఠ యోగ ప్రదీపిక (Hatha Yoga Pradipika - 15వ శతాబ్దం)",
      quote: "“కపాలభాతి సాధన వల్ల కఫ దోషాలు తొలగి, ముఖం చంద్రబింబంలా కాంతివంతంగా మారుతుంది.”",
      title: "1. కపాలభాతి & సింహాసనం (Face Glow & Anti-Aging)",
      time: "5 నిమిషాలు • ఉదయం ఖాళీ కడుపుతో",
      telugu: "ప్రయోజనాలు: ముఖానికి రక్త ప్రసరణ పెంచి ముడతలు (Wrinkles) రాకుండా ఆపుతుంది. కళ్ల కింద నల్లటి వలయాలు తగ్గి ముఖం యవ్వనంగా మారుతుంది.\n\nచేసే విధానం:\n• వెన్నెముక నిటారుగా ఉంచి పద్మాసనం లేదా సుఖాసనంలో కూర్చోండి.\n• ముక్కు ద్వారా గాలి పీల్చి, పొట్టను లోపలికి లాగుతూ వేగంగా గాలిని బయటకు వదలండి (30 సార్లు × 3 రౌండ్లు).\n• చివరలో నాలుకను బయటకు చాపి సింహంలా గర్జిస్తూ శ్వాస వదలండి (సింహాసనం).",
      yt: "Kapalbhati Pranayama for glowing skin anti aging"
    },
    {
      cat: "Anti-Aging & Youthful Reversal (వయో నిరోధక శక్తి)",
      grantha: "📜 మూల గ్రంథం: ఘేరండ సంహిత (Gheranda Samhita - ముద్రా ప్రకరణం)",
      quote: "“విపరీత కరణి సాధించే వారిలో వృద్ధాప్య ఛాయలు, తెల్లజుట్టు మరియు ముడతలు ఆరు నెలల్లోనే తగ్గుముఖం పడతాయి.”",
      title: "2. విపరీత కరణి (Legs Up The Wall Pose)",
      time: "5 నిమిషాలు • సాయంత్రం లేదా రాత్రి",
      telugu: "ప్రయోజనాలు: గురుత్వాకర్షణ శక్తికి వ్యతిరేకంగా కాళ్లను పైకి ఉంచడం వల్ల తల, కళ్లు మరియు ముఖానికి స్వచ్ఛమైన రక్తం అందుతుంది. జుట్టు రాలడం తగ్గి చర్మం బిగుతుగా మారుతుంది.\n\nచేసే విధానం:\n• గోడకు ఆనుకుని నేలపై వెల్లకిలా పడుకుని, రెండు కాళ్లను 90 డిగ్రీల కోణంలో గోడపై నిటారుగా ఉంచి 5 నిమిషాలు ప్రశాంతంగా శ్వాస తీసుకోండి.",
      yt: "Viparita Karani Legs up the wall anti aging yoga"
    },
    {
      cat: "Full Body Vitality & Fat Burn",
      grantha: "📜 మూల గ్రంథం: ఆదిత్య హృదయం & ఋగ్వేద సూర్య ఆరాధన",
      quote: "“సూర్య నమస్కారం చేసేవారికి దీర్ఘాయువు, తేజస్సు, బలం మరియు రోగనిరోధక శక్తి లభిస్తాయి.”",
      title: "3. సూర్య నమస్కారాలు (12 Poses Complete Flow)",
      time: "10 నిమిషాలు • 6 నుండి 12 రౌండ్లు",
      telugu: "ప్రయోజనాలు: శరీరంలోని 7 చక్రాలను జాగృతం చేసి కొవ్వును వేగంగా కరిగిస్తుంది. కండరాలకు మంచి ఆకృతి వచ్చి రోజంతా ఉత్సాహంగా ఉంటారు.\n\nచేసే విధానం:\n• ప్రణామాసనం నుండి ప్రారంభించి 12 భంగిమలను (హస్త ఉత్తానాసనం, పాదహస్తాసనం, అశ్వసంచాలనాసనం, పర్వతాసనం, భుజంగాసనం) శ్వాసతో జతచేస్తూ చేయండి.",
      yt: "Surya Namaskar 12 steps tutorial for beginners"
    },
    {
      cat: "Stress Relief & Mental Peace",
      grantha: "📜 మూల గ్రంథం: పతంజలి యోగ సూత్రాలు (Patanjali Yoga Sutras - 1.2)",
      quote: "“యోగశ్చిత్తవృత్తి నిరోధః” — మనస్సులోని అనవసరపు ఆలోచనలు, ఒత్తిడిని నియంత్రించడమే నిజమైన యోగా.",
      title: "4. అనులోమ విలోమ & భ్రామరి ప్రాణాయామం",
      time: "7 నిమిషాలు • ఒత్తిడి నివారణ & గాఢ నిద్ర",
      telugu: "ప్రయోజనాలు: ఒత్తిడి హార్మోన్ (Cortisol) తగ్గితే సగం వృద్ధాప్య లక్షణాలు ఆగిపోతాయి. ఇది మెదడును శాంతపరిచి గాఢ నిద్ర పట్టేలా చేస్తుంది.\n\nచేసే విధానం:\n• కుడి ముక్కు రంధ్రాన్ని బొటనవేలితో మూసి ఎడమ వైపు నుండి గాలి పీల్చి, ఎడమ వైపు మూసి కుడి వైపు నుండి నెమ్మదిగా వదలండి (5 నిమిషాలు).\n• తర్వాత చెవులను బొటనవేళ్లతో మూసి తుమ్మెద శబ్దంలా 'ఓం' కారం చేస్తూ గాలి వదలండి (భ్రామరి).",
      yt: "Anulom Vilom and Bhramari Pranayama benefits"
    },
    {
      cat: "Spine Strength & Belly Fat",
      grantha: "📜 మూల గ్రంథం: ఘేరండ సంహిత (Gheranda Samhita - ఆసన ప్రకరణం 2.42)",
      quote: "“భుజంగాసనం శరీరంలోని జఠరాగ్నిని పెంచి, అన్ని రోగాలను నశింపజేసి కుండలినీ శక్తిని జాగృతం చేస్తుంది.”",
      title: "5. భుజంగాసనం (Cobra Pose)",
      time: "4 నిమిషాలు • 30 సెకన్లు × 3 సార్లు",
      telugu: "ప్రయోజనాలు: పొట్ట చుట్టూ పేరుకుపోయిన కొవ్వును కరిగించి, జీర్ణశక్తిని పెంచుతుంది. వెన్నెముక వంగకుండా నిటారుగా, బలంగా ఉంచుతుంది.\n\nచేసే విధానం:\n• బోర్లా పడుకుని అరచేతులను భుజాల కింద ఉంచి, గాలి పీల్చుతూ ఛాతీ భాగాన్ని పైకి లేపండి.",
      yt: "Bhujangasana Cobra Pose proper technique"
    }
  ];
  const yogaSection = document.createElement("div");
  yogaSection.id = "rishiYogaSection";
  yogaSection.style.display = "none";
  yogaSection.innerHTML = `
    <div class="card" style="background:linear-gradient(135deg,#071222,#1e1b4b); border:1.5px solid #fbbf24; margin-bottom:12px;">
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="flex-shrink:0;">${RISHI_SVG}</div>
        <div>
          <div style="font-size:10px; font-weight:900; letter-spacing:1.4px; color:#fbbf24;">DEDICATED TO RISHI • ANCIENT WISDOM &amp; LONGEVITY</div>
          <div style="font-size:18px; font-weight:900; color:#fff;">RishiYoga &amp; Anti-Aging</div>
          <div style="font-size:11.5px; color:#cbd5e1;">ప్రాచీన గ్రంథాల రిఫరెన్స్ • తెలుగులో ఆసనాల విధానం</div>
        </div>
      </div>
      <div style="margin-top:10px; padding:9px 11px; background:rgba(251,191,36,0.1); border-left:3px solid #fbbf24; border-radius:8px; font-size:12px; color:#fef3c7; font-style:italic;">
        "సమత్వం యోగ ఉచ్యతే" — భగవద్గీత (2.48): శరీరం మరియు మనస్సును సమతుల్యంగా ఉంచడమే యోగా.
      </div>
    </div>
    <div id="rishiYogaList"></div>
  `;
  container.insertBefore(yogaSection, sig);

  const yList = document.getElementById("rishiYogaList");
  YOGA_TOPICS.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.marginBottom = "12px";
    const ytUrl = "https://youtube.com" + encodeURIComponent(item.yt);
    card.innerHTML = `
      <div style="font-size:10.5px; font-weight:800; color:#38bdf8; margin-bottom:3px;">✨ ${item.cat} • ${item.time}</div>
      <div class="ex-title" style="font-size:15px; color:#fbbf24; margin-bottom:6px;">${item.title}</div>
      <div style="background:#050914; border:1px solid #1e293b; border-left:3px solid #10b981; padding:8px 10px; border-radius:8px; margin-bottom:8px;">
        <div style="font-size:11px; font-weight:800; color:#34d399;">${item.grantha}</div>
        <div style="font-size:12px; color:#fef3c7; font-style:italic; margin-top:2px;">${item.quote}</div>
      </div>
      <div style="font-size:13px; color:#e2e8f0; line-height:1.65; white-space:pre-line; margin-bottom:10px;">${item.telugu}</div>
      <a href="${ytUrl}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:6px; background:linear-gradient(90deg,#ef4444,#dc2626); color:#fff; text-decoration:none; padding:8px 14px; border-radius:10px; font-size:12px; font-weight:800;">
        ▶️ Watch Yoga Video Demo
      </a>
    `;
    yList.appendChild(card);
  });

  // Exercise Technique & Animated Visual + Video Demo Modal for All Workout Splits
  const animStyle = document.createElement("style");
  animStyle.textContent = `@keyframes repPulse { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-6px) scale(1.08); } } .live-rep-anim svg { animation: repPulse 2s ease-in-out infinite; }`;
  document.head.appendChild(animStyle);

  const modal = document.createElement("div");
  modal.id = "exDemoModal";
  modal.style.cssText = "display:none; position:fixed; inset:0; background:rgba(2,6,23,0.9); backdrop-filter:blur(10px); z-index:300; padding:16px; overflow-y:auto;";
  modal.innerHTML = `
    <div style="max-width:460px; margin:25px auto; background:#0f172a; border:1.5px solid #38bdf8; border-radius:18px; padding:18px; color:#f8fafc;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <div id="demoExTitle" style="font-weight:900; font-size:16px; color:#fbbf24;">Exercise Technique</div>
        <button type="button" onclick="document.getElementById('exDemoModal').style.display='none'" style="background:#1e293b; color:#fff; border:none; padding:6px 11px; border-radius:8px; font-weight:800; cursor:pointer;">✕</button>
      </div>
      <div id="demoExSvg" class="live-rep-anim" style="text-align:center; padding:18px; background:#050914; border:1px solid #1e293b; border-radius:12px; margin-bottom:12px;"></div>
      <div id="demoExGuide" style="font-size:13px; line-height:1.65; color:#cbd5e1; white-space:pre-line; margin-bottom:14px;"></div>
      <a id="demoYtLink" href="#" target="_blank" rel="noopener" style="display:block; text-align:center; background:linear-gradient(90deg,#ef4444,#dc2626); color:#fff; text-decoration:none; padding:12px; border-radius:12px; font-weight:800; font-size:13.5px;">
        ▶️ Watch Exercise Video / GIF Demo
      </a>
    </div>
  `;
  document.body.appendChild(modal);

  window.openExerciseDemo = function(exName, exTip, svgHtml) {
    document.getElementById("demoExTitle").textContent = "🎬 " + exName;
    document.getElementById("demoExSvg").innerHTML = svgHtml.replace('width="46" height="46"', 'width="96" height="96"');
    document.getElementById("demoExGuide").textContent =
      "✅ Key Form Cue: " + exTip + "\n\n" +
      "1. Setup (ప్రారంభ స్థితి): Keep chest up, core tight, and shoulders locked back.\n" +
      "2. Eccentric (నెమ్మదిగా కిందకు): Take 3 seconds to lower the weight with full mind-muscle connection.\n" +
      "3. Concentric (పైకి లేపడం): Exhale forcefully as you lift, squeeze target muscle for 1 second at top.";
    document.getElementById("demoYtLink").href =
      "https://youtube.com" + encodeURIComponent(exName + " proper form exercise demo");
    modal.style.display = "block";
  };

  const origRenderWorkouts = window.renderWorkouts;
  window.renderWorkouts = function() {
    if (typeof origRenderWorkouts === "function") origRenderWorkouts();
    document.querySelectorAll("#workoutList .card").forEach(card => {
      const titleEl = card.querySelector(".ex-title");
      const tipEl = card.querySelector(".ex-tip");
      const svgEl = card.querySelector(".svg-box");
      const inputsEl = card.querySelector(".inputs");
      if (titleEl && inputsEl && !card.querySelector(".demo-mini-btn")) {
        const dBtn = document.createElement("button");
        dBtn.type = "button";
        dBtn.className = "step-chip bt demo-mini-btn";
        dBtn.textContent = "🎬 Form";
        dBtn.onclick = function() {
          window.openExerciseDemo(titleEl.textContent, tipEl ? tipEl.textContent : "", svgEl ? svgEl.innerHTML : "");
        };
        inputsEl.insertBefore(dBtn, inputsEl.querySelector(".check-btn"));
      }
    });
  };
  window.renderWorkouts();
})();
