// Elektrivool vedelikes: elektrolüüsi õppesimulatsioon
// Kõik arvutused kasutavad kokkulepet: kui k on mg/C ja q on C, siis mass m tuleb milligrammides.

const substances = {
  Ni: { name: "Nikkel", symbol: "Ni", k: 0.30, color: "#9ca3af" },
  Zn: { name: "Tsink", symbol: "Zn", k: 0.34, color: "#b7c3cf" },
  Cu: { name: "Vask", symbol: "Cu", k: 0.33, color: "#c87920" },
  Ag: { name: "Hõbe", symbol: "Ag", k: 1.118, color: "#d8dde8" },
  H2: { name: "Vesinik", symbol: "H₂", k: 0.0104, color: "#dbeafe" },
  custom: { name: "Valitud aine", symbol: "X", k: 0.50, color: "#8e9bb2" }
};

const examples = [
  {
    title: "Nikkeldamine tööriistal",
    situation: "Metallpinnale tahetakse kanda õhuke niklikiht, mis vähendab korrosiooni.",
    values: "I = 2,0 A, t = 10 min = 600 s, k(Ni) = 0,30 mg/C",
    explanation: "q = It = 1200 C ja m = 0,30 mg/C · 1200 C = 360 mg. Pikem aeg või suurem vool annab paksema kihi."
  },
  {
    title: "Tsingi kaitsekiht",
    situation: "Tsingikiht aitab terast kaitsta roostetamise eest.",
    values: "I = 3,0 A, t = 8 min = 480 s, k(Zn) = 0,34 mg/C",
    explanation: "m = 0,34 mg/C · 3,0 A · 480 s = 489,6 mg. Elektrolüüs võimaldab metallikihi hulka kontrollida."
  },
  {
    title: "Hõbetatud ehe",
    situation: "Ehte pinnale kantakse õhuke hõbedakiht.",
    values: "m = 0,50 g = 500 mg, I = 0,20 A, k(Ag) = 1,118 mg/C",
    explanation: "t = m/(kI) = 500/(1,118 · 0,20) ≈ 2236 s ≈ 37,3 min. Väike vool nõuab pikemat aega."
  },
  {
    title: "Jadamisi vannid laboris",
    situation: "Sama vooluallikaga ühendatakse järjest nikli- ja tsingivann.",
    values: "m(Ni) = 300 mg, k(Ni) = 0,30 mg/C, k(Zn) = 0,34 mg/C",
    explanation: "Sama laeng läbib mõlemat vanni. q = 300/0,30 = 1000 C ja m(Zn) = 0,34 · 1000 = 340 mg."
  },
  {
    title: "Soolhappe elektrolüüs",
    situation: "Katoodil eraldub vesinik ja anoodil kloor.",
    values: "m(H₂) = 1,0 g, M(H₂) = 2 g/mol, M(Cl₂) = 71 g/mol",
    explanation: "Reaktsioonis 2HCl → H₂ + Cl₂ tekib H₂ ja Cl₂ moolide arv võrdselt. 1 g H₂ vastab 0,5 mol, seega Cl₂ mass on 0,5 · 71 g = 35,5 g."
  },
  {
    title: "Miks märg seade on ohtlik?",
    situation: "Puhas vesi juhib halvasti, kuid lahustunud soolad ja happed tekitavad ioone.",
    values: "Elektrolüüt: soolane või happeline vesi, laengukandjad: ioonid",
    explanation: "Ioonid saavad elektriväljas liikuda. Seetõttu võib niiske või soolane keskkond suurendada elektriohtu."
  }
];

const tasks = [
  {
    type: "choice",
    tag: "Mõisteküsimus",
    question: "Mis on elektrolüüt?",
    options: [
      "Aine, milles vabadeks laengukandjateks on ioonid",
      "Aine, milles liiguvad ainult neutronid",
      "Iga vedelik, sõltumata koostisest",
      "Metalljuhe vooluringis"
    ],
    answer: 0,
    explanation: "Elektrolüüdis kannavad laengut ioonid, näiteks soolalahuses positiivsed ja negatiivsed ioonid."
  },
  {
    type: "text",
    tag: "Mõisteküsimus",
    question: "Millise elektroodi poole liiguvad positiivsed ioonid elektrolüüsil?",
    keywords: ["katood"],
    explanation: "Positiivsed ioonid liiguvad katoodi poole, sest katood on ühendatud miinusklemmiga."
  },
  {
    type: "number",
    tag: "Ühikute küsimus",
    question: "Teisenda 5 minutit sekunditeks.",
    unit: "s",
    answer: 300,
    tolerance: 0.5,
    explanation: "1 min = 60 s, seega 5 min = 5 · 60 s = 300 s."
  },
  {
    type: "number",
    tag: "Arvutus",
    question: "Nikli k = 0,30 mg/C. Kui laeng q = 1000 C, mitu milligrammi niklit eraldub?",
    unit: "mg",
    answer: 300,
    tolerance: 0.5,
    explanation: "m = kq = 0,30 mg/C · 1000 C = 300 mg."
  },
  {
    type: "number",
    tag: "Puuduva suuruse leidmine",
    question: "Elektrolüüsil eraldus 0,5 g hõbedat. k(Ag) = 1,118 × 10⁻⁶ kg/C. Leia laeng kulonites.",
    unit: "C",
    answer: 447.2,
    tolerance: 1.0,
    explanation: "0,5 g = 0,0005 kg. q = m/k = 0,0005 kg / (1,118 · 10⁻⁶ kg/C) ≈ 447 C."
  },
  {
    type: "number",
    tag: "Aja arvutamine",
    question: "Eelmises ülesandes oli voolutugevus I = 0,2 A. Kui q ≈ 447,2 C, leia aeg sekundites.",
    unit: "s",
    answer: 2236,
    tolerance: 8,
    explanation: "q = It, seega t = q/I = 447,2 C / 0,2 A = 2236 s."
  },
  {
    type: "choice",
    tag: "Muutuse ennustamine",
    question: "Kui voolutugevus kahekordistub ja aeg jääb samaks, siis eralduv mass...",
    options: ["kahekordistub", "väheneb kaks korda", "ei muutu", "muutub nulliks"],
    answer: 0,
    explanation: "m = kIt. Kui I kahekordistub ja k ning t ei muutu, kahekordistub ka m."
  },
  {
    type: "number",
    tag: "Jadamisi vannid",
    question: "Jadamisi vannides eraldus 300 mg niklit. k(Ni) = 0,30 mg/C ja k(Zn) = 0,34 mg/C. Mitu milligrammi tsinki eraldus?",
    unit: "mg",
    answer: 340,
    tolerance: 0.5,
    explanation: "Sama laeng: q = 300/0,30 = 1000 C. m(Zn) = 0,34 · 1000 = 340 mg."
  },
  {
    type: "number",
    tag: "Keemiline suhe",
    question: "Soolhappe elektrolüüsis eraldus 1 g H₂. Mitu grammi Cl₂ eraldus? Kasuta M(H₂)=2 g/mol ja M(Cl₂)=71 g/mol.",
    unit: "g",
    answer: 35.5,
    tolerance: 0.1,
    explanation: "n(H₂) = 1 g / 2 g/mol = 0,5 mol. Cl₂ moolide arv on sama, seega m(Cl₂)=0,5 · 71 g = 35,5 g."
  },
  {
    type: "text",
    tag: "Mudeli piirang",
    question: "Nimeta üks põhjus, miks tegelikus elektrolüüsis võib eraldunud mass simulatsiooni tulemusest erineda.",
    keywords: ["kõrvalreaktsioon", "temperatuur", "kontsentratsioon", "elektrood", "kadu", "vool", "efektiivsus"],
    explanation: "Tulemust võivad muuta näiteks kõrvalreaktsioonid, temperatuur, lahuse kontsentratsioon, elektroodide materjal või gaaside kadu."
  }
];

const quiz = [
  {
    type: "choice",
    tag: "Valikvastus",
    question: "Millised osakesed kannavad elektrolüüdis laengut?",
    options: ["Ioonid", "Neutronid", "Ainult elektronid", "Ainult molekulid"],
    answer: 0,
    explanation: "Elektrolüüdis on vabadeks laengukandjateks ioonid."
  },
  {
    type: "choice",
    tag: "Valikvastus",
    question: "Mis nähtus on elektrolüüs?",
    options: [
      "Alalisvoolu põhjustatud redoksreaktsioon",
      "Aine aurustumine ilma vooluta",
      "Metalli soojenemine ainult takistuse tõttu",
      "Valguse murdumine vedelikus"
    ],
    answer: 0,
    explanation: "Elektrolüüsis põhjustab alalisvool keemilise redoksreaktsiooni."
  },
  {
    type: "text",
    tag: "Lühivastus",
    question: "Kirjuta valem, mis seob elektrolüüsil eraldunud massi ja laengu.",
    keywords: ["m=kq", "m = kq"],
    explanation: "Põhiseos on m = kq, kus k on elektrokeemiline ekvivalent."
  },
  {
    type: "number",
    tag: "Arvutus",
    question: "Voolutugevus on 1,5 A ja aeg 4 minutit. Leia laeng q kulonites.",
    unit: "C",
    answer: 360,
    tolerance: 0.5,
    explanation: "4 min = 240 s. q = It = 1,5 A · 240 s = 360 C."
  },
  {
    type: "number",
    tag: "Arvutus",
    question: "Kui k(Cu) = 0,33 mg/C ja q = 600 C, mitu milligrammi vaske eraldub?",
    unit: "mg",
    answer: 198,
    tolerance: 0.5,
    explanation: "m = kq = 0,33 mg/C · 600 C = 198 mg."
  },
  {
    type: "number",
    tag: "Puuduva suuruse leidmine",
    question: "Kui m = 240 mg ja k = 0,30 mg/C, leia laeng q.",
    unit: "C",
    answer: 800,
    tolerance: 0.5,
    explanation: "q = m/k = 240 mg / 0,30 mg/C = 800 C."
  },
  {
    type: "number",
    tag: "Aja arvutamine",
    question: "Kui m = 300 mg, k = 0,30 mg/C ja I = 2,0 A, leia aeg sekundites.",
    unit: "s",
    answer: 500,
    tolerance: 0.5,
    explanation: "t = m/(kI) = 300/(0,30 · 2,0) = 500 s."
  },
  {
    type: "choice",
    tag: "Muutuse ennustamine",
    question: "Kui sama elektrolüüti läbib kaks korda suurem laeng, siis eraldunud mass...",
    options: ["on kaks korda suurem", "on neli korda suurem", "ei muutu", "on kaks korda väiksem"],
    answer: 0,
    explanation: "m = kq, seega mass on laenguga võrdelises seoses."
  },
  {
    type: "text",
    tag: "Mõiste seletamine",
    question: "Selgita ühe lausega, mida näitab elektrokeemiline ekvivalent k.",
    keywords: ["mass", "laengu", "kuloni", "c"],
    explanation: "k näitab, kui suur mass ainet eraldub ühe kuloni laengu läbimisel."
  },
  {
    type: "number",
    tag: "Jadamisi vannid",
    question: "Sama laeng läbib kahte jadamisi vanni. Esimeses on k₁ = 0,20 mg/C ja teises k₂ = 0,50 mg/C. Kui esimeses eraldub 100 mg, mitu milligrammi eraldub teises?",
    unit: "mg",
    answer: 250,
    tolerance: 0.5,
    explanation: "q = 100/0,20 = 500 C. Teises vannis m₂ = 0,50 · 500 = 250 mg."
  },
  {
    type: "choice",
    tag: "Mudeli piirang",
    question: "Milline väide kirjeldab simulatsiooni piirangut kõige paremini?",
    options: [
      "Simulatsioon eeldab püsivat voolu ja ei arvesta kõiki kõrvalreaktsioone",
      "Simulatsioon näitab aatomite tegelikku suurust",
      "Simulatsioon sobib ainult gaasidele ja mitte vedelikele",
      "Simulatsioon ei kasuta ühikuid"
    ],
    answer: 0,
    explanation: "Õppemudel eeldab püsivat voolu ning lihtsustab tegelikke protsesse."
  },
  {
    type: "number",
    tag: "Keemiline suhe",
    question: "Vee elektrolüüsil: 2H₂O → 2H₂ + O₂. Kui lagundatakse 3,6 kg vett, mitu kilogrammi vesinikku tekib? Kasuta massisuhet H:O = 2:16 ehk vees on vesiniku osa 2/18.",
    unit: "kg",
    answer: 0.4,
    tolerance: 0.02,
    explanation: "Vees on vesiniku massiosa 2/18. 3,6 kg · 2/18 = 0,4 kg."
  }
];

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  setupSimulation();
  renderIons();
  renderExamples();
  renderQuestions(tasks, "tasksContainer", "task");
  renderQuestions(quiz, "quizContainer", "quiz");
  bindQuestionButtons();
  calculate();
  calculateSeries();
  calculateHcl();
});

function cacheElements() {
  els.modeRadios = document.querySelectorAll("input[name='mode']");
  els.substance = document.getElementById("substance");
  els.current = document.getElementById("current");
  els.duration = document.getElementById("duration");
  els.targetMass = document.getElementById("targetMass");
  els.customK = document.getElementById("customK");
  els.currentValue = document.getElementById("currentValue");
  els.durationValue = document.getElementById("durationValue");
  els.targetMassValue = document.getElementById("targetMassValue");
  els.customKValue = document.getElementById("customKValue");
  els.timeControl = document.getElementById("timeControl");
  els.targetMassControl = document.getElementById("targetMassControl");
  els.customKControl = document.getElementById("customKControl");
  els.liveFormula = document.getElementById("liveFormula");
  els.chargeOut = document.getElementById("chargeOut");
  els.massOut = document.getElementById("massOut");
  els.timeOut = document.getElementById("timeOut");
  els.simExplanation = document.getElementById("simExplanation");
  els.depositBar = document.getElementById("depositBar");
  els.resetBtn = document.getElementById("resetBtn");
  els.seriesNi = document.getElementById("seriesNi");
  els.seriesKNi = document.getElementById("seriesKNi");
  els.seriesKZn = document.getElementById("seriesKZn");
  els.seriesAnswer = document.getElementById("seriesAnswer");
  els.h2Mass = document.getElementById("h2Mass");
  els.hclAnswer = document.getElementById("hclAnswer");
}

function setupSimulation() {
  [...els.modeRadios, els.substance, els.current, els.duration, els.targetMass, els.customK].forEach((element) => {
    element.addEventListener("input", calculate);
    element.addEventListener("change", calculate);
  });

  [els.seriesNi, els.seriesKNi, els.seriesKZn].forEach((element) => {
    element.addEventListener("input", calculateSeries);
  });

  els.h2Mass.addEventListener("input", calculateHcl);

  els.resetBtn.addEventListener("click", resetSimulation);
}

function getMode() {
  return document.querySelector("input[name='mode']:checked").value;
}

function getK() {
  const key = els.substance.value;
  if (key === "custom") {
    return Number(els.customK.value);
  }
  return substances[key].k;
}

function getSubstanceLabel() {
  const key = els.substance.value;
  const item = substances[key] || substances.custom;
  return key === "custom" ? "valitud aine" : `${item.name} (${item.symbol})`;
}

function calculateCharge(currentA, timeS) {
  return currentA * timeS;
}

function calculateMassMg(kMgPerC, chargeC) {
  return kMgPerC * chargeC;
}

function calculateTimeS(massMg, kMgPerC, currentA) {
  return massMg / (kMgPerC * currentA);
}

function calculate() {
  const mode = getMode();
  const currentA = Number(els.current.value);
  const timeMin = Number(els.duration.value);
  const timeS = timeMin * 60;
  const targetMassMg = Number(els.targetMass.value);
  const k = getK();
  const substanceLabel = getSubstanceLabel();

  els.currentValue.textContent = `${formatNumber(currentA, 1)} A`;
  els.durationValue.textContent = `${formatNumber(timeMin, 1)} min`;
  els.targetMassValue.textContent = `${formatNumber(targetMassMg, 0)} mg`;
  els.customKValue.textContent = `${formatNumber(Number(els.customK.value), 3)} mg/C`;

  els.customKControl.classList.toggle("hidden", els.substance.value !== "custom");
  els.timeControl.classList.toggle("hidden", mode !== "mass");
  els.targetMassControl.classList.toggle("hidden", mode !== "time");

  if (mode === "mass") {
    const chargeC = calculateCharge(currentA, timeS);
    const massMg = calculateMassMg(k, chargeC);
    updateSimulationOutput({
      chargeC,
      massMg,
      timeS,
      mode,
      text: `Valem: m = kIt. ${substanceLabel}: k = ${formatNumber(k, 3)} mg/C. Laeng q = ${formatNumber(currentA, 1)} A · ${formatNumber(timeS, 0)} s = ${formatNumber(chargeC, 1)} C. Seega mass m = ${formatNumber(massMg, 1)} mg.`
    });
  } else {
    const neededTimeS = calculateTimeS(targetMassMg, k, currentA);
    const chargeC = neededTimeS * currentA;
    updateSimulationOutput({
      chargeC,
      massMg: targetMassMg,
      timeS: neededTimeS,
      mode,
      text: `Valem: t = m/(kI). ${substanceLabel}: k = ${formatNumber(k, 3)} mg/C. Aeg t = ${formatNumber(targetMassMg, 0)} mg / (${formatNumber(k, 3)} mg/C · ${formatNumber(currentA, 1)} A) = ${formatNumber(neededTimeS, 1)} s ehk ${formatNumber(neededTimeS / 60, 2)} min.`
    });
  }

  animateIons(currentA, mode);
}

function updateSimulationOutput({ chargeC, massMg, timeS, mode, text }) {
  els.liveFormula.textContent = mode === "mass" ? "m = kIt" : "t = m / (kI)";
  els.chargeOut.textContent = `${formatNumber(chargeC, 1)} C`;
  els.massOut.textContent = `${formatNumber(massMg, 1)} mg (${formatNumber(massMg / 1000, 3)} g)`;
  els.timeOut.textContent = `${formatNumber(timeS, 1)} s (${formatNumber(timeS / 60, 2)} min)`;
  els.simExplanation.textContent = text;

  const depositHeight = clamp(8 + Math.sqrt(Math.max(massMg, 0)) * 4, 8, 175);
  els.depositBar.setAttribute("height", depositHeight.toString());
  els.depositBar.setAttribute("y", (305 - depositHeight).toString());

  const selected = substances[els.substance.value] || substances.custom;
  els.depositBar.style.fill = selected.color || "#8e9bb2";
}

function calculateSeries() {
  const mNi = Number(els.seriesNi.value);
  const kNi = Number(els.seriesKNi.value);
  const kZn = Number(els.seriesKZn.value);

  if (mNi <= 0 || kNi <= 0 || kZn <= 0) {
    els.seriesAnswer.className = "feedback wrong";
    els.seriesAnswer.textContent = "Sisesta positiivsed väärtused. Mass ja elektrokeemilised ekvivalendid peavad olema suuremad kui null.";
    return;
  }

  const q = mNi / kNi;
  const mZn = kZn * q;
  els.seriesAnswer.className = "feedback neutral";
  els.seriesAnswer.innerHTML = `
    <strong>Lahendus:</strong> jadamisi vannides on sama laeng.
    q = m<sub>Ni</sub> / k<sub>Ni</sub> = ${formatNumber(mNi, 2)} mg / ${formatNumber(kNi, 3)} mg/C = ${formatNumber(q, 2)} C.
    Tsingi mass m<sub>Zn</sub> = k<sub>Zn</sub>q = ${formatNumber(kZn, 3)} mg/C · ${formatNumber(q, 2)} C =
    <strong>${formatNumber(mZn, 2)} mg</strong>.
  `;
}

function calculateHcl() {
  const h2 = Number(els.h2Mass.value);

  if (h2 <= 0) {
    els.hclAnswer.className = "feedback wrong";
    els.hclAnswer.textContent = "Sisesta positiivne vesiniku mass grammides.";
    return;
  }

  const molesH2 = h2 / 2;
  const cl2 = molesH2 * 71;
  els.hclAnswer.className = "feedback neutral";
  els.hclAnswer.innerHTML = `
    <strong>Lahendus:</strong> 2HCl → H₂ + Cl₂. H₂ ja Cl₂ tekivad võrdses moolide arvus.
    n(H₂) = ${formatNumber(h2, 2)} g / 2 g/mol = ${formatNumber(molesH2, 3)} mol.
    m(Cl₂) = ${formatNumber(molesH2, 3)} mol · 71 g/mol =
    <strong>${formatNumber(cl2, 2)} g</strong>.
  `;
}

function resetSimulation() {
  document.querySelector("input[name='mode'][value='mass']").checked = true;
  els.substance.value = "Ni";
  els.current.value = 2;
  els.duration.value = 5;
  els.targetMass.value = 300;
  els.customK.value = 0.5;
  els.seriesNi.value = 300;
  els.seriesKNi.value = 0.30;
  els.seriesKZn.value = 0.34;
  els.h2Mass.value = 1;
  calculate();
  calculateSeries();
  calculateHcl();
}

function renderIons() {
  const ionLayer = document.getElementById("ionLayer");
  const bubbleLayer = document.getElementById("bubbleLayer");
  const arrowLayer = document.getElementById("flowArrows");

  const positives = [
    [280, 170], [335, 210], [390, 155], [250, 245], [420, 245]
  ];
  const negatives = [
    [320, 155], [365, 245], [435, 190], [275, 215], [395, 210]
  ];

  positives.forEach(([x, y], index) => {
    ionLayer.insertAdjacentHTML("beforeend", `
      <g class="ion-positive" data-base-x="${x}" data-base-y="${y}" data-index="${index}">
        <circle cx="${x}" cy="${y}" r="18"></circle>
        <text x="${x}" y="${y}">M⁺</text>
      </g>
    `);
  });

  negatives.forEach(([x, y], index) => {
    ionLayer.insertAdjacentHTML("beforeend", `
      <g class="ion-negative" data-base-x="${x}" data-base-y="${y}" data-index="${index}">
        <circle cx="${x}" cy="${y}" r="18"></circle>
        <text x="${x}" y="${y}">Cl⁻</text>
      </g>
    `);
  });

  for (let i = 0; i < 10; i += 1) {
    const x = i % 2 === 0 ? 202 + (i % 4) * 7 : 485 + (i % 4) * 7;
    const y = 285 - i * 16;
    const r = 5 + (i % 3);
    bubbleLayer.insertAdjacentHTML("beforeend", `
      <g class="bubble" data-base-y="${y}" data-index="${i}">
        <circle cx="${x}" cy="${y}" r="${r}"></circle>
      </g>
    `);
  }

  arrowLayer.innerHTML = `
    <defs>
      <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
        <path d="M0,0 L0,6 L9,3 z" fill="rgba(15, 159, 143, 0.7)"></path>
      </marker>
    </defs>
    <path class="flow-arrow" d="M300 120 C360 105, 420 115, 455 150"></path>
    <path class="flow-arrow" d="M420 285 C360 300, 300 285, 235 245"></path>
  `;
}

function animateIons(currentA, mode) {
  const strength = clamp(currentA / 10, 0.1, 1);
  document.querySelectorAll(".ion-positive").forEach((ion) => {
    const index = Number(ion.dataset.index);
    const shift = (38 + index * 5) * strength;
    ion.style.transform = `translate(${shift}px, ${Math.sin(Date.now() / 700 + index) * 2}px)`;
  });

  document.querySelectorAll(".ion-negative").forEach((ion) => {
    const index = Number(ion.dataset.index);
    const shift = -(36 + index * 5) * strength;
    ion.style.transform = `translate(${shift}px, ${Math.cos(Date.now() / 720 + index) * 2}px)`;
  });

  document.querySelectorAll(".bubble").forEach((bubble) => {
    const index = Number(bubble.dataset.index);
    const lift = (14 + index * 1.7) * strength;
    bubble.style.transform = `translateY(${-lift}px)`;
  });

  const svg = document.getElementById("electrolysisSvg");
  svg.style.filter = mode === "time" ? "saturate(1.05)" : "none";
}

function renderExamples() {
  const container = document.getElementById("examplesGrid");
  container.innerHTML = examples.map((example, index) => `
    <article class="info-card">
      <span class="question-meta">Näide ${index + 1}</span>
      <h3>${example.title}</h3>
      <p><strong>Olukord:</strong> ${example.situation}</p>
      <p><strong>Väärtused:</strong> ${example.values}</p>
      <p><strong>Selgitus:</strong> ${example.explanation}</p>
    </article>
  `).join("");
}

function renderQuestions(list, containerId, prefix) {
  const container = document.getElementById(containerId);
  container.innerHTML = list.map((item, index) => {
    const id = `${prefix}-${index}`;
    let answerHtml = "";

    if (item.type === "choice") {
      answerHtml = `
        <div class="options" role="radiogroup" aria-label="Vastus küsimusele ${index + 1}">
          ${item.options.map((option, optionIndex) => `
            <label class="option-label">
              <input type="radio" name="${id}" value="${optionIndex}" />
              <span>${option}</span>
            </label>
          `).join("")}
        </div>
      `;
    } else {
      const inputMode = item.type === "number" ? "decimal" : "text";
      const placeholder = item.type === "number" ? "Sisesta arv" : "Sisesta vastus";
      answerHtml = `
        <div class="answer-row">
          <input id="${id}" type="text" inputmode="${inputMode}" placeholder="${placeholder}" aria-label="Vastus küsimusele ${index + 1}" />
          ${item.unit ? `<span class="unit-badge">${item.unit}</span>` : ""}
        </div>
      `;
    }

    return `
      <article class="question-card" data-prefix="${prefix}" data-index="${index}">
        <span class="question-meta">${item.tag}</span>
        <h3>${index + 1}. ${item.question}</h3>
        ${answerHtml}
        <div id="${id}-feedback" class="feedback neutral" aria-live="polite">Vastus on veel kontrollimata.</div>
      </article>
    `;
  }).join("");
}

function bindQuestionButtons() {
  document.getElementById("checkTasksBtn").addEventListener("click", () => checkQuestionSet(tasks, "task", "tasksSummary", false));
  document.getElementById("resetTasksBtn").addEventListener("click", () => resetQuestionSet(tasks, "task", "tasksSummary"));
  document.getElementById("checkQuizBtn").addEventListener("click", () => checkQuestionSet(quiz, "quiz", "quizSummary", true));
  document.getElementById("resetQuizBtn").addEventListener("click", () => resetQuestionSet(quiz, "quiz", "quizSummary"));
}

function checkQuestionSet(list, prefix, summaryId, isQuiz) {
  let score = 0;

  list.forEach((item, index) => {
    const result = checkAnswer(item, `${prefix}-${index}`);
    if (result.correct) score += 1;
    const feedback = document.getElementById(`${prefix}-${index}-feedback`);
    feedback.className = `feedback ${result.correct ? "correct" : "wrong"}`;
    feedback.innerHTML = result.correct
      ? `<strong>Õige.</strong> Selgitus: ${item.explanation}`
      : `<strong>See ei ole päris õige.</strong> ${result.message} <br><strong>Lahenduskäik:</strong> ${item.explanation}`;
  });

  const percent = Math.round((score / list.length) * 100);
  const summary = document.getElementById(summaryId);
  summary.className = "summary-box show";
  summary.innerHTML = isQuiz
    ? `<h3>Tunnikontrolli tulemus</h3><p><strong>${score}/${list.length} punkti</strong> ehk <strong>${percent}%</strong>.</p><p>Hinnang: <strong>${getGradeText(percent)}</strong>.</p><p>Soovitus: ${getRecommendation(percent)}</p>`
    : `<h3>Ülesannete tulemus</h3><p>Õigeid vastuseid: <strong>${score}/${list.length}</strong> ehk <strong>${percent}%</strong>.</p><p>${getRecommendation(percent)}</p>`;
}

function checkAnswer(item, id) {
  if (item.type === "choice") {
    const selected = document.querySelector(`input[name="${id}"]:checked`);
    if (!selected) {
      return { correct: false, message: `Õige vastus on „${item.options[item.answer]}“. Vastus jäi valimata.` };
    }
    const value = Number(selected.value);
    return {
      correct: value === item.answer,
      message: `Õige vastus on „${item.options[item.answer]}“.`
    };
  }

  const input = document.getElementById(id);
  const raw = (input.value || "").trim();

  if (!raw) {
    return { correct: false, message: "Vastus jäi sisestamata." };
  }

  if (item.type === "number") {
    const value = parseNumber(raw);
    const correct = Math.abs(value - item.answer) <= item.tolerance;
    return {
      correct,
      message: `Õige vastus on ${formatNumber(item.answer, 3)} ${item.unit || ""}.`
    };
  }

  const normalized = normalizeText(raw);
  const correct = item.keywords.some((keyword) => normalized.includes(normalizeText(keyword)));
  return {
    correct,
    message: `Õiges vastuses peab sisalduma mõte või märksõna: ${item.keywords.map((keyword) => `„${keyword}“`).join(", ")}.`
  };
}

function resetQuestionSet(list, prefix, summaryId) {
  list.forEach((item, index) => {
    const id = `${prefix}-${index}`;

    if (item.type === "choice") {
      document.querySelectorAll(`input[name="${id}"]`).forEach((input) => {
        input.checked = false;
      });
    } else {
      document.getElementById(id).value = "";
    }

    const feedback = document.getElementById(`${id}-feedback`);
    feedback.className = "feedback neutral";
    feedback.textContent = "Vastus on veel kontrollimata.";
  });

  const summary = document.getElementById(summaryId);
  summary.className = "summary-box";
  summary.innerHTML = "";
}

function parseNumber(value) {
  const cleaned = String(value)
    .replace(",", ".")
    .replace(/[^\d.\-]/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[.,;:!?()]/g, "");
}

function getGradeText(percent) {
  if (percent >= 90) return "väga hea";
  if (percent >= 75) return "hea";
  if (percent >= 50) return "vajab harjutamist";
  return "korda teooriaosa ja proovi uuesti";
}

function getRecommendation(percent) {
  if (percent >= 90) return "Väga hea! Harjuta veel keerukamaid teisendusi ja jadamisi vannide ülesandeid.";
  if (percent >= 75) return "Hea tulemus. Korda üle aja teisendamine sekunditeks ja valemi t = m/(kI) kasutamine.";
  if (percent >= 50) return "Harjuta valemi m = kq kasutamist ning pane iga arvutuse juurde ühikud.";
  return "Korda teooriaosa, eriti mõisteid elektrolüüt, ioon, katood ja valemeid m = kq ning q = It.";
}

function formatNumber(value, decimals = 2) {
  if (!Number.isFinite(value)) return "—";
  const rounded = Number(value.toFixed(decimals));
  return rounded.toLocaleString("et-EE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  });
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
