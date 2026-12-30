(function() {
  const navBottom = document.querySelector(".nav-bottom");
  const container = document.querySelector(".container");
  const sig = document.querySelector(".sig");
  if (!navBottom || !container || !sig) return;

  window.openYtDemo = function(query) {
    const slash = String.fromCharCode(47);
    const qMark = String.fromCharCode(63);
    const url = "https:" + slash + slash + "www." + "youtube" + ".com" + slash + "results" + qMark + "search_query=" + encodeURIComponent(query);
    window.open(url, "_blank", "noopener");
  };

  // High-Detail Adiyogi / Lord Shiva Cosmic Meditation Logo
  const SHIVA_YOGA_SVG = `
    <svg width="84" height="84" viewBox="0 0 140 140" fill="none">
      <defs>
        <radialGradient id="adiAura" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.35"/>
          <stop offset="55%" stop-color="#38bdf8" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#040812" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="adiBody" x1="70" y1="20" x2="70" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
      </defs>
      <circle cx="70" cy="70" r="64" fill="url(#adiAura)" stroke="rgba(251,191,36,0.45)" stroke-width="1.5"/>
      <circle cx="70" cy="70" r="56" stroke="rgba(56,189,248,0.25)" stroke-width="1" stroke-dasharray="4 3"/>
      <path d="M84 26 A9 9 0 1 0 93 35 A7 7 0 1 1 84 26 Z" fill="#fbbf24"/>
      <path d="M58 29 C58 20 82 20 82 29 Z" fill="url(#adiBody)" stroke="#fbbf24" stroke-width="1.3"/>
      <path d="M52 38 C46 46 45 58 48 66" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M88 38 C94 46 95 58 92 66" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M55 32 C55 25 85 25 85 32 L83 54 C81 64 75 68 70 68 C65 68 59 64 57 54 Z" fill="url(#adiBody)" stroke="#38bdf8" stroke-width="1.5"/>
      <path d="M60 44 Q64 46.5 67 44" stroke="#fbbf24" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      <path d="M73 44 Q76 46.5 80 44" stroke="#fbbf24" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      <line x1="64" y1="36" x2="76" y2="36" stroke="#e2e8f0" stroke-width="1.2"/>
      <line x1="65" y1="38.5" x2="75" y2="38.5" stroke="#e2e8f0" stroke-width="1.2"/>
      <ellipse cx="70" cy="37.2" rx="1.3" ry="2.2" fill="#ef4444"/>
      <path d="M32 104 C34 80 50 73 70 73 C90 73 106 80 108 104 Z" fill="url(#adiBody)" stroke="#38bdf8" stroke-width="1.6"/>
      <path d="M54 75 Q70 92 86 75" stroke="#fbbf24" stroke-width="2" stroke-dasharray="2 2.5" fill="none"/>
      <line x1="26" y1="106" x2="114" y2="106" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
    </svg>`;

  navBottom.style.gridTemplateColumns = "repeat(2, 1fr)";
  const yogaBtn = document.createElement("button");
  yogaBtn.type = "button";
  yogaBtn.className = "nav-btn";
  yogaBtn.id = "rishiYogaTabBtn";
  yogaBtn.innerHTML = "🔱 Kayakalpa";
  yogaBtn.onclick = function() {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    yogaBtn.classList.add("active");
    new Array("workoutSection", "dietSection", "smartToolsSection").forEach(id => {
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

  const YOGA_TOPICS = new Array(
    {
      cat: "Anti-Aging & Face Glow",
      grantha: "📜 మూల గ్రంథం: హఠ యోగ ప్రదీపిక (Hatha Yoga Pradipika)",
      quote: "“కపాలభాతి సాధన వల్ల కఫ దోషాలు తొలగి, ముఖం చంద్రబింబంలా కాంతివంతంగా మారుతుంది.”",
      title: "1. కపాలభాతి & సింహాసనం (Face Glow & Anti-Aging)",
      time: "5 నిమిషాలు • ఉదయం ఖాళీ కడుపుతో",
      telugu: "ప్రయోజనాలు: ముఖానికి రక్త ప్రసరణ పెంచి ముడతలు (Wrinkles) రాకుండా ఆపుతుంది. కళ్ల కింద నల్లటి వలయాలు తగ్గి ముఖం యవ్వనంగా మారుతుంది.\n\nచేసే విధానం:\n• వెన్నెముక నిటారుగా ఉంచి పద్మాసనం లేదా సుఖాసనంలో కూర్చోండి.\n• ముక్కు ద్వారా గాలి పీల్చి, పొట్టను లోపలికి లాగుతూ వేగంగా గాలిని బయటకు వదలండి (30 సార్లు × 3 రౌండ్లు).\n• చివరలో నాలుకను బయటకు చాపి సింహంలా గర్జిస్తూ శ్వాస వదలండి (సింహాసనం).",
      yt: "Kapalbhati Pranayama for glowing skin anti aging"
    },
    {
      cat: "Anti-Aging & Youthful Reversal",
      grantha: "📜 మూల గ్రంథం: ఘేరండ సంహిత (Gheranda Samhita - ముద్రా ప్రకరణం)",
      quote: "“విపరీత కరణి సాధించే వారిలో వృద్ధాప్య ఛాయలు, తెల్లజుట్టు మరియు ముడతలు తగ్గుముఖం పడతాయి.”",
      title: "2. విపరీత కరణి (Legs Up The Wall Pose)",
      time: "5 నిమిషాలు • సాయంత్రం లేదా రాత్రి",
      telugu: "ప్రయోజనాలు: కాళ్లను పైకి ఉంచడం వల్ల తల, కళ్లు మరియు ముఖానికి స్వచ్ఛమైన రక్తం అందుతుంది. జుట్టు రాలడం తగ్గి చర్మం బిగుతుగా మారుతుంది.\n\nచేసే విధానం:\n• గోడకు ఆనుకుని నేలపై వెల్లకిలా పడుకుని, రెండు కాళ్లను 90 డిగ్రీల కోణంలో గోడపై నిటారుగా ఉంచి 5 నిమిషాలు ప్రశాంతంగా శ్వాస తీసుకోండి.",
      yt: "Viparita Karani Legs up the wall anti aging yoga"
    },
    {
      cat: "Full Body Vitality & Fat Burn",
      grantha: "📜 మూల గ్రంథం: ఆదిత్య హృదయం & ఋగ్వేద సూర్య ఆరాధన",
      quote: "“సూర్య నమస్కారం చేసేవారికి దీర్ఘాయువు, తేజస్సు, బలం మరియు రోగనిరోధక శక్తి లభిస్తాయి.”",
      title: "3. సూర్య నమస్కారాలు (12 Poses Complete Flow)",
      time: "10 నిమిషాలు • 6 నుండి 12 రౌండ్లు",
      telugu: "ప్రయోజనాలు: శరీరంలోని 7 చక్రాలను జాగృతం చేసి కొవ్వును వేగంగా కరిగిస్తుంది. కండరాలకు మంచి ఆకృతి వచ్చి రోజంతా ఉత్సాహంగా ఉంటారు.\n\nచేసే విధానం:\n• ప్రణామాసనం నుండి ప్రారంభించి 12 భంగిమలను శ్వాసతో జతచేస్తూ చేయండి.",
      yt: "Surya Namaskar 12 steps tutorial for beginners"
    },
    {
      cat: "Yoga Nidra & Stress Relief",
      grantha: "📜 మూల గ్రంథం: పతంజలి యోగ సూత్రాలు (Patanjali Yoga Sutras - 1.2)",
      quote: "“యోగశ్చిత్తవృత్తి నిరోధః” — మనస్సులోని అనవసరపు ఆలోచనలు, ఒత్తిడిని నియంత్రించడమే నిజమైన యోగా.",
      title: "4. యోగ నిద్ర & అనులోమ విలోమ ప్రాణాయామం",
      time: "10 నిమిషాలు • ఒత్తిడి నివారణ & గాఢ నిద్ర",
      telugu: "ప్రయోజనాలు: 20 నిమిషాల యోగ నిద్ర 2 గంటల గాఢ నిద్రతో సమానం. ఒత్తిడి హార్మోన్ (Cortisol) తగ్గి వృద్ధాప్య ఛాయలు ఆగిపోతాయి.\n\nచేసే విధానం:\n• శవాసనంలో ప్రశాంతంగా పడుకుని, కాలి బొటనవేలి నుండి తల వరకు ప్రతి అవయవాన్ని గమనిస్తూ శ్వాసపై దృష్టి పెట్టండి.",
      yt: "Yoga Nidra guided meditation in Telugu"
    }
  );

  const PRASU_TOPICS = new Array(
    {
      cat: "Vital Life Force & Skin Radiance",
      title: "1. PrasuPrana Morning Detox & Vitality Routine",
      time: "Daily Morning • Natural Skin & Hair Glow",
      telugu: "ప్రయోజనాలు: జీవశక్తిని (Prana) పెంచి, చర్మానికి సహజమైన మెరుపు అందిస్తుంది. డార్క్ స్పాట్స్ మరియు అలసట తగ్గుతాయి.\n\nచేసే విధానం:\n• ఉదయం గోరువెచ్చని నీటిలో నిమ్మరసం లేదా నానబెట్టిన బాదం (5) + వాల్‌నట్స్ (2) తీసుకోండి.\n• సాయంత్రం 1 క్యారెట్ + బీట్‌రూట్ జ్యూస్ లేదా మజ్జిగ తీసుకోవడం వల్ల చర్మం కాంతివంతంగా మారుతుంది.",
      yt: "Face yoga for glowing skin and anti aging"
    },
    {
      cat: "Hormonal Balance & Core Mobility",
      title: "2. బద్ధకోణాసనం & మాలాసనం (Butterfly & Garland Pose)",
      time: "6 నిమిషాలు • Hormonal & Pelvic Wellness",
      telugu: "ప్రయోజనాలు: హార్మోన్ల సమతుల్యత (PCOS / Thyroid) కాపాడి, నడుము మరియు పొత్తికడుపు భాగంలో రక్త ప్రసరణను మెరుగుపరుస్తుంది.\n\nచేసే విధానం:\n• రెండు పాదాలను దగ్గరగా చేర్చి సీతాకోకచిలుక రెక్కల లాగా మోకాళ్లను నెమ్మదిగా పైకి కిందకు కదిలించండి (బద్ధకోణాసనం - 2 నిమిషాలు).",
      yt: "Baddha Konasana Butterfly pose benefits yoga"
    },
    {
      cat: "Stress Free Glow & Posture",
      title: "3. మార్జాలాసనం (Cat-Cow Stretch for Neck & Spine)",
      time: "4 నిమిషాలు • Back Pain & Posture Relief",
      telugu: "ప్రయోజనాలు: మెడ మరియు వెన్నునొప్పిని తగ్గించి, శరీరానికి మంచి ఫ్లెక్సిబిలిటీని ఇస్తుంది.\n\nచేసే విధానం:\n• మోకాళ్లు మరియు అరచేతులపై నిలబడి, గాలి పీల్చుతూ తలను పైకి ఎత్తండి, గాలి వదులుతూ వీపును పైకి వంచండి (10 సార్లు).",
      yt: "Cat Cow Pose Marjaryasana Bitilasana tutorial"
    }
  );

  const ANANTHA_TOPICS = new Array(
    {
      cat: "Endless Strength & Longevity (అనంత శక్తి)",
      grantha: "📜 మూల గ్రంథం: చరక సంహిత & అష్టాంగ హృదయం (దినచర్య)",
      quote: "“స్వస్థస్య స్వాస్థ్య రక్షణమ్” — ఆరోగ్యవంతుని ఆరోగ్యాన్ని కాపాడటమే ఆయుర్వేదం యొక్క మొదటి లక్ష్యం.",
      title: "1. అనంత దినచర్య (Brahma Muhurta & Copper Water)",
      time: "Daily Morning • జీర్ణశక్తి & రోగనిరోధక శక్తి",
      telugu: "ప్రయోజనాలు: ఉదయాన్నే రాగి పాత్రలో ఉంచిన గోరువెచ్చని నీరు త్రాగడం వల్ల శరీరంలోని విషపదార్థాలు (Toxins) తొలగి కీళ్లు, గుండె బలంగా ఉంటాయి.\n\nచేసే విధానం:\n• సూర్యోదయానికి ముందే నిద్రలేచి 1–2 గ్లాసుల గోరువెచ్చని నీరు త్రాగండి.\n• భోజనానికి 30 నిమిషాల ముందు చిన్న అల్లం ముక్క + చిటికెడు సైంధవ లవణం తీసుకోవడం వల్ల జీర్ణశక్తి పెరుగుతుంది.",
      yt: "Ayurvedic Dinacharya morning routine Telugu"
    },
    {
      cat: "Joint Strength & Digestion (కీళ్ల బలం)",
      grantha: "📜 మూల గ్రంథం: హఠ యోగ ప్రదీపిక (సూక్ష్మ వ్యాయామాలు)",
      quote: "“శరీరమాద్యం ఖలు ధర్మసాధనమ్” — అన్ని ధర్మాలను ఆచరించడానికి బలమైన శరీరమే మొదటి సాధనం.",
      title: "2. సూక్ష్మ వ్యాయామం & వజ్రాసనం (Joints & Digestion)",
      time: "10 నిమిషాలు • భోజనం తర్వాత & ఉదయం",
      telugu: "ప్రయోజనాలు: మోకాళ్లు, మెడ, భుజాల కీళ్ల నొప్పులను తగ్గించి, భోజనం తర్వాత 5 నిమిషాలు వజ్రాసనంలో కూర్చోవడం వల్ల గ్యాస్, అజీర్తి సమస్యలు తగ్గుతాయి.\n\nచేసే విధానం:\n• భోజనం చేసిన వెంటనే 5 నిమిషాలు వజ్రాసనంలో నిటారుగా కూర్చొని ప్రశాంతంగా శ్వాస తీసుకోండి.",
      yt: "Vajrasana and Sukshma Vyayama for joint pain Telugu"
    },
    {
      cat: "Inner Power & Focus (ఓంకార ధ్యాన శక్తి)",
      grantha: "📜 మూల గ్రంథం: భగవద్గీత (ధ్యాన యోగం - 6.19)",      quote: "“యథా దీపో నివాతస్థో నేంగతే సోపమా స్మృతా” — గాలి లేని చోట దీపం కదలకుండా వెలిగినట్లు, ధ్యానంలో మనస్సు స్థిరంగా ఉంటుంది.",
      title: "3. ఓంకార ధ్యానం & త్రాటక సాధన (Eye & Mind Power)",
      time: "7 నిమిషాలు • కంటి చూపు & మానసిక బలం",
      telugu: "ప్రయోజనాలు: మొబైల్/ల్యాప్‌టాప్ వాడకం వల్ల వచ్చే కళ్ల అలసట తగ్గి, ఏకాగ్రత మరియు జ్ఞాపకశక్తి పెరుగుతాయి.\n\nచేసే విధానం:\n• కళ్లు మూసుకుని 11 సార్లు దీర్ఘంగా 'ఓం' కారం జపిస్తూ శ్వాసపై దృష్టి పెట్టండి.",
      yt: "Om meditation and Trataka eye exercise benefits"
    }
  );

  const yogaSection = document.createElement("div");
  yogaSection.id = "rishiYogaSection";
  yogaSection.style.display = "none";
  yogaSection.innerHTML = `
    <div class="card" style="background:radial-gradient(circle at left, #0f2942, #040812 75%); border:1.5px solid rgba(251,191,36,0.5); margin-bottom:12px;">
      <div style="display:flex; align-items:center; gap:14px;">
        <div style="flex-shrink:0;">${SHIVA_YOGA_SVG}</div>
        <div>
          <div style="font-size:10px; font-weight:900; letter-spacing:1.6px; color:#38bdf8;">ANCIENT VEDIC LONGEVITY</div>
          <div style="font-size:22px; font-weight:900; letter-spacing:0.6px; color:#fff;">KAYA<span style="color:#fbbf24;">KALPA</span></div>
          <div style="font-size:11.5px; color:#cbd5e1; margin-top:2px;">తెలుగు యోగా • ప్రాణాయామం • Anti-Aging</div>
        </div>
      </div>
      <div style="margin-top:10px; padding:9px 11px; background:rgba(251,191,36,0.08); border-left:3px solid #fbbf24; border-radius:8px; font-size:12px; color:#fef3c7; font-style:italic;">
        "సమత్వం యోగ ఉచ్యతే" — భగవద్గీత (2.48): శరీరం మరియు మనస్సును సమతుల్యంగా ఉంచడమే యోగా.
      </div>
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; margin-top:12px;">
        <button type="button" id="subRishiBtn" class="tab active" style="width:100%; padding:7px 4px; font-size:11px;" onclick="window.switchWellnessSub('rishi')">🕉️ RishiYoga</button>
        <button type="button" id="subPrasuBtn" class="tab" style="width:100%; padding:7px 4px; font-size:11px;" onclick="window.switchWellnessSub('prasu')">🌸 PrasuPrana</button>
        <button type="button" id="subAnanthaBtn" class="tab" style="width:100%; padding:7px 4px; font-size:11px;" onclick="window.switchWellnessSub('anantha')">⚡ AnanthaShakti</button>
      </div>
    </div>
    <div id="rishiYogaList"></div>
  `;
  container.insertBefore(yogaSection, sig);

  window.switchWellnessSub = function(which) {
    document.getElementById("subRishiBtn").classList.toggle("active", which === "rishi");
    document.getElementById("subPrasuBtn").classList.toggle("active", which === "prasu");
    document.getElementById("subAnanthaBtn").classList.toggle("active", which === "anantha");
    const yList = document.getElementById("rishiYogaList");
    yList.innerHTML = "";
    const listData = which === "rishi" ? YOGA_TOPICS : (which === "prasu" ? PRASU_TOPICS : ANANTHA_TOPICS);

    listData.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      card.style.marginBottom = "12px";

      const granthaHtml = item.grantha
        ? `<div style="background:#050914; border:1px solid #1e293b; border-left:3px solid #10b981; padding:8px 10px; border-radius:8px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#34d399;">${item.grantha}</div>
            <div style="font-size:12px; color:#fef3c7; font-style:italic; margin-top:2px;">${item.quote}</div>
           </div>`
        : "";

      card.innerHTML = `
        <div style="font-size:10.5px; font-weight:800; color:#38bdf8; margin-bottom:3px;">✨ ${item.cat} • ${item.time}</div>
        <div class="ex-title" style="font-size:15px; color:#fbbf24; margin-bottom:6px;">${item.title}</div>
        ${granthaHtml}
        <div style="font-size:13px; color:#e2e8f0; line-height:1.65; white-space:pre-line; margin-bottom:10px;">${item.telugu}</div>
        <button type="button" onclick="window.openYtDemo('${item.yt.replace(/'/g, "")}')" style="display:inline-flex; align-items:center; gap:6px; background:linear-gradient(90deg,#ef4444,#dc2626); color:#fff; border:none; padding:9px 15px; border-radius:10px; font-size:12.5px; font-weight:800; cursor:pointer;">
          ▶️ Watch Video Demo on YouTube
        </button>
      `;
      yList.appendChild(card);
    });
  };
  window.switchWellnessSub("rishi");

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
      <button type="button" id="demoYtBtn" style="width:100%; background:linear-gradient(90deg,#ef4444,#dc2626); color:#fff; border:none; padding:12px; border-radius:12px; font-weight:800; font-size:13.5px; cursor:pointer;">
        ▶️ Watch Exercise Video / GIF Demo
      </button>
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
    document.getElementById("demoYtBtn").onclick = function() {
      window.openYtDemo(exName + " proper form exercise demo");
    };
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

