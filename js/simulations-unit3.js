/* ============================================================
   simulations-unit3.js — Dedicated 2-Min Visual Memory Engines
   Unit 3: Principles of Animal Breeding (Paper II — 100 Marks)
   100% Offline, Vanilla JS, Token-Driven Palette
   ============================================================ */
(function () {
  "use strict";
  if (!window.simEngine) return;

  /* ------------------------------------------------------------
     1. HISTORY OF ANIMAL BREEDING TIMELINE & ACCURACY METER (u3-t01)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_history_timeline", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var eras = [
      { id: 0, yr: "Pre-1750", title: "Empirical", who: "Pastoralists & Romans", r: 0.30, L: 6.5, col: P.textMuted,
        hook: "Intuitive 'Like begets like' visual selection — no pedigree records.",
        fact: "Domestication of cattle, sheep, goats, horses & poultry; Columella & Varro recorded breed types." },
      { id: 1, yr: "1750–1850", title: "Bakewell Era", who: "Robert Bakewell (Father of Animal Breeding)", r: 0.50, L: 6.0, col: P.amberFill,
        hook: "Sire Letting (= Progeny Testing!) + Linebreeding + First Herdbooks.",
        fact: "Created Leicester sheep, Shire horse, Dishley Longhorn. First registry: General Stud Book (1791), Coates's Herd Book (1822)." },
      { id: 2, yr: "1900–1940", title: "Biometrical", who: "Mendel · Fisher · Wright · Jay L. Lush (1937)", r: 0.68, L: 5.5, col: P.teal,
        hook: "Jay L. Lush (Father of Modern Animal Breeding): h², r, Selection Index!",
        fact: "Fisher partitioned V_P = V_A + V_D + V_E; Wright formulated Inbreeding F; Lush published 'Animal Breeding Plans' (1937)." },
      { id: 3, yr: "1970–2000", title: "BLUP Era", who: "C. R. Henderson (Mixed Model Equations)", r: 0.85, L: 5.5, col: P.blue,
        hook: "BLUP removes Herd-Year-Season environmental bias using pedigree matrix A⁻¹!",
        fact: "Simultaneously estimates fixed effects (b) & random breeding values (u): y = Xb + Zu + e. Revolutionized global AI sire evaluation." },
      { id: 4, yr: "2001–Now", title: "Genomic Era", who: "Meuwissen, Goddard & Hayes (2001)", r: 0.92, L: 2.0, col: P.purple,
        hook: "50K SNP chips predict GEBV AT BIRTH — cutting L from 6 yrs to 2 yrs!",
        fact: "Replaces pedigree matrix A with genomic matrix G (GBLUP). Doubles annual genetic gain ΔG/yr in dairy cattle!" }
    ];
    var sel = Math.max(0, Math.min(4, Math.round(st.params.era != null ? st.params.era : 1)));
    var cur = eras[sel];

    // Timeline spine
    var lineY = 76, padX = 44, span = w - padX * 2;
    ctx.strokeStyle = P.borderStrong; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(padX, lineY); ctx.lineTo(w - padX, lineY); ctx.stroke();

    // Progress fill along spine
    var selX = padX + (sel / 4) * span;
    ctx.strokeStyle = P.blue; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(padX, lineY); ctx.lineTo(selX, lineY); ctx.stroke();

    eras.forEach(function (er, idx) {
      var nx = padX + (idx / 4) * span;
      var active = idx === sel;
      ctx.beginPath(); ctx.arc(nx, lineY, active ? 18 : 13, 0, Math.PI * 2);
      ctx.fillStyle = active ? er.col : (idx < sel ? P.blueLight : P.surface2);
      ctx.fill();
      ctx.strokeStyle = active ? P.text : er.col; ctx.lineWidth = active ? 3 : 2; ctx.stroke();

      ctx.fillStyle = active ? P.textInvert : P.text;
      ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(idx + 1), nx, lineY);
      ctx.textBaseline = "alphabetic";

      ctx.fillStyle = active ? er.col : P.textMuted;
      ctx.font = (active ? "700" : "600") + " 11px " + P.fontMono;
      ctx.fillText(er.yr, nx, lineY - 24);
      ctx.fillStyle = active ? P.text : P.textMuted;
      ctx.font = (active ? "700" : "600") + " 12px " + P.fontSans;
      ctx.fillText(er.title, nx, lineY + 34);

      env.addHit({ cx: nx, cy: lineY, r: 24, onClick: function (s) { s.params.era = idx; } });
    });

    // Main Era Spotlight Card
    var cardY = 132, cardH = h - cardY - 18;
    var leftW = Math.min(w * 0.58, w - 210);
    env.drawCard(ctx, 22, cardY, leftW, cardH, 12, P.surface2, cur.col, 2);
    env.drawBadge(ctx, 36, cardY + 24, "ERA " + (sel + 1) + " · " + cur.yr, cur.col, P.textInvert, "left");
    ctx.fillStyle = P.text; ctx.font = "700 15px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText(cur.who, 36, cardY + 58);
    ctx.fillStyle = cur.col; ctx.font = "700 13px " + P.fontSans;
    env.wrapText(ctx, "★ " + cur.hook, 36, cardY + 84, leftW - 28, 19, 2);
    ctx.fillStyle = P.textMuted; ctx.font = "500 12px " + P.fontSans;
    env.wrapText(ctx, cur.fact, 36, cardY + 132, leftW - 28, 18, 4);

    // Right panel: Accuracy r_TI & Annual Gain Multiplier Bars
    var rx = 36 + leftW, rw = w - rx - 22;
    env.drawCard(ctx, rx, cardY, rw, cardH, 12, P.surface, P.borderStrong, 1.5);
    ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Genetic Gain Engine", rx + 14, cardY + 26);

    var gainIdx = (cur.r / cur.L) / (0.30 / 6.5);
    var bars = [
      { lbl: "Selection Accuracy (r_TI)", val: cur.r, max: 1.0, txt: cur.r.toFixed(2), col: P.blue },
      { lbl: "Gen. Interval (L yrs — lower = faster!)", val: cur.L / 7, max: 1.0, txt: cur.L.toFixed(1) + " yr", col: cur.L <= 2.5 ? P.ok : P.amberFill },
      { lbl: "Relative ΔG / Year", val: Math.min(1, gainIdx / 10), max: 1.0, txt: gainIdx.toFixed(1) + "×", col: P.purple }
    ];
    bars.forEach(function (b, i) {
      var by = cardY + 52 + i * 58;
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(b.lbl, rx + 14, by);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "right";
      ctx.fillText(b.txt, rx + rw - 14, by);
      ctx.fillStyle = P.bgAlt;
      env.roundRect(ctx, rx + 14, by + 7, rw - 28, 16, 6); ctx.fill();
      ctx.fillStyle = b.col;
      env.roundRect(ctx, rx + 14, by + 7, Math.max(8, (rw - 28) * b.val), 16, 6); ctx.fill();
    });

    return {
      readouts: [
        { label: "Active Era", value: cur.title, tone: "accent" },
        { label: "Accuracy (r_TI)", value: cur.r.toFixed(2), tone: "teal" },
        { label: "Gen. Interval (L)", value: cur.L.toFixed(1) + " yrs", tone: cur.L <= 2.5 ? "ok" : "warn" },
        { label: "Relative ΔG/yr", value: gainIdx.toFixed(1) + "×", tone: "purple" }
      ],
      insight: "<b>Click any circle (1–5) on the timeline!</b> Notice how animal breeding leaped twice: <b>Henderson's BLUP</b> jumped accuracy (r_TI → 0.85), and <b>Genomic Selection (2001)</b> slashed generation interval L from 6 yrs → 2 yrs, multiplying ΔG/yr by ~10×!",
      formula: "Bakewell (1750s) → Herdbooks (1791) → Lush (1937) → Henderson BLUP (1970s) → Genomic Selection (2001)"
    };
  });

  /* ------------------------------------------------------------
     2. INDIAN LIVESTOCK & POULTRY BREED ATLAS (u3-t02)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_breed_atlas", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var sp = st.params.species || "cattle";
    var db = {
      cattle: [
        { name: "Sahiwal", cat: "MILCH", col: P.blue, tract: "Punjab / Haryana", hooks: ["Premier Zebu dairy breed", "2,000–3,200 kg milk · 4.8% fat", "Loose skin, reddish-dun, docile"] },
        { name: "Gir", cat: "MILCH", col: P.blue, tract: "Saurashtra, Gujarat", hooks: ["Convex bulging forehead", "Long pendulous leaf-like ears", "Exported to Brazil (Gir Leiteiro)"] },
        { name: "Hariana", cat: "DUAL", col: P.teal, tract: "Haryana / W. UP", hooks: ["Premier dual-purpose zebu", "Compact grey-white body", "Strong draft bullocks + 1,500 kg milk"] },
        { name: "Tharparkar", cat: "DUAL", col: P.teal, tract: "Thar Desert, Raj.", hooks: ["Extreme drought & heat tolerance", "Lyre-shaped horns, white/grey coat", "Parent of Karan Fries (NDRI)"] },
        { name: "Kankrej", cat: "DUAL", col: P.teal, tract: "Rann of Kutch, Guj.", hooks: ["HEAVIEST Indian zebu breed", "Characteristic 'Sawai Chal' gait", "Huge lyre-shaped horns"] },
        { name: "Hallikar", cat: "DRAFT", col: P.amberFill, tract: "Karnataka (Mysore)", hooks: ["Classic fast draft breed", "Long vertical backward horns", "Cows yield <600 kg milk"] }
      ],
      buffalo: [
        { name: "Murrah", cat: "DAIRY #1", col: P.blue, tract: "Rohtak, Haryana", hooks: ["World's premier dairy buffalo", "Jet-black coat · tightly curled horns", "2,200–2,800 kg milk · 7% fat"] },
        { name: "Bhadawari", cat: "FAT KING", col: P.coral, tract: "Agra / Etawah (UP)", hooks: ["HIGHEST milk fat: 8% to 13%!", "Copper-colored coat · white legs", "Exceptional heat tolerance"] },
        { name: "Nili-Ravi", cat: "DAIRY", col: P.blue, tract: "Punjab (Sutlej/Ravi)", hooks: ["'Panch Kalyani' 5 white markings", "Wall eyes (white iris)", "High yield ~2,000+ kg"] },
        { name: "Surti", cat: "GUJARAT", col: P.teal, tract: "Kaira / Baroda", hooks: ["Flat sickle-shaped horns", "2 white chevrons on neck/brisket", "Economical feeder, 7.5% fat"] },
        { name: "Mehsana", cat: "SYNTHETIC", col: P.purple, tract: "North Gujarat", hooks: ["Murrah × Surti synthetic cross", "Early maturing · persistent milk", "Regular breeder"] },
        { name: "Toda", cat: "HILL", col: P.sage, tract: "Nilgiri Hills, TN", hooks: ["Semi-wild riverine (2n=50)", "Thick fawn/ash coat", "Crescent upturned horns"] }
      ],
      smallrum: [
        { name: "Chokla", cat: "CARPET WOOL", col: P.blue, tract: "Rajasthan", hooks: ["'Merino of Rajasthan'", "Finest Indian carpet wool", "Dark brown/black face patches"] },
        { name: "Garole", cat: "PROLIFIC", col: P.coral, tract: "Sundarbans, WB", hooks: ["Carries FecB (Booroola) gene!", "Twins, triplets & quadruplets", "Waterlogged marsh adaptation"] },
        { name: "Nellore", cat: "MUTTON", col: P.teal, tract: "Andhra Pradesh", hooks: ["TALLEST sheep breed of India", "Hair sheep (no wool)", "Palla / Jodipi / Dora varieties"] },
        { name: "Jamunapari", cat: "DAIRY GOAT", col: P.purple, tract: "Etawah, UP", hooks: ["TALLEST Indian dairy goat", "Pronounced Roman nose", "Very long pendulous ears · 2–3 L/d"] },
        { name: "Black Bengal", cat: "MEAT/SKIN", col: P.amberFill, tract: "WB / Bihar / Assam", hooks: ["Ultra-prolific (2–3 kids/kidding)", "Best chevon meat & leather skin", "Early sexual maturity (6–8 mo)"] },
        { name: "Changthangi", cat: "PASHMINA", col: P.sage, tract: "Ladakh (4000m)", hooks: ["Produces luxury Pashmina fiber", "12–14 micron undercoat", "Also Chegu in Himachal Pradesh"] }
      ],
      poultry: [
        { name: "White Leghorn", cat: "MEDITERR.", col: P.blue, tract: "Italy (Global Layer)", hooks: ["World's #1 layer (~300 eggs/yr)", "White ear lobes → WHITE eggs", "Light body, non-broody, early mature"] },
        { name: "Cornish", cat: "ENGLISH", col: P.teal, tract: "Cornwall, UK", hooks: ["Premier broiler SIRE line!", "Broad muscular breast · pea comb", "Yellow skin (exception in English!)"] },
        { name: "Plymouth Rock", cat: "AMERICAN", col: P.purple, tract: "USA", hooks: ["Premier broiler DAM line (White)", "Red ear lobes → BROWN eggs", "Barred variety carries Z-linked B"] },
        { name: "Brahma", cat: "ASIATIC", col: P.amberFill, tract: "Brahmaputra / Asia", hooks: ["Heavy massive body · pea comb", "FEATHERED shanks · slow maturing", "Persistent broodiness · brown eggs"] },
        { name: "Aseel", cat: "DESI GAME", col: P.sage, tract: "AP / UP (NBAGR)", hooks: ["India's premier game fowl", "Upright pugnacious stance · pea comb", "Heavy bone, high stamina"] },
        { name: "Kadaknath", cat: "DESI BLACK", col: P.coral, tract: "Jhabua, MP (GI Tag)", hooks: ["FIBROMELANOSIS (EDN3 duplication)", "Black skin, black meat, black bones!", "Iron-rich medicinal meat"] }
      ]
    };
    var list = db[sp] || db.cattle;
    var selIdx = Math.min(list.length - 1, Math.max(0, st.custom.selIdx != null ? st.custom.selIdx : 0));
    var cur = list[selIdx];

    // Grid of 6 clickable breed cards on top, spotlight panel on bottom
    var cols = 3, padX = 18, gap = 10, topY = 16;
    var cardW = (w - padX * 2 - gap * (cols - 1)) / cols;
    var cardH = 82;

    list.forEach(function (b, idx) {
      var r = Math.floor(idx / cols), c = idx % cols;
      var x = padX + c * (cardW + gap), y = topY + r * (cardH + gap);
      var isSel = idx === selIdx;
      env.drawCard(ctx, x, y, cardW, cardH, 10, isSel ? P.surface : P.surface2, isSel ? b.col : P.borderStrong, isSel ? 2.5 : 1.2);
      env.drawBadge(ctx, x + 10, y + 18, b.cat, b.col, P.textInvert, "left");
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(b.name, x + 10, y + 48);
      ctx.fillStyle = P.textMuted; ctx.font = "500 11px " + P.fontSans;
      ctx.fillText(b.tract, x + 10, y + 66);
      env.addHit({ x: x, y: y, w: cardW, h: cardH, onClick: function (s) { s.custom.selIdx = idx; } });
    });

    // Bottom spotlight box
    var sy = topY + 2 * (cardH + gap) + 6;
    var sh = h - sy - 14;
    env.drawCard(ctx, padX, sy, w - padX * 2, sh, 12, P.surface, cur.col, 2);
    ctx.fillStyle = cur.col; ctx.font = "700 15px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText(cur.name + "  —  3 Unforgettable VCI Exam Hooks", padX + 16, sy + 28);
    ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontMono; ctx.textAlign = "right";
    ctx.fillText("Native Tract: " + cur.tract, w - padX - 16, sy + 28);

    var hookW = (w - padX * 2 - 48) / 3;
    cur.hooks.forEach(function (hk, i) {
      var hx = padX + 14 + i * (hookW + 10);
      env.drawCard(ctx, hx, sy + 42, hookW, sh - 54, 8, P.surface2, P.border, 1);
      ctx.fillStyle = cur.col; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "left";
      ctx.fillText("HOOK #" + (i + 1), hx + 10, sy + 60);
      ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
      env.wrapText(ctx, hk, hx + 10, sy + 78, hookW - 18, 17, 3);
    });

    return {
      readouts: [
        { label: "Selected Breed", value: cur.name, tone: "accent" },
        { label: "Utility / Class", value: cur.cat, tone: "teal" },
        { label: "Native Tract", value: cur.tract, tone: "purple" },
        { label: "Registry Body", value: "ICAR-NBAGR, Karnal", tone: "ok" }
      ],
      insight: "<b>Tap any breed card above</b> to lock its signature exam hook! Remember the classic traps: <b>Bhadawari</b> = highest fat (8–13%), <b>Kankrej</b> = heaviest zebu + Sawai Chal, <b>Garole</b> = FecB prolificacy, <b>Kadaknath</b> = EDN3 fibromelanosis, <b>Mediterranean</b> = white ear lobes & white eggs!",
      formula: "NBAGR Registration: ≥3 gen continuity · Biometrics (100♂+100♀) · Nei's Genetic Distance D > 0.10"
    };
  });

  /* ------------------------------------------------------------
     3. ECONOMIC TRAITS & HERITABILITY LADDER (u3-t03)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_economic_traits", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var sp = st.params.species || "dairy";
    var sets = {
      dairy: [
        { name: "Calving Interval (12–13 mo)", h2: 0.08, bench: "365–400 days", tip: "Low h² → Improve via nutrition, heat detection & crossbreeding!" },
        { name: "Age at First Calving (AFC)", h2: 0.18, bench: "24–30 mo (CB) / 36m (Zebu)", tip: "Low-Med h² → Early heifer growth + pedigree/progeny selection." },
        { name: "Lactation Milk Yield (305d)", h2: 0.25, bench: "2,200–3,500 kg (Indian/CB)", tip: "Medium h² → Progeny Testing & BLUP / Genomic Selection." },
        { name: "Milk Fat % & SNF %", h2: 0.52, bench: "4.5% Cow / 7.5% Buffalo", tip: "High h² → Rapid gain via Individual (Mass) Selection!" }
      ],
      smallrum: [
        { name: "Litter Size / Twinning %", h2: 0.10, bench: "1.5–2.2 (Black Bengal/Garole)", tip: "Low h² → Family selection, FecB gene, or Crossbreeding." },
        { name: "Weaning Weight (90d)", h2: 0.22, bench: "12–16 kg (Lamb/Kid)", tip: "Medium h² → Influenced by dam's milk (maternal effect)." },
        { name: "Greasy Fleece Weight", h2: 0.35, bench: "1.5–2.5 kg/yr", tip: "Med-High h² → Individual + family selection." },
        { name: "Fiber Diameter (Microns)", h2: 0.55, bench: "12–14 μm Pashmina / 20 μm Wool", tip: "High h² → Individual mass selection works fast!" }
      ],
      swine: [
        { name: "Litter Size Born Alive", h2: 0.10, bench: "10–12 piglets", tip: "Low h² → Exploit Maternal Heterosis (Landrace × Large White)!" },
        { name: "Feed Conversion Ratio (FCR)", h2: 0.30, bench: "2.6 – 3.0 kg feed/kg gain", tip: "Medium h² → Performance testing of young boars." },
        { name: "Average Daily Gain (ADG)", h2: 0.35, bench: "650–800 g/day", tip: "Medium h² → Direct mass selection in sire lines." },
        { name: "Backfat Thickness / Lean %", h2: 0.55, bench: "< 18 mm backfat · 72% dressing", tip: "High h² → Ultrasound live-animal mass selection!" }
      ],
      poultry: [
        { name: "Hatchability & Viability", h2: 0.08, bench: "> 85% hatchability", tip: "Low h² → Pure hybrid vigor (4-way cross) + hatchery hygiene." },
        { name: "Hen-Housed Egg Prod. (HHEP)", h2: 0.22, bench: "290–310 eggs/yr (WLH)", tip: "Low-Med h² → Family / Sib selection + RRS." },
        { name: "Broiler 6-wk Body Wt & FCR", h2: 0.42, bench: "2.0–2.2 kg at FCR 1.65", tip: "High h² → Intense mass selection in Cornish sire lines!" },
        { name: "Egg Weight & Shell Quality", h2: 0.58, bench: "55–60 g standard egg", tip: "High h² → Fast response to individual selection!" }
      ]
    };
    var traits = sets[sp] || sets.dairy;
    var selIdx = Math.min(traits.length - 1, Math.max(0, st.custom.tIdx != null ? st.custom.tIdx : 2));
    var cur = traits[selIdx];

    // Top Spectrum Zones Bar
    var padX = 26, barY = 38, barW = w - padX * 2, barH = 26;
    var zones = [
      { lbl: "LOW h² (0–0.15): Crossbreed / Mgmt", f0: 0, f1: 0.23, col: P.coral },
      { lbl: "MEDIUM h² (0.15–0.35): Progeny / BLUP", f0: 0.23, f1: 0.54, col: P.blue },
      { lbl: "HIGH h² (0.35–0.65): Mass Selection!", f0: 0.54, f1: 1.0, col: P.sage }
    ];
    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("The Heritability (h²) Breeding Ladder — Tap Any Trait Row", padX, 24);

    zones.forEach(function (z) {
      var zx = padX + z.f0 * barW, zw = (z.f1 - z.f0) * barW;
      ctx.fillStyle = z.col; ctx.globalAlpha = 0.2;
      ctx.fillRect(zx, barY, zw, barH); ctx.globalAlpha = 1;
      ctx.strokeStyle = z.col; ctx.lineWidth = 1.5; ctx.strokeRect(zx, barY, zw, barH);
      ctx.fillStyle = z.col; ctx.font = "700 10px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText(z.lbl, zx + zw / 2, barY + 17);
    });

    // Interactive horizontal bars for the 4 traits
    traits.forEach(function (tr, i) {
      var ry = 82 + i * 54;
      var active = i === selIdx;
      var zCol = tr.h2 < 0.15 ? P.coral : (tr.h2 < 0.35 ? P.blue : P.sage);
      env.drawCard(ctx, padX, ry, barW, 44, 8, active ? P.surface : P.surface2, active ? zCol : P.border, active ? 2.2 : 1);

      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(tr.name, padX + 12, ry + 19);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono;
      ctx.fillText("Benchmark: " + tr.bench, padX + 12, ry + 36);

      var gx = padX + barW * 0.48, gw = barW * 0.40;
      ctx.fillStyle = P.bgAlt;
      env.roundRect(ctx, gx, ry + 13, gw, 18, 9); ctx.fill();
      ctx.fillStyle = zCol;
      env.roundRect(ctx, gx, ry + 13, Math.max(12, (tr.h2 / 0.65) * gw), 18, 9); ctx.fill();

      ctx.fillStyle = zCol; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "right";
      ctx.fillText("h² = " + tr.h2.toFixed(2), padX + barW - 12, ry + 27);

      env.addHit({ x: padX, y: ry, w: barW, h: 44, onClick: function (s) { s.custom.tIdx = i; } });
    });

    // Bottom Action Rule Strip
    var footY = 308;
    var fCol = cur.h2 < 0.15 ? P.coral : (cur.h2 < 0.35 ? P.blue : P.sage);
    env.drawCard(ctx, padX, footY, barW, h - footY - 14, 10, P.surface, fCol, 2);
    ctx.fillStyle = fCol; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("BREEDING STRATEGY FOR " + cur.name.toUpperCase() + ":", padX + 14, footY + 24);
    ctx.fillStyle = P.text; ctx.font = "600 13px " + P.fontSans;
    env.wrapText(ctx, cur.tip, padX + 14, footY + 46, barW - 28, 18, 2);

    return {
      readouts: [
        { label: "Selected Trait", value: cur.name.split("(")[0].trim(), tone: "accent" },
        { label: "Heritability (h²)", value: cur.h2.toFixed(2), tone: cur.h2 < 0.15 ? "danger" : (cur.h2 >= 0.35 ? "ok" : "teal") },
        { label: "Target Benchmark", value: cur.bench, tone: "purple" }
      ],
      insight: "<b>Golden Rule of Economic Traits:</b> <b>Fitness/Reproduction</b> traits always have the LOWEST h² (~0.05–0.10, respond best to heterosis & management), <b>Milk/Growth</b> are MEDIUM (~0.25–0.35), and <b>Carcass/Fat%/Egg Weight</b> are HIGHEST (~0.50+, respond rapidly to individual mass selection)!",
      formula: "h² Ladder: Reproduction (0.05–0.10) < Production (0.20–0.35) < Carcass & Quality (0.45–0.65)"
    };
  });

  /* ------------------------------------------------------------
     4. 5-WAY SELECTION BASES MATCHER (u3-t05)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_selection_bases", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var sc = st.params.scenario || "milk_bull";
    var bases = [
      { id: "ind", name: "Individual (Mass)", acc: 0.72, L: 2.0, col: P.sage, best: "High h² traits visible in BOTH sexes (Body wt, Wool, Backfat)" },
      { id: "ped", name: "Pedigree", acc: 0.45, L: 1.0, col: P.amberFill, best: "Young animals BEFORE they express traits (Newborn bull calves)" },
      { id: "fam", name: "Family", acc: 0.62, L: 2.5, col: P.teal, best: "Low h² traits in large families (Poultry egg prod, Swine litter)" },
      { id: "sib", name: "Sib Testing", acc: 0.68, L: 2.2, col: P.purple, best: "Carcass / Slaughter traits (You can't breed a slaughtered animal!)" },
      { id: "prog", name: "Progeny Testing", acc: 0.93, L: 6.0, col: P.blue, best: "Sex-limited traits in MALES (Dairy bull's milk genes via daughters!)" }
    ];
    var scenarios = {
      milk_bull: { win: "prog", title: "Evaluating a Dairy Bull for Milk Yield (Sex-Limited!)", why: "Bulls don't give milk! Only Progeny Testing (measuring 40+ daughters) pushes accuracy r_TI to ~90% — despite a long L (5.5–6 yrs)." },
      carcass:   { win: "sib",  title: "Selecting Pigs/Broilers for Carcass Marbling (Slaughter Trait)", why: "Measuring meat quality requires slaughtering the animal! Slaughter full/half-sibs, then breed the surviving live brothers/sisters." },
      newborn:   { win: "ped",  title: "Buying a 2-Month-Old Sahiwal Bull Calf at Farm Auction", why: "No own performance or progeny yet! Pedigree (Sire + Dam EBV) is fastest (L lowest) though accuracy caps at ~0.50." },
      growth:    { win: "ind",  title: "Selecting Ram Lambs for 6-Month Body Weight (High h² = 0.45)", why: "Trait is expressed early in both sexes with high h²! Own phenotype (Mass selection) is fast, cheap, and accurate." },
      eggs:      { win: "fam",  title: "Selecting Laying Hens for Low-h² Survivability / Egg Number", why: "Low h² + large poultry full-sib families average out environmental noise — Family Selection shines!" }
    };
    var curSc = scenarios[sc] || scenarios.milk_bull;
    var winBase = bases.filter(function (b) { return b.id === curSc.win; })[0];

    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Scenario: " + curSc.title, 20, 26);

    // 5 Basis Cards across top
    var padX = 16, gap = 8, cw = (w - padX * 2 - gap * 4) / 5, cy = 42, ch = 158;
    bases.forEach(function (b, idx) {
      var x = padX + idx * (cw + gap);
      var isWin = b.id === curSc.win;
      env.drawCard(ctx, x, cy, cw, ch, 10, isWin ? P.surface : P.surface2, isWin ? b.col : P.border, isWin ? 3 : 1);
      if (isWin) env.drawBadge(ctx, x + cw / 2, cy + 16, "★ BEST MATCH", b.col, P.textInvert, "center");
      ctx.fillStyle = isWin ? b.col : P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText(b.name, x + cw / 2, cy + 44);

      // Accuracy vertical bar
      var barH = 66, bx = x + cw * 0.25, by = cy + 56;
      ctx.fillStyle = P.bgAlt; ctx.fillRect(bx, by, 16, barH);
      ctx.fillStyle = b.col; ctx.fillRect(bx, by + barH * (1 - b.acc), 16, barH * b.acc);
      ctx.fillStyle = P.textMuted; ctx.font = "700 10px " + P.fontMono;
      ctx.fillText("Acc", bx + 8, by + barH + 14);
      ctx.fillText(Math.round(b.acc * 100) + "%", bx + 8, by - 4);

      // Speed (inverse of L) vertical bar
      var spd = Math.max(0.18, 1 - (b.L - 1) / 6.5);
      var bx2 = x + cw * 0.62;
      ctx.fillStyle = P.bgAlt; ctx.fillRect(bx2, by, 16, barH);
      ctx.fillStyle = P.amberFill; ctx.fillRect(bx2, by + barH * (1 - spd), 16, barH * spd);
      ctx.fillStyle = P.textMuted; ctx.font = "700 10px " + P.fontMono;
      ctx.fillText("L=" + b.L + "y", bx2 + 8, by + barH + 14);

      env.addHit({ x: x, y: cy, w: cw, h: ch, onClick: function (s) {
        var rev = { prog: "milk_bull", sib: "carcass", ped: "newborn", ind: "growth", fam: "eggs" };
        s.params.scenario = rev[b.id];
      }});
    });

    // Bottom Explanation Card
    var by2 = 216;
    env.drawCard(ctx, padX, by2, w - padX * 2, h - by2 - 16, 12, P.surface, winBase.col, 2);
    ctx.fillStyle = winBase.col; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("WINNER: " + winBase.name.toUpperCase() + " SELECTION", padX + 16, by2 + 28);
    ctx.fillStyle = P.text; ctx.font = "600 13px " + P.fontSans;
    env.wrapText(ctx, curSc.why, padX + 16, by2 + 52, w - padX * 2 - 32, 19, 3);
    ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontMono;
    env.wrapText(ctx, "Use When: " + winBase.best, padX + 16, by2 + 112, w - padX * 2 - 32, 17, 2);

    return {
      readouts: [
        { label: "Best Basis", value: winBase.name, tone: "ok" },
        { label: "Max Accuracy", value: Math.round(winBase.acc * 100) + "%", tone: "accent" },
        { label: "Typical L", value: winBase.L + " yrs", tone: winBase.L >= 5 ? "warn" : "teal" }
      ],
      insight: "<b>Memory Shortcut for All 5 Bases:</b> High h² = <b>Individual</b> · Young calf = <b>Pedigree</b> · Slaughter trait = <b>Sib</b> · Sex-limited male = <b>Progeny</b> · Low h² big family = <b>Family</b>!",
      formula: "Progeny Accuracy r_TI = √[ n·h² / (4 + (n−1)h²) ]   |   Individual Accuracy r_TI = √h²"
    };
  });

  /* ------------------------------------------------------------
     5. MATING SYSTEMS 2x2 DECISION MATRIX (u3-t08)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_mating_matrix", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = st.params.system || "inbreed";
    var cards = [
      { id: "inbreed", x: 0, y: 0, title: "INBREEDING", sub: "Genetic: Related × Related", col: P.coral,
        homo: 85, varr: 30, het: 10, desc: "Mating relatives closer than herd average (Full-sib, Linebreeding). Boosts HOMOZYGOSITY & prepotency, exposes recessives (Inbreeding Depression)." },
      { id: "outbreed", x: 1, y: 0, title: "OUTBREEDING", sub: "Genetic: Unrelated × Unrelated", col: P.blue,
        homo: 20, varr: 65, het: 95, desc: "Crossbreeding, Grading-Up, Outcrossing. Boosts HETEROZYGOSITY & HETEROSIS (Hybrid Vigour), masks deleterious recessives!" },
      { id: "pos_assort", x: 0, y: 1, title: "POSITIVE ASSORTATIVE", sub: "Phenotypic: Like × Like (Best×Best)", col: P.purple,
        homo: 62, varr: 92, het: 45, desc: "Tall × Tall, High-Yield × High-Yield. Splits herd into extremes → INCREASES total phenotypic variance (unlike inbreeding's family divergence)!" },
      { id: "neg_assort", x: 1, y: 1, title: "NEGATIVE ASSORTATIVE", sub: "Phenotypic: Unlike × Unlike (Corrective)", col: P.teal,
        homo: 35, varr: 22, het: 70, desc: "Corrective mating (e.g., high-yield weak-udder cow × strong-udder bull). Pulls offspring toward intermediate → DECREASES herd variance!" }
    ];
    var cur = cards.filter(function (c) { return c.id === mode; })[0] || cards[0];

    var padX = 20, topY = 34, gap = 12;
    var leftW = w * 0.60, qw = (leftW - gap) / 2, qh = (h - topY - 22 - gap) / 2;

    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Tap Any Quadrant to Compare Genetic vs Phenotypic Mating Systems", padX, 22);

    cards.forEach(function (c) {
      var x = padX + c.x * (qw + gap), y = topY + c.y * (qh + gap);
      var active = c.id === mode;
      env.drawCard(ctx, x, y, qw, qh, 12, active ? P.surface : P.surface2, active ? c.col : P.borderStrong, active ? 3 : 1.2);
      env.drawBadge(ctx, x + 12, y + 22, c.x === 0 ? (c.y === 0 ? "PEDIGREE CLOSE" : "LIKE × LIKE") : (c.y === 0 ? "PEDIGREE DISTANT" : "CORRECTIVE"), c.col, P.textInvert, "left");
      ctx.fillStyle = active ? c.col : P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(c.title, x + 12, y + 52);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans;
      env.wrapText(ctx, c.sub, x + 12, y + 72, qw - 24, 16, 2);
      if (active) {
        ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontMono;
        ctx.fillText("★ Active Selection", x + 12, y + qh - 14);
      }
      env.addHit({ x: x, y: y, w: qw, h: qh, onClick: function (s) { s.params.system = c.id; } });
    });

    // Right live impact meters
    var rx = padX + leftW + 14, rw = w - rx - 18;
    env.drawCard(ctx, rx, topY, rw, h - topY - 22, 12, P.surface, cur.col, 2);
    ctx.fillStyle = cur.col; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText(cur.title, rx + 14, topY + 28);

    var meters = [
      { lbl: "Homozygosity", val: cur.homo, col: P.coral },
      { lbl: "Herd Variance", val: cur.varr, col: P.purple },
      { lbl: "Heterosis / Vigour", val: cur.het, col: P.sage }
    ];
    meters.forEach(function (mt, i) {
      var my = topY + 52 + i * 48;
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(mt.lbl, rx + 14, my);
      ctx.fillStyle = P.text; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "right";
      ctx.fillText(mt.val + "%", rx + rw - 14, my);
      ctx.fillStyle = P.bgAlt; env.roundRect(ctx, rx + 14, my + 6, rw - 28, 14, 7); ctx.fill();
      ctx.fillStyle = mt.col; env.roundRect(ctx, rx + 14, my + 6, (rw - 28) * (mt.val / 100), 14, 7); ctx.fill();
    });

    ctx.fillStyle = P.text; ctx.font = "500 12px " + P.fontSans; ctx.textAlign = "left";
    env.wrapText(ctx, cur.desc, rx + 14, topY + 206, rw - 28, 17, 6);

    return {
      readouts: [
        { label: "Mating System", value: cur.title, tone: "accent" },
        { label: "Homozygosity", value: cur.homo > 55 ? "Increases ↑" : "Decreases ↓", tone: cur.homo > 55 ? "danger" : "ok" },
        { label: "Phenotypic Variance", value: cur.varr > 60 ? "Expands ↑" : "Narrows ↓", tone: "purple" }
      ],
      insight: "<b>VCI Distinction:</b> <b>Inbreeding/Outbreeding</b> mate by <i>Pedigree Relationship</i> (affects ALL loci), whereas <b>Assortative/Disassortative</b> mate by <i>Phenotypic Likeness</i> (affects ONLY the selected trait's loci)!",
      formula: "Random Mating → HWE Constant | Inbreeding → ↑Homozygosity | Corrective (Neg. Assort.) → ↓Variance"
    };
  });

  /* ------------------------------------------------------------
     6. INTERACTIVE WRIGHT'S PATH-TRACING PLAYGROUND (u3-t09, p3-t04)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_wright_tracer", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mating = st.params.mating || "fullsib";
    var fA = st.params.fA != null ? st.params.fA : 0;
    var showPath = st.params.traceStep != null ? Math.round(st.params.traceStep) : 2; // 0=pedigree, 1=highlight CA, 2=trace n1+n2 & solve

    var presets = {
      selfing:    { name: "Selfing", n1: 0, n2: 0, nPaths: 1, rBase: 1.0, nodes: [
        { id: "A", lbl: "Common Parent A", x: 0.36, y: 0.24, ca: true },
        { id: "X", lbl: "Offspring X", x: 0.36, y: 0.78, target: true }
      ], edges: [["A", "X", -44, 1], ["A", "X", 44, 2]] },
      parent_off: { name: "Sire × Daughter", n1: 0, n2: 1, nPaths: 1, rBase: 0.5, nodes: [
        { id: "A", lbl: "Sire (A) ★", x: 0.25, y: 0.22, ca: true },
        { id: "D0", lbl: "Dam", x: 0.52, y: 0.22 },
        { id: "D1", lbl: "Daughter (D)", x: 0.48, y: 0.54 },
        { id: "X", lbl: "Offspring X", x: 0.34, y: 0.84, target: true }
      ], edges: [["A", "D1", 0, 2], ["D0", "D1", 0, 0], ["A", "X", 0, 1], ["D1", "X", 0, 2]] },
      fullsib:    { name: "Full-Sib Mating", n1: 1, n2: 1, nPaths: 2, rBase: 0.5, nodes: [
        { id: "A", lbl: "Grand-Sire A ★", x: 0.22, y: 0.18, ca: true },
        { id: "B", lbl: "Grand-Dam B ★", x: 0.50, y: 0.18, ca: true },
        { id: "S", lbl: "Brother (Sire)", x: 0.22, y: 0.52 },
        { id: "D", lbl: "Sister (Dam)", x: 0.50, y: 0.52 },
        { id: "X", lbl: "Offspring X", x: 0.36, y: 0.84, target: true }
      ], edges: [["A", "S", 0, 1], ["A", "D", 0, 2], ["B", "S", 0, 1], ["B", "D", 0, 2], ["S", "X", 0, 1], ["D", "X", 0, 2]] },
      halfsib:    { name: "Half-Sib Mating", n1: 1, n2: 1, nPaths: 1, rBase: 0.25, nodes: [
        { id: "A", lbl: "Common Sire A ★", x: 0.36, y: 0.18, ca: true },
        { id: "M1", lbl: "Dam 1", x: 0.12, y: 0.18 },
        { id: "M2", lbl: "Dam 2", x: 0.60, y: 0.18 },
        { id: "S", lbl: "Half-Bro (S)", x: 0.22, y: 0.52 },
        { id: "D", lbl: "Half-Sis (D)", x: 0.50, y: 0.52 },
        { id: "X", lbl: "Offspring X", x: 0.36, y: 0.84, target: true }
      ], edges: [["A", "S", 0, 1], ["A", "D", 0, 2], ["M1", "S", 0, 0], ["M2", "D", 0, 0], ["S", "X", 0, 1], ["D", "X", 0, 2]] },
      cousin:     { name: "First-Cousin", n1: 2, n2: 2, nPaths: 2, rBase: 0.125, nodes: [
        { id: "A", lbl: "GP-1 (A) ★", x: 0.24, y: 0.14, ca: true },
        { id: "B", lbl: "GP-2 (B) ★", x: 0.48, y: 0.14, ca: true },
        { id: "P1", lbl: "Parent 1", x: 0.20, y: 0.38 },
        { id: "P2", lbl: "Parent 2", x: 0.52, y: 0.38 },
        { id: "S", lbl: "Cousin 1 (S)", x: 0.20, y: 0.64 },
        { id: "D", lbl: "Cousin 2 (D)", x: 0.52, y: 0.64 },
        { id: "X", lbl: "Offspring X", x: 0.36, y: 0.88, target: true }
      ], edges: [["A", "P1", 0, 1], ["A", "P2", 0, 2], ["B", "P1", 0, 1], ["B", "P2", 0, 2], ["P1", "S", 0, 1], ["P2", "D", 0, 2], ["S", "X", 0, 1], ["D", "X", 0, 2]] }
    };
    var pr = presets[mating] || presets.fullsib;
    var singlePath = Math.pow(0.5, pr.n1 + pr.n2 + 1) * (1 + fA);
    var fX = pr.nPaths * singlePath;
    var rSD = Math.min(1, pr.rBase * (1 + fA));

    // Left Pedigree Graph
    var nmap = {};
    pr.nodes.forEach(function (nd) { nmap[nd.id] = { x: nd.x * w, y: nd.y * h, nd: nd }; });

    pr.edges.forEach(function (ed) {
      var a = nmap[ed[0]], b = nmap[ed[1]], side = ed[3];
      var activeEdge = showPath >= 2 && side > 0;
      ctx.strokeStyle = activeEdge ? (side === 1 ? P.blue : P.teal) : P.borderStrong;
      ctx.lineWidth = activeEdge ? 3.5 : 2;
      ctx.beginPath();
      if (ed[2]) {
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo((a.x + b.x) / 2 + ed[2], (a.y + b.y) / 2, b.x, b.y);
      } else {
        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
    });

    ctx.font = "700 11px " + P.fontSans;
    pr.nodes.forEach(function (nd) {
      var p = nmap[nd.id];
      var tw = ctx.measureText(nd.lbl).width;
      var pw = Math.max(76, tw + 20), ph = 30;
      var isCA = nd.ca && showPath >= 1;
      var bg = nd.target ? P.coral : (isCA ? P.blue : P.surface2);
      var br = nd.target ? P.coral : (isCA ? P.blueDark : P.borderStrong);
      env.drawCard(ctx, p.x - pw / 2, p.y - ph / 2, pw, ph, 15, bg, br, isCA || nd.target ? 2.5 : 1.5);
      ctx.fillStyle = (nd.target || isCA) ? P.textInvert : P.text;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(nd.lbl, p.x, p.y);
      env.addHit({ x: p.x - pw / 2, y: p.y - ph / 2, w: pw, h: ph, onClick: function (s) {
        s.params.traceStep = ((Math.round(s.params.traceStep || 0) + 1) % 3);
      }});
    });
    ctx.textBaseline = "alphabetic";

    // Right Step-by-Step Formula Workbench Card
    var rx = w * 0.64, rw = w - rx - 16;
    env.drawCard(ctx, rx, 18, rw, h - 36, 12, P.surface2, P.blue, 2);
    ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("WRIGHT'S 3-STEP SOLVER", rx + 14, 42);

    var stepsText = [
      { ok: showPath >= 1, col: P.blue, t: "Step 1: Find Common Ancestor(s)", d: pr.nPaths + " path(s) via " + (pr.nPaths === 2 ? "A & B" : "Ancestor A") + " (F_A = " + (fA * 100).toFixed(0) + "%)" },
      { ok: showPath >= 2, col: P.teal, t: "Step 2: Count Arrow Steps", d: "Sire→CA: n₁ = " + pr.n1 + "   |   Dam→CA: n₂ = " + pr.n2 + "\nExponent = n₁ + n₂ + 1 = " + (pr.n1 + pr.n2 + 1) },
      { ok: showPath >= 2, col: P.coral, t: "Step 3: Multiply & Sum!", d: pr.nPaths + " × (½)^" + (pr.n1 + pr.n2 + 1) + " × (1 + " + fA.toFixed(2) + ")\n= " + fX.toFixed(4) + "  (" + (fX * 100).toFixed(2) + "%)" }
    ];
    stepsText.forEach(function (stx, i) {
      var sy = 60 + i * 94;
      env.drawCard(ctx, rx + 10, sy, rw - 20, 84, 8, stx.ok ? P.surface : P.bgAlt, stx.ok ? stx.col : P.border, stx.ok ? 2 : 1);
      ctx.fillStyle = stx.ok ? stx.col : P.textMuted; ctx.font = "700 12px " + P.fontSans;
      ctx.fillText(stx.t, rx + 20, sy + 22);
      ctx.fillStyle = stx.ok ? P.text : P.textFaint; ctx.font = "600 11px " + P.fontMono;
      stx.d.split("\n").forEach(function (ln, li) {
        ctx.fillText(ln, rx + 20, sy + 44 + li * 18);
      });
      env.addHit({ x: rx + 10, y: sy, w: rw - 20, h: 84, onClick: function (s) { s.params.traceStep = Math.min(2, i + 1); } });
    });

    return {
      readouts: [
        { label: "Inbreeding (F_X)", value: (fX * 100).toFixed(2) + "%", tone: fX >= 0.25 ? "danger" : "warn" },
        { label: "Relationship (R_SD)", value: (rSD * 100).toFixed(1) + "%", tone: "accent" },
        { label: "Steps (n₁, n₂)", value: "n₁=" + pr.n1 + ", n₂=" + pr.n2 + " (" + pr.nPaths + " path" + (pr.nPaths > 1 ? "s" : "") + ")", tone: "teal" }
      ],
      insight: "<b>Click any pedigree node or solver card to step through Wright's Path Formula!</b> Remember the 3 golden board values: <b>Full-Sib / Parent×Offspring = 25%</b>, <b>Half-Sib = 12.5%</b>, <b>First-Cousin = 6.25%</b>!",
      formula: "F_X = Σ [ (½)^(n₁ + n₂ + 1) · (1 + F_A) ]   |   Note: n₁ & n₂ count steps from Sire & Dam to Common Ancestor"
    };
  });

  /* ------------------------------------------------------------
     7. INBREEDING DEPRESSION & HOMOZYGOSITY COLLAPSE (u3-t10)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_inbreeding_depression", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var F = (st.params.F != null ? st.params.F : 25) / 100;

    // Top half: 10 Loci Genome Strip turning from Heterozygous (colorful) to Homozygous (uniform + lethal red pop-outs!)
    var padX = 24, topY = 44, lociN = 10;
    var homCount = Math.round(F * lociN);
    var loci = [
      ["A", "a", false], ["B", "b", true], ["C", "c", false], ["D", "d", true], ["E", "e", false],
      ["F", "f", false], ["G", "g", true], ["H", "h", false], ["K", "k", true], ["M", "m", false]
    ];
    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("10-Locus Animal Genome at F = " + Math.round(F * 100) + "%  (Red = Exposed Recessive Defects!)", padX, 26);

    var lw = (w - padX * 2 - (lociN - 1) * 6) / lociN;
    var exposedCount = 0;
    for (var i = 0; i < lociN; i++) {
      var lx = padX + i * (lw + 6);
      var isHom = i < homCount;
      var isDefect = isHom && loci[i][2];
      if (isDefect) exposedCount++;
      var geno = isHom ? (loci[i][2] ? loci[i][1] + loci[i][1] : loci[i][0] + loci[i][0]) : (loci[i][0] + loci[i][1]);
      var col = isDefect ? P.danger : (isHom ? P.amberFill : P.teal);
      env.drawCard(ctx, lx, topY, lw, 68, 8, isDefect ? P.dangerSoft : (isHom ? P.amberLight : P.tealLight), col, isDefect ? 2.5 : 1.5);
      ctx.fillStyle = col; ctx.font = "700 16px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText(geno, lx + lw / 2, topY + 34);
      ctx.fillStyle = isDefect ? P.danger : P.textMuted; ctx.font = "700 9px " + P.fontSans;
      ctx.fillText(isDefect ? "DEFECT!" : (isHom ? "Homo." : "Het."), lx + lw / 2, topY + 55);
    }

    // Bottom half: Trait-wise Inbreeding Depression Comparison (Fitness crashes vs Carcass stable!)
    var y0 = 140;
    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Phenotypic Drop per 10% Rise in Inbreeding (F) — Fitness Crashes Most!", padX, y0);

    var traits = [
      { lbl: "Fertility / Conception & Calf Survival (Low h² = 0.05)", dropPer10: 7.0, col: P.danger },
      { lbl: "305-Day Milk Yield & Litter Weaning Wt (Med h² = 0.25)", dropPer10: 3.2, col: P.amberFill },
      { lbl: "Carcass Dressing % & Wool/Fat % (High h² = 0.55)", dropPer10: 0.6, col: P.sage }
    ];
    traits.forEach(function (tr, idx) {
      var ty = y0 + 20 + idx * 66;
      var dropPct = Math.min(60, (F / 0.10) * tr.dropPer10);
      var rem = 100 - dropPct;
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(tr.lbl, padX, ty + 14);
      ctx.fillStyle = tr.col; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "right";
      ctx.fillText("−" + dropPct.toFixed(1) + "% (" + rem.toFixed(0) + "% left)", w - padX, ty + 14);

      ctx.fillStyle = P.bgAlt; env.roundRect(ctx, padX, ty + 22, w - padX * 2, 24, 6); ctx.fill();
      ctx.fillStyle = tr.col; env.roundRect(ctx, padX, ty + 22, (w - padX * 2) * (rem / 100), 24, 6); ctx.fill();
      if (dropPct > 1) {
        ctx.fillStyle = P.dangerSoft;
        ctx.fillRect(padX + (w - padX * 2) * (rem / 100), ty + 22, (w - padX * 2) * (dropPct / 100), 24);
      }
    });

    return {
      readouts: [
        { label: "Inbreeding (F)", value: Math.round(F * 100) + "%", tone: F >= 0.25 ? "danger" : "warn" },
        { label: "Heterozygosity Lost", value: "−" + Math.round(F * 100) + "%", tone: "danger" },
        { label: "Exposed Recessives", value: exposedCount + " lethal/defect loci", tone: exposedCount > 0 ? "danger" : "ok" },
        { label: "Hardest Hit Trait", value: "Fertility (Low h²)", tone: "purple" }
      ],
      insight: "<b>Why Inbreeding Hurts Fertility Most:</b> Fitness/reproductive traits depend heavily on <b>Dominance & Overdominance (V_D)</b>. As F rises, heterozygotes (`Bb`, `Dd`) collapse into homozygotes (`bb`, `dd`), exposing hidden deleterious recessives (e.g., BLAD, bulldog calf, poor semen quality)!",
      formula: "H_t = H₀ (1 − F)   |   ΔM (Depression) = −2 · F · Σ p·q·d   (Zero if d = 0!)"
    };
  });

  /* ------------------------------------------------------------
     8. RECURRENT (RS) vs RECIPROCAL RECURRENT SELECTION (RRS) (u3-t13)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_rs_rrs_flow", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = st.params.mode || "rrs";
    var cx = w * 0.5;

    if (mode === "rs") {
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("RECURRENT SELECTION (RS) — Hull (1945) · 1 Open Population × Fixed Inbred Tester", cx, 26);

      var b1 = { x: w * 0.22, y: 88, w: 185, h: 66 };
      var b2 = { x: w * 0.78, y: 88, w: 185, h: 66 };
      var b3 = { x: cx, y: 204, w: 260, h: 62 };
      var b4 = { x: w * 0.22, y: 318, w: 230, h: 52 };

      env.drawCard(ctx, b1.x - b1.w / 2, b1.y - b1.h / 2, b1.w, b1.h, 10, P.blueLight, P.blue, 2.5);
      ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Source Population A", b1.x, b1.y - 6);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("(Heterozygous / Segregating)", b1.x, b1.y + 14);

      env.drawCard(ctx, b2.x - b2.w / 2, b2.y - b2.h / 2, b2.w, b2.h, 10, P.amberLight, P.amberFill, 2.5);
      ctx.fillStyle = P.amber; ctx.font = "700 13px " + P.fontSans; ctx.fillText("FIXED Inbred Tester (T)", b2.x, b2.y - 6);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("(Does NOT change each cycle!)", b2.x, b2.y + 14);

      env.drawArrow(ctx, b1.x + 30, b1.y + 35, cx - 50, b3.y - 34, P.blue, 3);
      env.drawArrow(ctx, b2.x - 30, b2.y + 35, cx + 50, b3.y - 34, P.amberFill, 3);

      env.drawCard(ctx, b3.x - b3.w / 2, b3.y - b3.h / 2, b3.w, b3.h, 10, P.purpleLight, P.purple, 2.5);
      ctx.fillStyle = P.purple; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Testcross Progeny (A × T)", cx, b3.y - 6);
      ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans; ctx.fillText("Evaluate Crossbred Merit (SCA!)", cx, b3.y + 14);

      env.drawArrow(ctx, cx - 40, b3.y + 33, b4.x + 40, b4.y - 28, P.sage, 3);
      env.drawCard(ctx, b4.x - b4.w / 2, b4.y - b4.h / 2, b4.w, b4.h, 10, P.okSoft, P.sage, 2.5);
      ctx.fillStyle = P.sage; ctx.font = "700 12px " + P.fontSans; ctx.fillText("Inter-mate Top Parents of Pop A", b4.x, b4.y - 4);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("Loop back to Next Cycle!", b4.x, b4.y + 14);

      env.drawArrow(ctx, b4.x - b4.w / 2 + 16, b4.y - 28, b1.x - b1.w / 2 + 16, b1.y + 35, P.sage, 3);
      env.drawBadge(ctx, w * 0.74, b4.y, "Improves ONLY Pop A", P.amberFill, P.textInvert, "center");
    } else {
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("RECIPROCAL RECURRENT SELECTION (RRS) — Comstock, Robinson & Harvey (1949)", cx, 26);

      var la = { x: w * 0.22, y: 92, w: 195, h: 66 };
      var lb = { x: w * 0.78, y: 92, w: 195, h: 66 };
      var ab = { x: cx, y: 204, w: 280, h: 64 };
      var na = { x: w * 0.22, y: 318, w: 195, h: 52 };
      var nb = { x: w * 0.78, y: 318, w: 195, h: 52 };

      env.drawCard(ctx, la.x - la.w / 2, la.y - la.h / 2, la.w, la.h, 10, P.blueLight, P.blue, 2.5);
      ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Line A (Both ♂ & ♀)", la.x, la.y - 6);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("Improves EACH cycle!", la.x, la.y + 14);

      env.drawCard(ctx, lb.x - lb.w / 2, lb.y - lb.h / 2, lb.w, lb.h, 10, P.tealLight, P.teal, 2.5);
      ctx.fillStyle = P.teal; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Line B (Both ♂ & ♀)", lb.x, lb.y - 6);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("Improves EACH cycle!", lb.x, lb.y + 14);

      env.drawArrow(ctx, la.x + 35, la.y + 35, cx - 55, ab.y - 34, P.blue, 3);
      env.drawArrow(ctx, lb.x - 35, lb.y + 35, cx + 55, ab.y - 34, P.teal, 3);
      env.drawBadge(ctx, cx, 146, "A♂ × B♀  AND  B♂ × A♀", P.purple, P.textInvert, "center");

      env.drawCard(ctx, ab.x - ab.w / 2, ab.y - ab.h / 2, ab.w, ab.h, 10, P.purpleLight, P.purple, 2.5);
      ctx.fillStyle = P.purple; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Evaluate Reciprocal Cross Progeny", cx, ab.y - 6);
      ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans; ctx.fillText("Captures BOTH GCA (V_A) + SCA (V_D)!", cx, ab.y + 14);

      env.drawArrow(ctx, cx - 60, ab.y + 34, na.x + 25, na.y - 28, P.blue, 3);
      env.drawArrow(ctx, cx + 60, ab.y + 34, nb.x - 25, nb.y - 28, P.teal, 3);

      env.drawCard(ctx, na.x - na.w / 2, na.y - na.h / 2, na.w, na.h, 10, P.okSoft, P.blue, 2);
      ctx.fillStyle = P.blue; ctx.font = "700 12px " + P.fontSans; ctx.fillText("Select & Mate Top Line A", na.x, na.y + 4);
      env.drawCard(ctx, nb.x - nb.w / 2, nb.y - nb.h / 2, nb.w, nb.h, 10, P.okSoft, P.teal, 2);
      ctx.fillStyle = P.teal; ctx.font = "700 12px " + P.fontSans; ctx.fillText("Select & Mate Top Line B", nb.x, nb.y + 4);

      env.drawArrow(ctx, na.x - na.w / 2 + 16, na.y - 28, la.x - la.w / 2 + 16, la.y + 35, P.blue, 3);
      env.drawArrow(ctx, nb.x + nb.w / 2 - 16, nb.y - 28, lb.x + lb.w / 2 - 16, lb.y + 35, P.teal, 3);
    }

    return {
      readouts: [
        { label: "Method", value: mode === "rrs" ? "RRS (Comstock 1949)" : "RS (Hull 1945)", tone: "accent" },
        { label: "Populations Improved", value: mode === "rrs" ? "BOTH Lines A & B" : "Only Pop A (Fixed Tester)", tone: mode === "rrs" ? "ok" : "warn" },
        { label: "Genetic Action", value: mode === "rrs" ? "GCA + SCA (Overdom.)" : "Specific Combining (SCA)", tone: "purple" },
        { label: "Major Application", value: "Commercial Poultry & Swine", tone: "teal" }
      ],
      insight: mode === "rrs"
        ? "<b>Why Poultry Breeders Love RRS:</b> Neither line is a static tester — <b>Line A and Line B act as testers for EACH OTHER</b>! Every cycle drives complementary alleles in opposite directions, maximizing crossbred egg/broiler hybrid vigour!"
        : "<b>Recurrent Selection (Hull 1945):</b> Uses ONE already-fixed inbred tester line. Only the segregating Population A improves each cycle to nick specifically with that fixed tester.",
      formula: "GCA = Additive effect (V_A)   |   SCA = Non-Additive Dominance/Overdominance (V_D) → Exploited by RRS!"
    };
  });

  /* ------------------------------------------------------------
     9. FOUR ICONIC BREEDING PYRAMIDS & PATHWAYS (u3-t14, t15, t16, t18)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_breeding_pyramids", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.defaultMode || st.params.mode || "onbs";
    var cx = w * 0.5;

    if (mode === "onbs") {
      var isOpen = (st.params.nucleusType || "open") === "open";
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText(isOpen ? "OPEN NUCLEUS BREEDING SYSTEM (ONBS) — Two-Way Gene Flow!" : "CLOSED NUCLEUS BREEDING — One-Way Downward Flow Only", cx, 26);

      // 3-Tier Pyramid
      var tiers = [
        { y: 52, h: 74, w: w * 0.34, col: P.blue, bg: P.blueLight, lbl: "NUCLEUS HERD (Top 5–10%)", sub: "Intense recording · MOET · Elite AI Bulls" },
        { y: 152, h: 74, w: w * 0.54, col: P.teal, bg: P.tealLight, lbl: "MULTIPLIER TIER (15–20%)", sub: "Multiplies superior Nucleus bulls/semen" },
        { y: 252, h: 86, w: w * 0.78, col: P.purple, bg: P.purpleLight, lbl: "BASE / COMMERCIAL HERD (75%+)", sub: "Village & commercial farms — large genetic pool" }
      ];
      tiers.forEach(function (t) {
        env.drawCard(ctx, cx - t.w / 2, t.y, t.w, t.h, 12, t.bg, t.col, 2.5);
        ctx.fillStyle = t.col; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(t.lbl, cx, t.y + 30);
        ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
        ctx.fillText(t.sub, cx, t.y + 52);
      });

      // Downward arrows (Males/Semen) — cleanly placed on left flank (zero overlap!)
      ctx.save();
      ctx.strokeStyle = P.blue; ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx - w * 0.18, 92);
      ctx.quadraticCurveTo(cx - w * 0.42, 175, cx - w * 0.32, 250);
      ctx.stroke();
      ctx.restore();
      env.drawArrow(ctx, cx - w * 0.34, 236, cx - w * 0.315, 252, P.blue, 3.5, 10);
      env.drawBadge(ctx, cx - w * 0.35, 168, "↓ Elite Bulls / Semen", P.blue, P.textInvert, "center");

      if (isOpen) {
        // Upward glowing arrow (Top Base Females -> Nucleus!)
        ctx.save();
        ctx.strokeStyle = P.sage; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.32, 252);
        ctx.quadraticCurveTo(cx + w * 0.42, 175, cx + w * 0.18, 92);
        ctx.stroke();
        ctx.restore();
        env.drawArrow(ctx, cx + w * 0.21, 104, cx + w * 0.175, 90, P.sage, 4, 11);
        env.drawBadge(ctx, cx + w * 0.34, 168, "↑ Top Base Females!", P.sage, P.textInvert, "center");
      } else {
        env.drawBadge(ctx, cx + w * 0.33, 168, "✕ NO Upward Flow (Sealed)", P.danger, P.textInvert, "center");
      }

      return {
        readouts: [
          { label: "Nucleus Type", value: isOpen ? "Open (ONBS)" : "Closed Nucleus", tone: isOpen ? "ok" : "warn" },
          { label: "Genetic Gain (ΔG)", value: isOpen ? "+10–15% HIGHER" : "Baseline", tone: isOpen ? "ok" : "accent" },
          { label: "Inbreeding Rate (ΔF)", value: isOpen ? "−50% LOWER!" : "High (Small Nₑ)", tone: isOpen ? "ok" : "danger" },
          { label: "Ideal For", value: "Developing Countries (India)", tone: "purple" }
        ],
        insight: isOpen
          ? "<b>Why ONBS Wins in India (Barker & James):</b> Importing the top 5–10% elite village/base females UP into the Nucleus expands the gene pool, boosting genetic gain by <b>+10–15%</b> and cutting inbreeding rate <b>in half</b> — without needing expensive nationwide milk recording!"
          : "<b>Closed Nucleus Limitation:</b> Zero animals enter from outside. Because the Nucleus is small, inbreeding rises fast and exceptional village cows are wasted. Toggle to <b>Open (ONBS)</b> to see the upward arrow unlock!",
        formula: "ONBS Advantage: +10–15% ΔG  |  50% Lower ΔF  |  Nucleus size ≈ 5–10% of total population"
      };
    }

    if (mode === "poultry_4tier") {
      var selTier = Math.round(st.params.tier != null ? st.params.tier : 3);
      var pt = [
        { y: 42, w: w * 0.36, col: P.purple, bg: P.purpleLight, lbl: "1. PEDIGREE PURE LINES (A, B, C, D)", info: "Intense selection · Line A/B = Sire lines (Cornish growth); Line C/D = Dam lines (Plymouth Rock eggs)" },
        { y: 122, w: w * 0.54, col: P.blue, bg: P.blueLight, lbl: "2. GRANDPARENT STOCK (GP)", info: "2-Way Crosses: Male Line (A × B) & Female Line (C × D). 1 GP hen → ~50 Parent hens!" },
        { y: 202, w: w * 0.72, col: P.teal, bg: P.tealLight, lbl: "3. PARENT STOCK (PS Hatchery)", info: "Mates (AB)♂ × (CD)♀ to produce 100% uniform commercial chicks. 1 PS hen → ~130 broilers!" },
        { y: 282, w: w * 0.90, col: P.coral, bg: P.amberLight, lbl: "4. COMMERCIAL 4-WAY HYBRID (AB × CD)", info: "100% Individual + 100% Maternal Heterosis! Never breed from commercial birds (F2 breaks down!)" }
      ];
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("4-Tier Commercial Poultry Breeding Pyramid — Click Any Tier!", cx, 24);

      pt.forEach(function (t, i) {
        var active = i === selTier;
        env.drawCard(ctx, cx - t.w / 2, t.y, t.w, 64, 10, active ? P.surface : t.bg, t.col, active ? 3 : 1.5);
        ctx.fillStyle = t.col; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(t.lbl, cx, t.y + 24);
        ctx.fillStyle = P.text; ctx.font = "500 11px " + P.fontSans;
        env.wrapText(ctx, t.info, cx, t.y + 42, t.w - 24, 14, 2);
        if (i < 3) env.drawArrow(ctx, cx, t.y + 66, cx, t.y + 79, t.col, 3, 7);
        env.addHit({ x: cx - t.w / 2, y: t.y, w: t.w, h: 64, onClick: function (s) { s.params.tier = i; } });
      });

      return {
        readouts: [
          { label: "Active Tier", value: "Tier " + (selTier + 1) + " of 4", tone: "accent" },
          { label: "Hybrid Formula", value: "(A × B)♂ × (C × D)♀", tone: "purple" },
          { label: "Multiplication", value: "1 GP → ~6,500 Broilers!", tone: "ok" },
          { label: "Commercial F2 Rule", value: "Never Re-Breed (50% H loss)", tone: "danger" }
        ],
        insight: "<b>Why Commercial Broilers/Layers Use 4-Way Crosses:</b> Broilers pair <b>Cornish (sire line: breast meat)</b> with <b>White Plymouth Rock (dam line: egg number)</b>! The 4-tier pyramid protects company genetics AND multiplies 1 pedigree bird into millions of uniform hybrids!",
        formula: "Commercial Hybrid = (A×B) × (C×D)   |   Broiler FCR ≈ 1.65 (6 wks)   |   Layer WLH ≈ 300 eggs/yr"
      };
    }

    if (mode === "dairy_4path") {
      var strat = st.params.strategy || "4path";
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Rendel & Robertson (1950): The 4 Pathways of Dairy Genetic Gain", cx, 26);

      var paths = [
        { id: "SS", lbl: "Sire → Son (SS)", pct: 43, x: w * 0.22, y: 120, col: P.blue, note: "Top 1–2% AI Bulls breed future AI bulls! HUGE intensity!" },
        { id: "DS", lbl: "Dam → Son (DS)", pct: 26, x: w * 0.78, y: 120, col: P.purple, note: "Top 1–5% Elite Bull-Mothers (MOET)!" },
        { id: "SD", lbl: "Sire → Daughter (SD)", pct: 25, x: w * 0.22, y: 258, col: P.teal, note: "Progeny-tested AI bulls inseminating cows" },
        { id: "DD", lbl: "Dam → Daughter (DD)", pct: 6, x: w * 0.78, y: 258, col: P.textMuted, note: "Weakest! Must keep ~70% heifers just to replace herd" }
      ];
      paths.forEach(function (p) {
        var bw = w * 0.40, bh = 96;
        env.drawCard(ctx, p.x - bw / 2, p.y - bh / 2, bw, bh, 12, P.surface2, p.col, (st.params.focus === "sires") === (p.id[0] === "S") ? 5 : 1);
        env.drawBadge(ctx, p.x + bw / 2 - 12, p.y - 24, p.pct + "% of ΔG", p.col, P.textInvert, "right");
        ctx.fillStyle = p.col; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText(p.lbl, p.x - bw / 2 + 14, p.y - 20);
        ctx.fillStyle = P.text; ctx.font = "500 12px " + P.fontSans;
        env.wrapText(ctx, p.note, p.x - bw / 2 + 14, p.y + 4, bw - 28, 17, 2);
      });

      // Center takeaway badge
      env.drawCard(ctx, cx - 120, 326, 240, 46, 10, P.okSoft, P.sage, 2);
      ctx.fillStyle = P.sage; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("BULL PATHS (SS + SD) = 68% OF GAIN!", cx, 354);

      return {
        readouts: [
          { label: "Sire → Son (SS)", value: "~43% (Highest!)", tone: "accent" },
          { label: "Dam → Son (DS)", value: "~26%", tone: "purple" },
          { label: "Sire → Daughter", value: "~25%", tone: "teal" },
          { label: "Dam → Daughter", value: "~6% (Lowest)", tone: "warn" }
        ],
        insight: "<b>Why 'The Bull Is Half the Herd' (Actually ~70%!):</b> Because AI lets one elite bull sire 50,000 calves while a cow has only 4–5 calves, <b>Sire-to-Son (43%) + Sire-to-Daughter (25%)</b> drive ~68% of all dairy genetic progress!",
        formula: "ΔG/year = (I_SS + I_SD + I_DS + I_DD) / (L_SS + L_SD + L_DS + L_DD)"
      };
    }

    // mode === "swine_terminal" (u3-t15)
    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("3-Breed Terminal Cross in Swine (100% Maternal + 100% Individual Heterosis!)", cx, 26);

    var bL = { x: w * 0.22, y: 92 }, bLW = { x: w * 0.50, y: 92 }, bD = { x: w * 0.80, y: 186 };
    var f1 = { x: w * 0.36, y: 196 }, mkt = { x: w * 0.58, y: 312 };

    env.drawCard(ctx, bL.x - 75, bL.y - 28, 150, 56, 10, P.blueLight, P.blue, 2);
    ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Landrace (♀)", bL.x, bL.y - 4);
    ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("Long body · High milk", bL.x, bL.y + 14);

    env.drawCard(ctx, bLW.x - 85, bLW.y - 28, 170, 56, 10, P.tealLight, P.teal, 2);
    ctx.fillStyle = P.teal; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Large White Yorkshire", bLW.x, bLW.y - 4);
    ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("Large litter · Mothering", bLW.x, bLW.y + 14);

    env.drawArrow(ctx, bL.x + 20, bL.y + 30, f1.x - 30, f1.y - 32, P.blue, 3);
    env.drawArrow(ctx, bLW.x - 20, bLW.y + 30, f1.x + 30, f1.y - 32, P.teal, 3);

    env.drawCard(ctx, f1.x - 110, f1.y - 30, 220, 60, 10, P.purpleLight, P.purple, st.params.focus === "sow" ? 6 : 1);
    ctx.fillStyle = P.purple; ctx.font = "700 13px " + P.fontSans; ctx.fillText("F1 Maternal Sow (L × LW)", f1.x, f1.y - 4);
    ctx.fillStyle = P.text; ctx.font = "700 11px " + P.fontMono; ctx.fillText("100% MATERNAL HETEROSIS!", f1.x, f1.y + 15);

    env.drawCard(ctx, bD.x - 95, bD.y - 30, 190, 60, 10, P.amberLight, P.coral, 2.5);
    ctx.fillStyle = P.coral; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Duroc / Hampshire (♂)", bD.x, bD.y - 4);
    ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("Terminal Sire: Fast Lean Gain", bD.x, bD.y + 15);

    env.drawArrow(ctx, f1.x + 40, f1.y + 32, mkt.x - 40, mkt.y - 32, P.purple, 3.5);
    env.drawArrow(ctx, bD.x - 20, bD.y + 32, mkt.x + 40, mkt.y - 32, P.coral, 3.5);

    env.drawCard(ctx, mkt.x - 165, mkt.y - 30, 330, 60, 12, P.okSoft, P.sage, st.params.focus === "market" ? 6 : 1);
    ctx.fillStyle = P.sage; ctx.font = "700 14px " + P.fontSans; ctx.fillText("Commercial Market Pigs (All Slaughtered)", mkt.x, mkt.y - 4);
    ctx.fillStyle = P.text; ctx.font = "700 11px " + P.fontMono; ctx.fillText("100% Individual H + 100% Maternal H + Breed Complementarity!", mkt.x, mkt.y + 16);

    return {
      readouts: [
        { label: "Individual Heterosis", value: "100%", tone: "ok" },
        { label: "Maternal Heterosis", value: "100%", tone: "purple" },
        { label: "Generation Interval L", value: "Swine ~2 yr · Sheep ~3 yr", tone: "teal" },
        { label: "Sheep/Goat Strategy", value: "Fine Wool (Rambouillet) / Prolific (FecB)", tone: "accent" }
      ],
      insight: "<b>Why 3-Breed Terminal Cross Is King in Swine & Mutton Sheep:</b> You combine <b>Maternal breeds</b> (fertility, milk) to make an F1 mother with 100% Maternal Heterosis, then mate her to a fast-growing <b>Terminal Sire (Duroc/Suffolk)</b> so market offspring capture 100% Individual Heterosis too!",
      formula: "Terminal 3-Way = (Maternal A × Maternal B)♀ × Terminal Sire C♂  →  100% H_I + 100% H_M"
    };
  });

  /* ------------------------------------------------------------
     10. SYNTHETIC BREED MIXER & 50-62.5% NATIONAL POLICY (u3-t19, t20)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_synthetic_policy", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.defaultMode || "synth";

    if (mode === "synth") {
      var key = st.params.breed || "frieswal";
      var recipes = {
        frieswal:   { name: "Frieswal", inst: "ICAR-CIRC, Meerut & Military Farms", exotic: 62.5, exLbl: "Holstein Friesian (5/8)", inLbl: "Sahiwal (3/8)", yield: "~3,600–4,000 kg / 300d", fact: "India's flagship 5/8 HF + 3/8 Sahiwal synthetic stabilized by inter-se mating!" },
        karanswiss: { name: "Karan Swiss", inst: "ICAR-NDRI, Karnal", exotic: 50, exLbl: "Brown Swiss (1/2)", inLbl: "Sahiwal / Red Sindhi (1/2)", yield: "~3,300 kg · 4.2% fat", fact: "Developed by crossing Brown Swiss sires with Sahiwal & Red Sindhi cows." },
        karanfries: { name: "Karan Fries", inst: "ICAR-NDRI, Karnal", exotic: 50, exLbl: "Holstein Friesian (1/2)", inLbl: "Tharparkar (1/2)", yield: "~3,500+ kg", fact: "Combines Tharparkar desert heat resilience with Holstein high yield." },
        vrindavani: { name: "Vrindavani", inst: "ICAR-IVRI, Izatnagar (Bareilly!)", exotic: 62.5, exLbl: "HF + Brown Swiss + Jersey (50–75%)", inLbl: "Hariana (25–50%)", yield: "~3,200–3,500 kg", fact: "Developed right at IVRI, Bareilly! Multi-breed synthetic cattle strain." },
        avikalin:   { name: "Avikalin (Sheep)", inst: "ICAR-CSWRI, Avikanagar", exotic: 50, exLbl: "Rambouillet (1/2)", inLbl: "Malpura (1/2)", yield: "Superior Carpet Wool + Mutton", fact: "Dual-purpose carpet wool + mutton sheep synthetic (Avivastra = Rambouillet × Chokla for apparel wool)." },
        sunandini:  { name: "Sunandini", inst: "KLDB, Kerala", exotic: 50, exLbl: "Brown Swiss / Jersey (50%)", inLbl: "Local Nondescript Cattle", yield: "~2,800–3,200 kg", fact: "India's most successful field-level smallholder dairy synthetic breed!" }
      };
      var r = recipes[key] || recipes.frieswal;

      // Left: Blood Percentage Donut / Pie Chart
      var pcx = w * 0.25, pcy = h * 0.52, rad = Math.min(96, h * 0.30);
      var exAng = (r.exotic / 100) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(pcx, pcy); ctx.arc(pcx, pcy, rad, -Math.PI / 2, -Math.PI / 2 + exAng); ctx.closePath();
      ctx.fillStyle = P.blue; ctx.fill();
      ctx.beginPath(); ctx.moveTo(pcx, pcy); ctx.arc(pcx, pcy, rad, -Math.PI / 2 + exAng, Math.PI * 1.5); ctx.closePath();
      ctx.fillStyle = P.coral; ctx.fill();
      ctx.beginPath(); ctx.arc(pcx, pcy, rad * 0.54, 0, Math.PI * 2); ctx.fillStyle = P.surface; ctx.fill();

      ctx.fillStyle = P.blue; ctx.font = "700 20px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText(r.exotic + "%", pcx, pcy - 2);
      ctx.fillStyle = P.textMuted; ctx.font = "700 10px " + P.fontSans;
      ctx.fillText("EXOTIC BLOOD", pcx, pcy + 16);

      // Right: Recipe Card
      var rx = w * 0.46, rw = w - rx - 20;
      env.drawCard(ctx, rx, 24, rw, h - 48, 12, P.surface2, P.blue, 2);
      env.drawBadge(ctx, rx + 16, 48, "SYNTHETIC BREED RECIPE", P.blue, P.textInvert, "left");
      ctx.fillStyle = P.text; ctx.font = "700 20px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(r.name, rx + 16, 86);
      ctx.fillStyle = P.teal; ctx.font = "700 12px " + P.fontMono;
      ctx.fillText("Institute: " + r.inst, rx + 16, 108);

      // Component pills
      env.drawCard(ctx, rx + 16, 126, rw - 32, 42, 8, P.blueLight, P.blue, 1.5);
      ctx.fillStyle = P.blue; ctx.font = "700 12px " + P.fontSans;
      ctx.fillText("Exotic (" + r.exotic + "%): " + r.exLbl, rx + 28, 152);

      env.drawCard(ctx, rx + 16, 178, rw - 32, 42, 8, P.amberLight, P.coral, 1.5);
      ctx.fillStyle = P.coral; ctx.font = "700 12px " + P.fontSans;
      ctx.fillText("Indigenous (" + (100 - r.exotic) + "%): " + r.inLbl, rx + 28, 204);

      ctx.fillStyle = P.sage; ctx.font = "700 12px " + P.fontMono;
      ctx.fillText("Performance: " + r.yield, rx + 16, 244);
      ctx.fillStyle = P.text; ctx.font = "500 12px " + P.fontSans;
      env.wrapText(ctx, r.fact + " Stabilized via Inter-Se Mating + Selection.", rx + 16, 268, rw - 32, 18, 3);

      return {
        readouts: [
          { label: "Synthetic Strain", value: r.name, tone: "accent" },
          { label: "Exotic Inheritance", value: r.exotic + "%", tone: "teal" },
          { label: "Developed At", value: r.inst.split(",")[0], tone: "purple" },
          { label: "Stabilization", value: "Inter-se Mating + Selection", tone: "ok" }
        ],
        insight: "<b>Board Favourite Table:</b> Remember the exact recipes! <b>Frieswal</b> = 5/8 HF + 3/8 Sahiwal (CIRC) · <b>Karan Swiss</b> = BS × Sahiwal (NDRI) · <b>Karan Fries</b> = HF × Tharparkar (NDRI) · <b>Vrindavani</b> = IVRI Bareilly · <b>Avikalin</b> = Rambouillet × Malpura (CSWRI)!",
        formula: "n-Breed Synthetic Retained Heterosis = (n − 1) / n   (e.g., 2-breed = 50%, 4-breed = 75%)"
      };
    }

    // mode === "policy" (u3-t20): 50-62.5% Exotic Ceiling Curve
    var exPct = st.params.exoticPct != null ? st.params.exoticPct : 50;
    var pad = { l: 62, r: 28, t: 46, b: 54 };
    env.drawAxes(ctx, pad, w, h, P, "Exotic Inheritance Level in Indian Tropical Field (%)", "Net Dairy Yield & Survival Score");

    // Green optimal sweet-spot band (50% - 62.5%)
    function sx(p) { return pad.l + (p / 100) * (w - pad.l - pad.r); }
    function sy(v) { return h - pad.b - (v / 100) * (h - pad.t - pad.b); }

    ctx.fillStyle = P.okSoft;
    ctx.fillRect(sx(50), pad.t, sx(62.5) - sx(50), h - pad.b - pad.t);
    env.drawBadge(ctx, sx(56.25), pad.t + 16, "INDIA SWEET SPOT: 50–62.5%", P.sage, P.textInvert, "center");

    function netScore(p) {
      // Rises sharply to 50-62.5%, drops past 75% due to tropical heat/ticks/mastitis
      if (p <= 56) return 28 + (p / 56) * 60;
      return 88 - Math.pow((p - 56) / 44, 1.8) * 56;
    }
    function heatTol(p) { return 95 - p * 0.72; }

    // Plot Heat Tolerance dashed
    ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = P.coral; ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (var p = 0; p <= 100; p += 2) {
      if (p === 0) ctx.moveTo(sx(p), sy(heatTol(p))); else ctx.lineTo(sx(p), sy(heatTol(p)));
    }
    ctx.stroke(); ctx.restore();

    // Plot Net Performance solid
    ctx.strokeStyle = P.blue; ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (var p2 = 0; p2 <= 100; p2 += 2) {
      if (p2 === 0) ctx.moveTo(sx(p2), sy(netScore(p2))); else ctx.lineTo(sx(p2), sy(netScore(p2)));
    }
    ctx.stroke();

    // Current marker
    var curNet = netScore(exPct), curHeat = heatTol(exPct);
    ctx.strokeStyle = P.purple; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx(exPct), pad.t); ctx.lineTo(sx(exPct), h - pad.b); ctx.stroke();
    ctx.beginPath(); ctx.arc(sx(exPct), sy(curNet), 8, 0, Math.PI * 2); ctx.fillStyle = P.blue; ctx.fill();
    ctx.beginPath(); ctx.arc(sx(exPct), sy(curHeat), 6, 0, Math.PI * 2); ctx.fillStyle = P.coral; ctx.fill();

    ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono; ctx.textAlign = "center";
    [0, 25, 50, 62.5, 75, 100].forEach(function (tk) { ctx.fillText(tk + "%", sx(tk), h - pad.b + 18); });

    var verdict = exPct < 45 ? "Under-utilized (Use Purebred Grading-Up for Nondescript)"
      : (exPct <= 65 ? "OPTIMAL! National Policy Target (50–62.5%)"
      : "DANGER ZONE! Severe Heat Stress, Mastitis & Repeat Breeding!");

    return {
      readouts: [
        { label: "Exotic Blood Level", value: exPct + "%", tone: exPct >= 50 && exPct <= 65 ? "ok" : (exPct > 65 ? "danger" : "warn") },
        { label: "Net Field Merit", value: Math.round(curNet) + " / 100", tone: "accent" },
        { label: "Tropical Heat/Tick Tol.", value: Math.round(curHeat) + "%", tone: curHeat < 45 ? "danger" : "teal" },
        { label: "Flagship Scheme", value: "Rashtriya Gokul Mission", tone: "purple" }
      ],
      insight: "<b>" + verdict + "</b> India's National Breeding Policy has 3 pillars: (1) <b>Selective breeding</b> of recognized indigenous breeds (Sahiwal, Gir, Murrah), (2) <b>Grading-up</b> nondescript stock, and (3) <b>Capping exotic crossbreeding at 50–62.5%</b> (backed by RGM, INAPH & Sexed Semen)!",
      formula: "Optimal Tropical Crossbred = 50%–62.5% Exotic   |   Past 75% → Thermotolerance & Fertility Crash!"
    };
  });

  /* ------------------------------------------------------------
     11. AnGR CONSERVATION, BIOTECH MULTIPLIER & DISEASE SHIELD (u3-t21, t22, t23)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_biotech_conservation", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.defaultMode || "biotech";

    if (mode === "biotech") {
      var tool = st.params.tool || "genomic";
      var tools = {
        natural: { name: "Natural Service", iM: 1.0, iF: 0.4, r: 0.50, L: 6.0, col: P.textMuted, note: "Baseline: 1 bull serves ~30 cows/yr; slow progeny proof." },
        ai:      { name: "Artificial Insemination (AI)", iM: 2.4, iF: 0.4, r: 0.85, L: 5.8, col: P.blue, note: "1 elite bull sires 50,000+ calves → MASSIVE Male Selection Intensity (i_M)!" },
        moet:    { name: "MOET (Embryo Transfer)", iM: 2.4, iF: 1.8, r: 0.72, L: 3.5, col: P.teal, note: "Superovulation boosts FEMALE intensity (i_F) & cuts L from 6 → 3.5 yrs!" },
        sexed:   { name: "Sexed Semen (90% Heifers)", iM: 2.4, iF: 1.1, r: 0.85, L: 5.0, col: P.amberFill, note: "90% female calves → fewer cows needed for replacements → higher Dam intensity!" },
        genomic: { name: "Genomic Selection (SNP Chip)", iM: 2.6, iF: 1.4, r: 0.78, L: 2.0, col: P.purple, note: "GEBV predicted AT BIRTH! Slashes Generation Interval (L) from 6 → 2 yrs → 2× annual ΔG!" }
      };
      var cur = tools[tool] || tools.genomic;
      var dgYr = ((cur.iM + cur.iF) * 0.5 * cur.r * 350) / cur.L;
      var baseDg = ((1.0 + 0.4) * 0.5 * 0.50 * 350) / 6.0;
      var mult = dgYr / baseDg;

      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("How Biotech Hacks the Genetic Gain Equation: ΔG/yr = (i · r · σ_A) / L", w / 2, 26);

      var levers = [
        { lbl: "Male Intensity (i_M)", val: cur.iM / 2.8, txt: cur.iM.toFixed(1), col: P.blue },
        { lbl: "Female Intensity (i_F)", val: cur.iF / 2.2, txt: cur.iF.toFixed(1), col: P.teal },
        { lbl: "Accuracy (r_TI)", val: cur.r, txt: (cur.r * 100).toFixed(0) + "%", col: P.purple },
        { lbl: "Speed (1 / L yrs)", val: Math.min(1, 2.0 / cur.L), txt: "L = " + cur.L.toFixed(1) + " yr", col: cur.L <= 2.5 ? P.ok : P.amberFill }
      ];
      var padX = 24, gap = 14, bw = (w - padX * 2 - gap * 3) / 4;
      levers.forEach(function (lv, idx) {
        var bx = padX + idx * (bw + gap);
        env.drawCard(ctx, bx, 46, bw, 196, 10, P.surface2, lv.col, 2);
        ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(lv.lbl, bx + bw / 2, 68);
        var trackH = 112, ty = 84;
        ctx.fillStyle = P.bgAlt; env.roundRect(ctx, bx + bw / 2 - 18, ty, 36, trackH, 8); ctx.fill();
        var fh = Math.max(10, lv.val * trackH);
        ctx.fillStyle = lv.col; env.roundRect(ctx, bx + bw / 2 - 18, ty + trackH - fh, 36, fh, 8); ctx.fill();
        ctx.fillStyle = lv.col; ctx.font = "700 13px " + P.fontMono;
        ctx.fillText(lv.txt, bx + bw / 2, ty + trackH + 26);
      });

      env.drawCard(ctx, padX, 260, w - padX * 2, h - 276, 12, P.surface, cur.col, 2.5);
      ctx.fillStyle = cur.col; ctx.font = "700 15px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(cur.name + "  →  " + mult.toFixed(1) + "× Faster Than Natural Service!", padX + 16, 290);
      ctx.fillStyle = P.text; ctx.font = "600 13px " + P.fontSans;
      env.wrapText(ctx, cur.note, padX + 16, 316, w - padX * 2 - 32, 19, 2);

      return {
        readouts: [
          { label: "Active Biotech", value: cur.name.split("(")[0].trim(), tone: "accent" },
          { label: "Annual Gain (ΔG/yr)", value: "+" + dgYr.toFixed(1) + " kg/yr", tone: "ok" },
          { label: "Gain Multiplier", value: mult.toFixed(1) + "×", tone: "purple" },
          { label: "Gen. Interval (L)", value: cur.L.toFixed(1) + " yrs", tone: cur.L <= 2.5 ? "ok" : "warn" }
        ],
        insight: "<b>Instant Exam Map:</b> <b>AI</b> hacks Male Intensity (i_M) · <b>MOET</b> hacks Female Intensity (i_F) & L · <b>Genomic Selection</b> hacks Generation Interval (L: 6 yrs → 2 yrs at birth)!",
        formula: "ΔG / year = (i · r_TI · σ_A) / L   |   Genomic Selection replaces Pedigree Matrix A with SNP Matrix G"
      };
    }

    if (mode === "angr") {
      var nf = st.params.females != null ? Math.round(st.params.females) : 450;
      var status = nf <= 100 ? { lbl: "CRITICAL!", col: P.danger, act: "Emergency Ex-Situ Cryo (LN₂ −196°C) + Live Nucleus Rescue!" }
        : (nf <= 1000 ? { lbl: "ENDANGERED", col: P.coral, act: "Active In-Situ Conservation + Semen/Embryo Cryobanking!" }
        : (nf <= 2000 ? { lbl: "VULNERABLE", col: P.amberFill, act: "Monitor census · Open Nucleus + Purebred Incentive!" }
        : { lbl: "NOT AT RISK", col: P.sage, act: "Sustainable purebred utilization & periodic monitoring." }));

      var padX = 24;
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("FAO Risk Meter (Breeding Females = " + nf + ") & Conservation Pillars", padX, 26);

      // Risk Gauge Bar
      var gx = padX, gw = w - padX * 2, gy = 42, gh = 34;
      var segs = [
        { f: 0.15, col: P.danger, lbl: "CRITICAL (<100)" },
        { f: 0.30, col: P.coral, lbl: "ENDANGERED (<1000)" },
        { f: 0.25, col: P.amberFill, lbl: "VULNERABLE (<2000)" },
        { f: 0.30, col: P.sage, lbl: "SAFE (>2000)" }
      ];
      var cx0 = gx;
      segs.forEach(function (sg) {
        var sw = sg.f * gw;
        ctx.fillStyle = sg.col; ctx.fillRect(cx0, gy, sw, gh);
        ctx.fillStyle = P.textInvert; ctx.font = "700 10px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(sg.lbl, cx0 + sw / 2, gy + 21);
        cx0 += sw;
      });
      var posFrac = nf <= 100 ? (nf / 100) * 0.15 : (nf <= 1000 ? 0.15 + ((nf - 100) / 900) * 0.30 : (nf <= 2000 ? 0.45 + ((nf - 1000) / 1000) * 0.25 : 0.70 + Math.min(1, (nf - 2000) / 3000) * 0.30));
      var mx = gx + posFrac * gw;
      env.drawArrow(ctx, mx, gy + gh + 22, mx, gy + gh + 2, status.col, 3.5);
      env.drawBadge(ctx, Math.min(w - 90, Math.max(90, mx)), gy + gh + 32, status.lbl + " (" + nf + " ♀)", status.col, P.textInvert, "center");

      // 3 Conservation Pillar Cards
      var pillars = [
        { title: "IN-SITU (Native Tract)", col: P.sage, pts: ["Live herds in home environment", "Allows continued natural evolution", "Best when farmers get economic value"] },
        { title: "EX-SITU IN-VIVO", col: P.blue, pts: ["Live animals outside native tract", "Institutional farms, zoos, breed parks", "Protects against local epidemic"] },
        { title: "EX-SITU IN-VITRO (CRYO)", col: P.purple, pts: ["Liquid N₂ at −196°C (NBAGR Bank)", "Frozen semen, embryos, oocytes, DNA", "Zero disease/feed cost; indefinite life!"] }
      ];
      var pw = (gw - 24) / 3, py = 136, ph = 156;
      pillars.forEach(function (pl, i) {
        var px = gx + i * (pw + 12);
        env.drawCard(ctx, px, py, pw, ph, 10, P.surface2, pl.col, 2);
        ctx.fillStyle = pl.col; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText(pl.title, px + 12, py + 24);
        ctx.fillStyle = P.text; ctx.font = "500 11px " + P.fontSans;
        pl.pts.forEach(function (pt, pi) {
          env.wrapText(ctx, "• " + pt, px + 12, py + 48 + pi * 34, pw - 22, 15, 2);
        });
      });

      env.drawCard(ctx, gx, 308, gw, h - 322, 10, P.surface, status.col, 2);
      ctx.fillStyle = status.col; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Action Plan: " + status.act, gx + 14, 336);

      return {
        readouts: [
          { label: "FAO Risk Status", value: status.lbl, tone: nf <= 1000 ? "danger" : "ok" },
          { label: "Breeding Females", value: String(nf), tone: "accent" },
          { label: "Cryobank Temp", value: "−196°C (Liquid N₂)", tone: "purple" },
          { label: "National Nodal Agency", value: "ICAR-NBAGR, Karnal", tone: "teal" }
        ],
        insight: "<b>In-Situ vs Ex-Situ Exam Key:</b> <b>In-situ</b> keeps breeds evolving inside their native village tract (e.g., Vechur, Punganur, Toda), while <b>Ex-situ In-vitro</b> freezes semen/embryos at <b>−196°C in Liquid N₂</b> as an eternal backup!",
        formula: "FAO Thresholds: Critical ≤ 100 ♀ (or ≤ 5 ♂)   |   Endangered ≤ 1,000 ♀ (or ≤ 20 ♂)"
      };
    }

    // mode === "disease" (u3-t23)
    var diseaseView = st.params.view || "shield";
    var padX2 = 22;
    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText(diseaseView === "shield" ? "Genetic Disease Defense: Resistance vs Resilience/Tolerance" : "DNA Marker Screening Eliminates Carriers (BLAD · CVM · Scrapie)", padX2, 26);

    if (diseaseView === "shield") {
      var cards = [
        { title: "RESISTANT HOST (Blocks Pathogen)", col: P.sage, bg: P.okSoft, load: 12, prod: 96,
          ex: "Zebu ticks (Boophilus) · Marek's MHC B²¹ · Scrapie PrP ARR/ARR",
          desc: "Immune/MHC genes prevent pathogen entry or replication → LOW pathogen load + HIGH yield!" },
        { title: "TOLERANT / RESILIENT HOST", col: P.blue, bg: P.blueLight, load: 78, prod: 88,
          ex: "N'Dama cattle (Trypanotolerance) · Native sheep GI nematodes",
          desc: "Carries pathogen without collapsing → HIGH pathogen load, yet maintains productivity!" },
        { title: "SUSCEPTIBLE HOST", col: P.danger, bg: P.dangerSoft, load: 90, prod: 24,
          ex: "Pure HF in tropical Theileriosis · Scrapie PrP VRQ/VRQ",
          desc: "Pathogen multiplies unchecked → severe fever, production crash, or mortality!" }
      ];
      var cw = (w - padX2 * 2 - 24) / 3;
      cards.forEach(function (c, i) {
        var x = padX2 + i * (cw + 12), y = 44, ch = h - 62;
        env.drawCard(ctx, x, y, cw, ch, 12, c.bg, c.col, 2.2);
        ctx.fillStyle = c.col; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
        env.wrapText(ctx, c.title, x + 12, y + 24, cw - 24, 16, 2);

        // Pathogen load bar
        ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono;
        ctx.fillText("Pathogen Load: " + c.load + "%", x + 12, y + 72);
        ctx.fillStyle = P.surface; env.roundRect(ctx, x + 12, y + 78, cw - 24, 14, 6); ctx.fill();
        ctx.fillStyle = P.danger; env.roundRect(ctx, x + 12, y + 78, (cw - 24) * (c.load / 100), 14, 6); ctx.fill();

        // Productivity bar
        ctx.fillStyle = P.textMuted; ctx.fillText("Productivity: " + c.prod + "%", x + 12, y + 114);
        ctx.fillStyle = P.surface; env.roundRect(ctx, x + 12, y + 120, cw - 24, 14, 6); ctx.fill();
        ctx.fillStyle = P.sage; env.roundRect(ctx, x + 12, y + 120, (cw - 24) * (c.prod / 100), 14, 6); ctx.fill();

        ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
        env.wrapText(ctx, c.desc, x + 12, y + 156, cw - 24, 16, 4);
        ctx.fillStyle = c.col; ctx.font = "700 11px " + P.fontMono;
        env.wrapText(ctx, "e.g. " + c.ex, x + 12, y + 234, cw - 24, 15, 3);
      });
    } else {
      var defects = [
        { name: "BLAD (Bovine Leukocyte Adhesion Deficiency)", gene: "CD18 (Asp128Gly) · Autosomal Recessive", sp: "Holstein Cattle", fix: "PCR-RFLP screens AI bull calves → cull heterozygote carriers (TL)!" },
        { name: "CVM (Complex Vertebral Malformation)", gene: "SLC35A3 · Autosomal Recessive Lethal", sp: "Holstein Cattle", fix: "Causes early embryonic death & fused vertebrae; eliminated via DNA test." },
        { name: "Scrapie Resistance (Prion Gene)", gene: "PrP Codons 136/154/171 (ARR vs VRQ)", sp: "Sheep", fix: "Select ARR/ARR rams (Resistant); cull VRQ carriers (Highly Susceptible)!" },
        { name: "Marek's Disease & Mastitis (MHC)", gene: "Chicken B²¹ Haplotype / Bovine BoLA-DRB3", sp: "Poultry & Dairy", fix: "High MHC heterozygosity broadens antigen recognition against diverse pathogens!" }
      ];
      defects.forEach(function (df, idx) {
        var dy = 44 + idx * 80;
        env.drawCard(ctx, padX2, dy, w - padX2 * 2, 70, 10, P.surface2, idx % 2 === 0 ? P.blue : P.teal, 1.8);
        env.drawBadge(ctx, w - padX2 - 12, dy + 22, df.sp, idx % 2 === 0 ? P.blue : P.teal, P.textInvert, "right");
        ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText(df.name, padX2 + 14, dy + 24);
        ctx.fillStyle = P.purple; ctx.font = "700 11px " + P.fontMono;
        ctx.fillText(df.gene, padX2 + 14, dy + 42);
        ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans;
        ctx.fillText("Action: " + df.fix, padX2 + 14, dy + 60);
      });
    }

    return {
      readouts: [
        { label: "Key Immune Complex", value: "MHC (BoLA / B-complex)", tone: "accent" },
        { label: "Marek's Resistant", value: "B²¹ Haplotype", tone: "ok" },
        { label: "Scrapie Resistant", value: "PrP ARR / ARR", tone: "purple" },
        { label: "Cattle DNA Tests", value: "BLAD, CVM, DUMPS", tone: "teal" }
      ],
      insight: "<b>Why DNA Testing Beats Traditional Selection for Lethal Recessives:</b> Phenotypic selection cannot see healthy <b>Aa carriers</b> — one popular AI bull carrying BLAD or CVM can spread the lethal allele to 100,000 calves! PCR-RFLP screening identifies and removes carriers before semen collection.",
      formula: "MHC (BoLA in Cattle, B-complex in Poultry)   |   Resistance (↓Pathogen) ≠ Tolerance (Maintains Yield)"
    };
  });

  /* ------------------------------------------------------------
     12. COMPANION ANIMALS: CANINE ESTROUS, DOG/CAT PEDIGREE & PET BIRDS (u3-t24, t25, t26)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_companion_pets", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.defaultMode || "estrous";

    if (mode === "estrous") {
      var sp = st.params.species || "dog";
      if (sp === "cat") {
        ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText("Feline Queen: Seasonally Polyestrous & INDUCED OVULATOR!", 22, 26);

        var stages = [
          { x: 0.14, lbl: "Proestrus (1–2d)", sub: "Calling · Rolling", col: P.amberFill },
          { x: 0.40, lbl: "Estrus (5–7d)", sub: "Lordosis · Receptive", col: P.coral },
          { x: 0.66, lbl: "COITUS → LH SURGE!", sub: "Vaginal barbs trigger LH", col: P.purple },
          { x: 0.89, lbl: "Ovulation (24–36h)", sub: "Gestation = 63–65d", col: P.sage }
        ];
        stages.forEach(function (sg, idx) {
          var cx = sg.x * w, cy = 118, bw = w * 0.21;
          env.drawCard(ctx, cx - bw / 2, cy - 42, bw, 84, 12, P.surface2, sg.col, 2.2);
          ctx.fillStyle = sg.col; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
          ctx.fillText(sg.lbl, cx, cy - 8);
          ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
          ctx.fillText(sg.sub, cx, cy + 16);
          if (idx < 3) env.drawArrow(ctx, cx + bw / 2 + 2, cy, stages[idx + 1].x * w - bw / 2 - 4, cy, sg.col, 3);
        });

        env.drawCard(ctx, 22, 194, w - 44, h - 212, 12, P.surface, P.purple, 2);
        ctx.fillStyle = P.purple; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText("Dog vs Cat Breeding — 3 Unforgettable Board Contrasts", 38, 222);
        var rows = [
          "1. Cycle Type: Dog = Monoestrous (1–2 cycles/yr, 6–7 mo apart)  |  Cat = Seasonally Polyestrous (Long-day breeder!)",
          "2. Ovulation: Dog = Spontaneous (LH surge → ovulates primary oocyte!)  |  Cat = INDUCED by coitus (3–4 matings needed)",
          "3. Gestation: Both Dog & Cat ≈ 63 days (±2 days from ovulation)  |  Cat superfecundation: 1 litter can have multiple fathers!"
        ];
        ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
        rows.forEach(function (r, i) { env.wrapText(ctx, r, 38, 250 + i * 40, w - 76, 17, 2); });

        return {
          readouts: [
            { label: "Cycle Type", value: "Seasonally Polyestrous", tone: "accent" },
            { label: "Ovulation", value: "INDUCED (Coitus → LH)", tone: "purple" },
            { label: "Ovulation Timing", value: "24–36 hrs post-mating", tone: "teal" },
            { label: "Gestation Length", value: "63–65 days", tone: "ok" }
          ],
          insight: "<b>Induced Ovulation in Queens:</b> Unlike the bitch, a cat does NOT ovulate unless cervical stimulation triggers a hypothalamic GnRH → pituitary LH surge! Without mating, she enters a 7–14 day interestrus and cycles again.",
          formula: "Dog: Monoestrous, Spontaneous (Primary Oocyte)   |   Cat: Seasonally Polyestrous, Induced Ovulator"
        };
      }

      // Dog Estrous Hormone Curve & Fertile Window
      var day = Math.round(st.params.day != null ? st.params.day : 12); // Day 1..25
      var pad = { l: 54, r: 24, t: 48, b: 56 };
      env.drawAxes(ctx, pad, w, h, P, "Day of Canine Estrous Cycle (Day " + day + ")", "Hormone Level");
      function sx(d) { return pad.l + ((d - 1) / 24) * (w - pad.l - pad.r); }
      function sy(v) { return h - pad.b - (v / 100) * (h - pad.t - pad.b); }

      // Phase background bands: Proestrus (1-9), Estrus (9-18), Diestrus (18-25)
      ctx.fillStyle = P.amberLight; ctx.fillRect(sx(1), pad.t, sx(9) - sx(1), h - pad.b - pad.t);
      ctx.fillStyle = P.dangerSoft; ctx.fillRect(sx(9), pad.t, sx(18) - sx(9), h - pad.b - pad.t);
      ctx.fillStyle = P.blueLight; ctx.fillRect(sx(18), pad.t, sx(25) - sx(18), h - pad.b - pad.t);
      // Green Fertile Window (Day 11-15: LH+2 to LH+5)
      ctx.fillStyle = P.okSoft; ctx.fillRect(sx(11), pad.t, sx(15) - sx(11), h - pad.b - pad.t);
      env.drawBadge(ctx, sx(13), pad.t + 14, "FERTILE WINDOW (Days 11–15)", P.sage, P.textInvert, "center");

      ctx.fillStyle = P.textMuted; ctx.font = "700 11px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("PROESTRUS (9d)", sx(5), pad.t - 8);
      ctx.fillText("ESTRUS (9d)", sx(13.5), pad.t - 8);
      ctx.fillText("DIESTRUS (60d)", sx(21.5), pad.t - 8);

      function estro(d) { return 15 + 72 * Math.exp(-Math.pow((d - 8) / 3.5, 2)); }
      function lh(d) { return 8 + 88 * Math.exp(-Math.pow((d - 9.5) / 0.9, 2)); }
      function prog(d) { return d < 8 ? 5 : Math.min(92, 5 + (d - 8) * 7.5); }

      function plotH(fn, col, lw) {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
        for (var dd = 1; dd <= 25; dd += 0.25) {
          if (dd === 1) ctx.moveTo(sx(dd), sy(fn(dd))); else ctx.lineTo(sx(dd), sy(fn(dd)));
        }
        ctx.stroke();
      }
      plotH(estro, P.coral, 2.5);
      plotH(lh, P.purple, 3);
      plotH(prog, P.blue, 3);

      // Day scrubber line
      ctx.strokeStyle = P.text; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(sx(day), pad.t); ctx.lineTo(sx(day), h - pad.b); ctx.stroke();
      ctx.setLineDash([]);

      // Legend
      [["Estrogen", P.coral], ["LH Surge (Day 9–10)", P.purple], ["Progesterone (P4)", P.blue]].forEach(function (lg, i) {
        ctx.fillStyle = lg[1]; ctx.fillRect(pad.l + i * 160, h - 18, 12, 10);
        ctx.fillStyle = P.text; ctx.font = "700 11px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText(lg[0], pad.l + 16 + i * 160, h - 9);
      });

      var phase = day < 9 ? "Proestrus (Bloody discharge, rejects ♂)" : (day <= 18 ? "Estrus (Straw discharge, flags tail, accepts ♂)" : "Diestrus (High P4, 60d whether pregnant or not!)");
      var cyto = day < 9 ? "Parabasal → Intermediate + RBCs" : (day <= 18 ? ">90% Anuclear Cornified Superficial Cells!" : "Sudden Neutrophils + Parabasal Cells");
      var p4Val = day < 9 ? "< 1 ng/mL" : (day === 9 || day === 10 ? "2–3 ng/mL (LH Surge!)" : (day <= 12 ? "4–8 ng/mL (Ovulation!)" : "> 10 ng/mL (Mate Now / Post-Ovul)"));

      return {
        readouts: [
          { label: "Cycle Day & Phase", value: "Day " + day + " · " + phase.split(" ")[0], tone: day >= 11 && day <= 15 ? "ok" : "accent" },
          { label: "Progesterone (P4)", value: p4Val, tone: "purple" },
          { label: "Vaginal Cytology", value: day >= 9 && day <= 18 ? ">90% Cornified" : (day < 9 ? "RBCs + Interm." : "Neutrophils"), tone: "teal" },
          { label: "Gestation", value: "63 ± 2d from Ovulation", tone: "ok" }
        ],
        insight: "<b>Day " + day + " (" + phase + "):</b> Cytology: <b>" + cyto + "</b>. Unique canine fact: bitches ovulate an <b>immature Primary Oocyte</b> at LH+2 (P4 ≈ 5 ng/mL) that takes <b>48 hours to mature</b> — so peak fertility is <b>LH+4 to LH+5 (Days 12–14)</b>!",
        formula: "Pre-ovulatory P4 Rise = LH Surge (2–3 ng/mL) → Ovulation (+2d, 5 ng/mL) → Peak Mating (+4–5d) → Whelping (+63d)"
      };
    }

    if (mode === "dog_pedigree") {
      var grp = st.params.group || "pedigree";
      if (grp === "pedigree") {
        ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText("Official 3-Generation Canine Pedigree Sheet (SIRE Always Top · DAM Always Bottom!)", 20, 26);

        var cols = [
          { x: 18, w: w * 0.25, items: [{ lbl: "PUPPY / PROBAND", sub: "KCI Reg #44821 · Hip: OFA Good", col: P.coral, y: 0.50 }] },
          { x: 18 + w * 0.28, w: w * 0.30, items: [
            { lbl: "SIRE (Father — TOP)", sub: "Ch. Rajapalayam Rex · Blue", col: P.blue, y: 0.28 },
            { lbl: "DAM (Mother — BOTTOM)", sub: "Ch. Rani of Madurai · Teal", col: P.teal, y: 0.72 }
          ]},
          { x: 18 + w * 0.62, w: w * 0.33, items: [
            { lbl: "Paternal Grandsire (SS)", sub: "25% genes", col: P.blue, y: 0.16 },
            { lbl: "Paternal Granddam (SD)", sub: "25% genes", col: P.teal, y: 0.39 },
            { lbl: "Maternal Grandsire (DS)", sub: "25% genes", col: P.blue, y: 0.61 },
            { lbl: "Maternal Granddam (DD)", sub: "25% genes", col: P.teal, y: 0.84 }
          ]}
        ];
        // Connector lines
        var stageTop = 44, stageH = h - 56;
        ctx.strokeStyle = P.borderStrong; ctx.lineWidth = 2;
        var p0x = cols[0].x + cols[0].w, p0y = stageTop + 0.5 * stageH;
        var p1x = cols[1].x, p1yA = stageTop + 0.28 * stageH, p1yB = stageTop + 0.72 * stageH;
        ctx.beginPath(); ctx.moveTo(p0x, p0y); ctx.lineTo(p1x, p1yA); ctx.moveTo(p0x, p0y); ctx.lineTo(p1x, p1yB); ctx.stroke();

        var p1r = cols[1].x + cols[1].w, p2x = cols[2].x;
        [[p1yA, 0.16], [p1yA, 0.39], [p1yB, 0.61], [p1yB, 0.84]].forEach(function (pr) {
          ctx.beginPath(); ctx.moveTo(p1r, pr[0]); ctx.lineTo(p2x, stageTop + pr[1] * stageH); ctx.stroke();
        });

        cols.forEach(function (col) {
          col.items.forEach(function (it) {
            var cy = stageTop + it.y * stageH, bh = 56;
            env.drawCard(ctx, col.x, cy - bh / 2, col.w, bh, 10, P.surface2, it.col, 2);
            ctx.fillStyle = it.col; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
            ctx.fillText(it.lbl, col.x + 10, cy - 4);
            ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono;
            ctx.fillText(it.sub, col.x + 10, cy + 15);
          });
        });
      } else {
        ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText("AKC 7 Dog Groups + Celebrated Indian Native Dog & Cat Breeds", 20, 26);
        var grps = [
          { t: "1. Sporting", e: "Labrador, Golden Retriever, Cocker Spaniel", c: P.blue },
          { t: "2. Hound (Sight/Scent)", e: "Beagle, Dachshund · Indian: Rajapalayam, Mudhol, Rampur!", c: P.coral },
          { t: "3. Working", e: "Rottweiler, Doberman, Siberian Husky, Gaddi Kutta", c: P.purple },
          { t: "4. Herding", e: "German Shepherd, Border Collie, Belgian Malinois", c: P.teal },
          { t: "5. Terrier & 6. Toy", e: "Bull Terrier, Airedale · Pug, Pomeranian, Chihuahua", c: P.amberFill },
          { t: "7. Non-Sporting & Cats", e: "Dalmatian, Bulldog, Poodle · Cats: Persian, Siamese, Maine Coon", c: P.sage }
        ];
        var cw = (w - 52) / 2, ch = 96;
        grps.forEach(function (g, i) {
          var r = Math.floor(i / 2), c = i % 2;
          var x = 20 + c * (cw + 12), y = 44 + r * (ch + 10);
          env.drawCard(ctx, x, y, cw, ch, 10, P.surface2, g.c, 2);
          ctx.fillStyle = g.c; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
          ctx.fillText(g.t, x + 12, y + 26);
          ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
          env.wrapText(ctx, g.e, x + 12, y + 48, cw - 24, 18, 2);
        });
      }
      return {
        readouts: [
          { label: "Dog Diploid (2n)", value: "2n = 78 (Acrocentric)", tone: "accent" },
          { label: "Cat Diploid (2n)", value: "2n = 38 (Bi-armed)", tone: "teal" },
          { label: "Pedigree Rule", value: "Sire = Top · Dam = Bottom", tone: "purple" },
          { label: "Indian Registry", value: "KCI (Kennel Club of India)", tone: "ok" }
        ],
        insight: "<b>Pedigree Sheet Exam Rule:</b> In every official kennel pedigree, <b>Male ancestors (Sires) are ALWAYS on the TOP branch</b> and <b>Females (Dams) on the BOTTOM branch</b>! Indian sighthounds (<b>Rajapalayam, Mudhol, Rampur, Kombai</b>) are prized VCI viva favourites.",
        formula: "AKC = 7 Breed Groups   |   FCI = 10 Breed Groups   |   Dog 2n = 78, Cat 2n = 38"
      };
    }

    // mode === "pet_birds" (u3-t26)
    var bIdx = Math.min(4, Math.max(0, st.custom.bIdx != null ? st.custom.bIdx : 0));
    var birds = [
      { name: "Budgerigar", sci: "Melopsittacus undulatus", col: P.blue, sex: "CERE COLOR! Blue cere = Adult ♂ · Brown/Tan cere = Adult ♀", clutch: "4–6 eggs · 18d incubation", legal: "EXOTIC — Legal to keep & breed in India" },
      { name: "Cockatiel", sci: "Nymphicus hollandicus", col: P.amberFill, sex: "Bright yellow face + vivid orange cheek patch = ♂; barred tail underside = ♀", clutch: "4–7 eggs · 18–21d incubation", legal: "EXOTIC — Legal; monogamous pair-bonders" },
      { name: "Lovebird", sci: "Agapornis spp.", col: P.sage, sex: "Monomorphic (identical look!) → Needs DNA PCR sexing (CHD1 gene)!", clutch: "4–6 eggs · 21–23d incubation", legal: "EXOTIC — Legal; nest-box breeder" },
      { name: "Java / Zebra Finch", sci: "Taeniopygia guttata", col: P.teal, sex: "Zebra ♂ has orange cheek + zebra chest stripes; ♀ is plain grey", clutch: "4–6 eggs · 14d incubation", legal: "EXOTIC — Legal; rapid colony breeder" },
      { name: "Indian Ringneck", sci: "Psittacula krameri", col: P.danger, sex: "Rose-pink & black NECK RING develops in adult ♂ at ~18–30 mo; ♀ no ring!", clutch: "3–4 eggs · 22–24d incubation", legal: "NATIVE PROTECTED! Illegal under Wildlife Protection Act 1972!" }
    ];
    var curB = birds[bIdx];
    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Common Pet Birds in India — Tap Any Bird for Sexing, Incubation & Legal Status", 20, 24);

    var bw = (w - 40 - 32) / 5;
    birds.forEach(function (b, i) {
      var x = 20 + i * (bw + 8), active = i === bIdx;
      env.drawCard(ctx, x, 38, bw, 92, 10, active ? P.surface : P.surface2, active ? b.col : P.border, active ? 2.5 : 1);
      env.drawBadge(ctx, x + bw / 2, 56, i === 4 ? "PROTECTED!" : "EXOTIC OK", b.col, P.textInvert, "center");
      ctx.fillStyle = active ? b.col : P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText(b.name, x + bw / 2, 86);
      ctx.fillStyle = P.textMuted; ctx.font = "italic 10px " + P.fontSans;
      ctx.fillText(b.sci.split(" ")[0], x + bw / 2, 106);
      env.addHit({ x: x, y: 38, w: bw, h: 92, onClick: function (s) { s.custom.bIdx = i; } });
    });

    env.drawCard(ctx, 20, 148, w - 40, h - 164, 12, P.surface, curB.col, 2.2);
    ctx.fillStyle = curB.col; ctx.font = "700 16px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText(curB.name + " (" + curB.sci + ")", 36, 178);

    var items = [
      ["SEX DETERMINATION:", curB.sex, P.purple],
      ["CLUTCH & INCUBATION:", curB.clutch + "  |  Avian Genetics: ZZ = Male · ZW = Female (Heterogametic!)", P.blue],
      ["INDIAN LEGAL STATUS:", curB.legal, curB.col]
    ];
    items.forEach(function (it, idx) {
      var iy = 206 + idx * 54;
      ctx.fillStyle = it[2]; ctx.font = "700 11px " + P.fontMono;
      ctx.fillText(it[0], 36, iy);
      ctx.fillStyle = P.text; ctx.font = "600 13px " + P.fontSans;
      env.wrapText(ctx, it[1], 36, iy + 18, w - 72, 17, 2);
    });

    return {
      readouts: [
        { label: "Bird", value: curB.name, tone: "accent" },
        { label: "Avian Sex System", value: "ZZ ♂ / ZW ♀", tone: "purple" },
        { label: "DNA Sexing Gene", value: "CHD1 (PCR on feather)", tone: "teal" },
        { label: "WPA 1972 Rule", value: bIdx === 4 ? "ILLEGAL (Native!)" : "Legal (Exotic)", tone: bIdx === 4 ? "danger" : "ok" }
      ],
      insight: "<b>VCI Jurisprudence & Breeding Trap:</b> Native Indian birds (<b>Rose-ringed Parakeet, Alexandrine, Hill Myna, Munias</b>) are <b>STRICTLY PROHIBITED</b> under the Wildlife Protection Act 1972! Only exotic species (Budgerigar, Cockatiel, Lovebird, Zebra Finch) can be legally kept/bred.",
      formula: "Budgie Sexing: Blue Cere = ♂, Brown = ♀   |   Monomorphic Birds: CHD1-Z / CHD1-W PCR"
    };
  });

  /* ------------------------------------------------------------
     13. WILDLIFE EFFECTIVE POPULATION SIZE (Ne) & STUDBOOK (u3-t27, t28)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u3_wildlife_ne", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.defaultMode || "ne_collapse";

    if (mode === "ne_collapse") {
      var nm = Math.max(1, Math.round(st.params.nm != null ? st.params.nm : 10));
      var nf = Math.max(1, Math.round(st.params.nf != null ? st.params.nf : 90));
      var nTot = nm + nf;
      var ne = (4 * nm * nf) / nTot;
      var ratioPct = (ne / nTot) * 100;
      var dF = 1 / (2 * ne);
      var het10 = Math.pow(1 - dF, 10) * 100;

      // Left: Visual Animal Census Grid (Blue = Males, Coral = Females)
      var gx = 22, gy = 44, gw = w * 0.48, gh = h - 66;
      env.drawCard(ctx, gx, gy, gw, gh, 12, P.surface2, P.borderStrong, 1.5);
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Wild Reserve Census: N = " + nTot + " (" + nm + " ♂ Blue · " + nf + " ♀ Coral)", gx, 28);

      var showN = Math.min(100, nTot);
      var showM = Math.round((nm / nTot) * showN);
      var cols = 10, rows = Math.ceil(showN / cols);
      var dx = (gw - 28) / cols, dy = (gh - 28) / Math.max(5, rows);
      for (var i = 0; i < showN; i++) {
        var r = Math.floor(i / cols), c = i % cols;
        var px = gx + 14 + c * dx + dx / 2, py = gy + 14 + r * dy + dy / 2;
        ctx.beginPath(); ctx.arc(px, py, Math.min(9, dx * 0.34), 0, Math.PI * 2);
        ctx.fillStyle = i < showM ? P.blue : P.coral; ctx.fill();
      }

      // Right: Effective Size Collapse Bar + 50/500 Rule Meter
      var rx = gx + gw + 18, rw = w - rx - 20;
      env.drawCard(ctx, rx, gy, rw, gh, 12, P.surface, ne < 50 ? P.danger : P.sage, 2.2);
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Actual Census (N) vs Effective Size (Nₑ)", rx + 14, gy + 28);

      // N bar
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono;
      ctx.fillText("Census N = " + nTot, rx + 14, gy + 56);
      ctx.fillStyle = P.blueLight; env.roundRect(ctx, rx + 14, gy + 62, rw - 28, 22, 6); ctx.fill();
      ctx.fillStyle = P.blue; env.roundRect(ctx, rx + 14, gy + 62, (rw - 28), 22, 6); ctx.fill();

      // Ne bar
      ctx.fillStyle = ne < 50 ? P.danger : P.sage; ctx.font = "700 12px " + P.fontMono;
      ctx.fillText("Effective Nₑ = " + ne.toFixed(1) + "  (" + ratioPct.toFixed(0) + "% of N!)", rx + 14, gy + 114);
      ctx.fillStyle = P.bgAlt; env.roundRect(ctx, rx + 14, gy + 120, rw - 28, 26, 6); ctx.fill();
      ctx.fillStyle = ne < 50 ? P.danger : P.sage;
      env.roundRect(ctx, rx + 14, gy + 120, Math.max(10, (rw - 28) * (ne / nTot)), 26, 6); ctx.fill();

      // 50/500 Rule Alert Box
      var ruleCol = ne < 50 ? P.danger : (ne < 500 ? P.amberFill : P.sage);
      var ruleMsg = ne < 50 ? "CRITICAL! Below Franklin's 50 Rule → Rapid Inbreeding Depression!"
        : (ne < 500 ? "Short-Term Safe (≥50), but below 500 → Long-term genetic drift risk!"
        : "Long-Term Viable (Nₑ ≥ 500)!");
      env.drawCard(ctx, rx + 14, gy + 168, rw - 28, 118, 10, ne < 50 ? P.dangerSoft : P.amberLight, ruleCol, 2);
      ctx.fillStyle = ruleCol; ctx.font = "700 12px " + P.fontSans;
      ctx.fillText("FRANKLIN'S 50 / 500 RULE", rx + 26, gy + 190);
      ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
      env.wrapText(ctx, ruleMsg, rx + 26, gy + 212, rw - 52, 17, 3);
      ctx.fillStyle = P.textMuted; ctx.font = "700 11px " + P.fontMono;
      ctx.fillText("ΔF/gen = " + (dF * 100).toFixed(2) + "%  |  Het after 10 gen = " + het10.toFixed(1) + "%", rx + 26, gy + 272);

      return {
        readouts: [
          { label: "Census Size (N)", value: String(nTot), tone: "accent" },
          { label: "Effective Size (Nₑ)", value: ne.toFixed(1), tone: ne < 50 ? "danger" : "ok" },
          { label: "Inbreeding / Gen (ΔF)", value: (dF * 100).toFixed(2) + "%", tone: dF > 0.01 ? "danger" : "teal" },
          { label: "Franklin 50/500", value: ne < 50 ? "CRITICAL (<50)" : (ne < 500 ? "Watch (<500)" : "Safe (≥500)"), tone: ne < 50 ? "danger" : "warn" }
        ],
        insight: "<b>Why Harem Species Crash Genetically:</b> Even with 100 animals, if 5 dominant stags/lions mate all 95 females, <b>Nₑ crashes from 100 down to 19!</b> Effective size is ALWAYS dictated by the <b>rarer sex</b> — and ΔF exceeds the 1%/generation danger threshold whenever Nₑ < 50!",
        formula: "Nₑ = (4 · N_m · N_f) / (N_m + N_f)   |   ΔF = 1 / (2·Nₑ)   |   50/500 Rule (Short/Long-Term)"
      };
    }

    // mode === "studbook" (u3-t28): Wildlife Corridor & Mean Kinship Pairing
    var corridor = (st.params.corridor || "open") === "open";
    var strategy = st.params.pairMode || "min_mk";
    var hetRate = strategy === "min_mk" ? (corridor ? 0.996 : 0.990) : (corridor ? 0.986 : 0.972);

    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Captive Studbook (Mean Kinship) & Wildlife Reserve Corridor Simulator", 22, 26);

    // Top half: Two Isolated vs Connected Reserves
    var r1x = 24, r2x = w * 0.56, rw = w * 0.40, ry = 44, rh = 112;
    env.drawCard(ctx, r1x, ry, rw, rh, 12, P.tealLight, P.teal, 2);
    ctx.fillStyle = P.teal; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("Reserve / Zoo A (Pop = 25)", r1x + rw / 2, ry + 26);
    ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
    ctx.fillText("Studbook Mean Kinship (MK): " + (strategy === "min_mk" ? "Minimized ✓" : "Random"), r1x + rw / 2, ry + 54);
    ctx.fillText("Unique Founder Alleles: A₁, A₂, A₃", r1x + rw / 2, ry + 82);

    env.drawCard(ctx, r2x, ry, rw, rh, 12, P.blueLight, P.blue, 2);
    ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontSans;
    ctx.fillText("Reserve / Zoo B (Pop = 25)", r2x + rw / 2, ry + 26);
    ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
    ctx.fillText(corridor ? "Gene Flow: 1–2 Migrants/Gen ✓" : "ISOLATED (Fragmented Habitat!)", r2x + rw / 2, ry + 54);
    ctx.fillText("Unique Founder Alleles: A₄, A₅, A₆", r2x + rw / 2, ry + 82);

    if (corridor) {
      env.drawArrow(ctx, r1x + rw + 4, ry + 44, r2x - 4, ry + 44, P.sage, 3.5);
      env.drawArrow(ctx, r2x - 4, ry + 72, r1x + rw + 4, ry + 72, P.sage, 3.5);
      env.drawBadge(ctx, w / 2, ry + 100, "CORRIDOR / AI", P.sage, P.textInvert, "center");
    } else {
      env.drawBadge(ctx, w / 2, ry + 58, "✕ BARRIER", P.danger, P.textInvert, "center");
    }

    // Bottom half: 100-Year Retained Genetic Diversity Curve (90% Target!)
    var pad = { l: 56, r: 24, t: 184, b: 44 };
    env.drawAxes(ctx, pad, w, h, P, "Time Horizon (0 to 100 Years — Zoo Target: ≥ 90% Gene Diversity!)", "Het. %");
    function sx(yr) { return pad.l + (yr / 100) * (w - pad.l - pad.r); }
    function sy(v) { return h - pad.b - ((v - 40) / 60) * (h - pad.t - pad.b); }

    // 90% Target dashed green line
    ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = P.sage; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(pad.l, sy(90)); ctx.lineTo(w - pad.r, sy(90)); ctx.stroke(); ctx.restore();
    ctx.fillStyle = P.sage; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "right";
    ctx.fillText("90% Target", w - pad.r - 4, sy(90) - 5);

    ctx.strokeStyle = corridor && strategy === "min_mk" ? P.sage : P.coral; ctx.lineWidth = 3.5;
    ctx.beginPath();
    var endHet = 100;
    for (var g = 0; g <= 20; g++) {
      var yr = g * 5;
      var hv = 100 * Math.pow(hetRate, g);
      endHet = hv;
      if (g === 0) ctx.moveTo(sx(yr), sy(hv)); else ctx.lineTo(sx(yr), sy(hv));
    }
    ctx.stroke();

    return {
      readouts: [
        { label: "100-Yr Gene Diversity", value: endHet.toFixed(1) + "%", tone: endHet >= 90 ? "ok" : "danger" },
        { label: "Zoo Conservation Goal", value: endHet >= 90 ? "GOAL MET (≥90%)" : "BELOW 90% TARGET", tone: endHet >= 90 ? "ok" : "danger" },
        { label: "Pairing Metric", value: strategy === "min_mk" ? "Lowest Mean Kinship" : "Random Pairing", tone: "purple" },
        { label: "Assisted Repro", value: "AI · Frozen Zoo · Corridors", tone: "teal" }
      ],
      insight: "<b>One-Migrant-Per-Generation Rule & Mean Kinship:</b> Pairing animals with the <b>lowest Mean Kinship (MK)</b> from a global Studbook (e.g., Central Zoo Authority / WAZA) + moving just <b>1–2 migrants per generation</b> (or frozen AI semen) keeps >90% genetic diversity alive for 100+ years!",
      formula: "Conservation Goal: Retain ≥ 90% Heterozygosity for 100 Years   |   Rule: Minimize Mean Kinship (MK)"
    };
  });
})();
