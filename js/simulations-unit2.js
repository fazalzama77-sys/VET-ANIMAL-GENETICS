/* ============================================================
   simulations-unit2.js — Dedicated 2-Min Visual Memory Engines
   Unit 2: Principles of Animal & Population Genetics (Paper I)
   100% Offline, Vanilla JS, Token-Driven Palette
   ============================================================ */
(function () {
  "use strict";
  if (!window.simEngine) return;

  /* ------------------------------------------------------------
     1. HISTORY OF GENETICS + WEISMANN MOUSE-TAIL LAB (u2-t01)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_history_genetics", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var eras = [
      { yr: "1600s–1892", title: "Weismann's Mice", who: "August Weismann (Germplasm Theory, 1892)", col: P.coral,
        hook: "Cut mice tails for 22 generations → EVERY baby still born with a full tail!",
        detail: "Disproved Preformation (Homunculus), Lamarckism & Darwin's Pangenesis (Gemmules). Proved Somatoplasm (body) ≠ Germplasm (immortal gametes)!" },
      { yr: "1865 / 1900", title: "Mendel & Rediscovery", who: "Gregor Mendel (1866) → de Vries, Correns, Tschermak (1900)", col: P.sage,
        hook: "Particulate 'Factors' (NOT blending paint!) obey 3:1 & 9:3:3:1 laws!",
        detail: "Ignored 34 yrs (obscure journal, math approach, failed in apomictic Hieracium), then independently rediscovered in 1900 by 3 botanists!" },
      { yr: "1902–1909", title: "Chromosomes & Terms", who: "Sutton-Boveri (1902) · Bateson (1905) · Johannsen (1909)", col: P.blue,
        hook: "Genes ride ON Chromosomes! Bateson coined 'Genetics'; Johannsen coined 'Gene/Genotype/Phenotype'!",
        detail: "Sutton & Boveri saw exact parallelism between meiosis & Mendel's laws. Bateson & Punnett proved Mendelian comb ratios in poultry (1905)." },
      { yr: "1910–1913", title: "Morgan & Mapping", who: "T. H. Morgan (1910) & A. H. Sturtevant (1913)", col: P.purple,
        hook: "White-eyed Drosophila proved Sex-Linkage, Linkage & Crossing-Over (Nobel 1933)!",
        detail: "Morgan's student Sturtevant used crossover % to draw the very first genetic linkage map in 1913!" },
      { yr: "1918–1937", title: "Pop & Animal Breeding", who: "Fisher · Haldane · Wright · Jay L. Lush (1937)", col: P.teal,
        hook: "United Mendel with Biometry → Quantitative Genetics & Modern Animal Breeding!",
        detail: "Fisher (variance), Wright (inbreeding F & drift), Haldane (selection), and Jay L. Lush ('Animal Breeding Plans', 1937)." }
    ];
    var sel = Math.max(0, Math.min(4, Math.round(st.params.era != null ? st.params.era : 0)));
    var cur = eras[sel];

    // Interactive Top Timeline
    var ly = 64, padX = 46, span = w - padX * 2;
    ctx.strokeStyle = P.borderStrong; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(padX, ly); ctx.lineTo(w - padX, ly); ctx.stroke();
    ctx.strokeStyle = P.blue; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(padX, ly); ctx.lineTo(padX + (sel / 4) * span, ly); ctx.stroke();

    eras.forEach(function (er, idx) {
      var nx = padX + (idx / 4) * span, act = idx === sel;
      ctx.beginPath(); ctx.arc(nx, ly, act ? 17 : 12, 0, Math.PI * 2);
      ctx.fillStyle = act ? er.col : P.surface2; ctx.fill();
      ctx.strokeStyle = act ? P.text : er.col; ctx.lineWidth = act ? 3 : 2; ctx.stroke();
      ctx.fillStyle = act ? P.textInvert : P.text; ctx.font = "700 11px " + P.fontMono;
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(idx + 1), nx, ly);
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = act ? er.col : P.textMuted; ctx.font = "700 10px " + P.fontMono;
      ctx.fillText(er.yr, nx, ly - 22);
      ctx.fillStyle = act ? P.text : P.textMuted; ctx.font = (act ? "700" : "600") + " 11px " + P.fontSans;
      ctx.fillText(er.title, nx, ly + 32);
      env.addHit({ cx: nx, cy: ly, r: 24, onClick: function (s) { s.params.era = idx; } });
    });

    // Visual Diagram Box on Left + Milestone Details on Right
    var by = 118, bh = h - by - 16, lw = w * 0.42;
    env.drawCard(ctx, 20, by, lw, bh, 12, P.surface2, cur.col, 2);

    if (sel === 0) {
      // Weismann Germplasm vs Somatoplasm Visual
      ctx.fillStyle = cur.col; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Weismann's 22-Gen Experiment", 20 + lw / 2, by + 26);
      env.drawCard(ctx, 36, by + 44, lw - 32, 64, 8, P.dangerSoft, P.danger, 1.5);
      ctx.fillStyle = P.danger; ctx.font = "700 12px " + P.fontSans;
      ctx.fillText("SOMATOPLASM (Body / Tail)", 20 + lw / 2, by + 68);
      ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
      ctx.fillText("Tail cut × 22 gen → MORTAL · NOT passed!", 20 + lw / 2, by + 90);

      env.drawBadge(ctx, 20 + lw / 2, by + 126, "WEISMANN BARRIER (NO BACKFLOW!)", P.coral, P.textInvert, "center");

      env.drawCard(ctx, 36, by + 146, lw - 32, 74, 8, P.okSoft, P.sage, 2);
      ctx.fillStyle = P.sage; ctx.font = "700 12px " + P.fontSans;
      ctx.fillText("GERMPLASM (Sperm & Ovum)", 20 + lw / 2, by + 172);
      ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
      ctx.fillText("IMMORTAL DNA → Gen 23 still has FULL tail!", 20 + lw / 2, by + 196);
    } else if (sel === 1) {
      ctx.fillStyle = cur.col; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Blending Myth vs Mendel's Particles", 20 + lw / 2, by + 26);
      env.drawCard(ctx, 36, by + 48, lw - 32, 70, 8, P.dangerSoft, P.danger, 1.5);
      ctx.fillStyle = P.danger; ctx.font = "700 12px " + P.fontSans;
      ctx.fillText("✕ Blending Paint Myth", 20 + lw / 2, by + 72);
      ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
      ctx.fillText("Red + White → Pink forever (can't recover!)", 20 + lw / 2, by + 94);
      env.drawCard(ctx, 36, by + 134, lw - 32, 86, 8, P.okSoft, P.sage, 2);
      ctx.fillStyle = P.sage; ctx.font = "700 12px " + P.fontSans;
      ctx.fillText("✓ Mendel's Particulate Factors", 20 + lw / 2, by + 160);
      ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
      ctx.fillText("Discrete alleles stay intact → Recessive", 20 + lw / 2, by + 182);
      ctx.fillText("reappears cleanly in F₂ (3 : 1)!", 20 + lw / 2, by + 200);
    } else {
      ctx.fillStyle = cur.col; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Key Terms Coined (Board Gold!)", 20 + lw / 2, by + 26);
      var rows = [
        ["1902 Sutton-Boveri", "Chromosome Theory"],
        ["1905 W. Bateson", "'Genetics', Allele, F1/F2"],
        ["1909 W. Johannsen", "'Gene', Genotype, Phenotype"],
        ["1910 T. H. Morgan", "Sex-Linkage (Drosophila)"],
        ["1913 A. Sturtevant", "First Genetic Linkage Map"]
      ];
      rows.forEach(function (rw, i) {
        var ry = by + 48 + i * 36;
        env.drawCard(ctx, 32, ry, lw - 24, 30, 6, P.surface, i === sel ? cur.col : P.border, i === sel ? 2 : 1);
        ctx.fillStyle = cur.col; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "left";
        ctx.fillText(rw[0], 42, ry + 19);
        ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans; ctx.textAlign = "right";
        ctx.fillText(rw[1], 20 + lw - 20, ry + 19);
      });
    }

    var rx = 32 + lw, rw2 = w - rx - 20;
    env.drawCard(ctx, rx, by, rw2, bh, 12, P.surface, cur.col, 2);
    env.drawBadge(ctx, rx + 14, by + 24, "MILESTONE " + (sel + 1) + " · " + cur.yr, cur.col, P.textInvert, "left");
    ctx.fillStyle = P.text; ctx.font = "700 15px " + P.fontSans; ctx.textAlign = "left";
    env.wrapText(ctx, cur.who, rx + 14, by + 56, rw2 - 28, 20, 2);
    ctx.fillStyle = cur.col; ctx.font = "700 13px " + P.fontSans;
    env.wrapText(ctx, "★ " + cur.hook, rx + 14, by + 106, rw2 - 28, 19, 3);
    ctx.fillStyle = P.textMuted; ctx.font = "500 12px " + P.fontSans;
    env.wrapText(ctx, cur.detail, rx + 14, by + 168, rw2 - 28, 18, 4);

    return {
      readouts: [
        { label: "Era", value: cur.title, tone: "accent" },
        { label: "Year", value: cur.yr, tone: "teal" },
        { label: "Term 'Genetics'", value: "W. Bateson (1905)", tone: "purple" },
        { label: "'Gene/Geno/Pheno'", value: "W. Johannsen (1909)", tone: "ok" }
      ],
      insight: "<b>Click circles 1–5 on the timeline!</b> Most common VCI exam mix-up: <b>William Bateson (1905)</b> coined <i>Genetics & Allele</i>, whereas <b>Wilhelm Johannsen (1909)</b> coined <i>Gene, Genotype & Phenotype</i>!",
      formula: "Weismann (1892) → Mendel (1866/1900) → Sutton-Boveri (1902) → Bateson (1905) → Johannsen (1909) → Morgan (1910)"
    };
  });

  /* ------------------------------------------------------------
     2. CRISP 2D SPLIT MITOSIS vs MEIOSIS + PROPHASE I L-Z-P-D-D (u2-t02)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_mitosis_meiosis", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var view = st.params.view || "prophase1";

    if (view === "prophase1") {
      var sub = Math.max(0, Math.min(4, Math.round(st.params.substage != null ? st.params.substage : 2)));
      var subs = [
        { k: "L", name: "Leptotene", tag: "Thin Bouquet Threads", col: P.blue, desc: "Chromatin condenses into long thin beaded threads (chromomeres); telomeres cluster like a 'bouquet'." },
        { k: "Z", name: "Zygotene", tag: "SYNAPSIS Zipper!", col: P.teal, desc: "Homologous maternal & paternal chromosomes zip side-by-side via Synaptonemal Complex → Bivalent!" },
        { k: "P", name: "Pachytene", tag: "CROSSING-OVER! ★", col: P.coral, desc: "Tetrad (4 chromatids) visible; non-sister chromatids physically swap segments (A/B ↔ a/b) via Recombination Nodules!" },
        { k: "D1", name: "Diplotene", tag: "X-Shaped CHIASMA!", col: P.purple, desc: "Synaptonemal complex dissolves; homologs repel but stay linked at X-shaped Chiasmata! (Oocytes arrest here!)" },
        { k: "D2", name: "Diakinesis", tag: "Terminalization", col: P.amberFill, desc: "Chiasmata slide toward tips (terminalization); nuclear membrane disappears → ready for Metaphase I!" }
      ];
      var cur = subs[sub];

      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Prophase I Mnemonic: 'Lazy Zebra Painted Dark Dots' (L → Z → P → D → D) — Tap Any Stage!", 18, 22);

      // 5 Substage selector pills on canvas
      var bw = (w - 36 - 32) / 5;
      subs.forEach(function (sb, i) {
        var x = 18 + i * (bw + 8), act = i === sub;
        env.drawCard(ctx, x, 34, bw, 46, 8, act ? sb.col : P.surface2, sb.col, act ? 2.5 : 1.2);
        ctx.fillStyle = act ? P.textInvert : sb.col; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText((i + 1) + ". " + sb.name, x + bw / 2, 54);
        ctx.fillStyle = act ? P.textInvert : P.textMuted; ctx.font = "600 10px " + P.fontMono;
        ctx.fillText(sb.tag, x + bw / 2, 70);
        env.addHit({ x: x, y: 34, w: bw, h: 46, onClick: function (s) { s.params.substage = i; } });
      });

      // Rich Chromatid Drawing Stage in center
      var sx = 24, sy = 94, sw = w - 48, sh = 186;
      env.drawCard(ctx, sx, sy, sw, sh, 12, P.surface2, cur.col, 2);
      var midX = w / 2, midY = sy + sh / 2;

      function drawChrom(x1, y1, x2, y2, col, tipCol, lblA, lblB) {
        ctx.lineCap = "round"; ctx.lineWidth = 10;
        var xm = x1 + (x2 - x1) * 0.65, ym = y1 + (y2 - y1) * 0.65;
        ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(xm, ym); ctx.stroke();
        ctx.strokeStyle = tipCol || col; ctx.beginPath(); ctx.moveTo(xm, ym); ctx.lineTo(x2, y2); ctx.stroke();
        // Centromere
        var cx0 = x1 + (x2 - x1) * 0.35, cy0 = y1 + (y2 - y1) * 0.35;
        ctx.beginPath(); ctx.arc(cx0, cy0, 6, 0, Math.PI * 2); ctx.fillStyle = P.amberFill; ctx.fill();
        ctx.fillStyle = P.text; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "center";
        if (lblA) ctx.fillText(lblA, x1 - 14, y1 + 4);
        if (lblB) ctx.fillText(lblB, x2 + 16, y2 + 4);
      }

      if (sub === 0) {
        // Leptotene: separated thin threads
        drawChrom(midX - 150, midY - 46, midX + 140, midY - 46, P.blue, P.blue, "A", "B");
        drawChrom(midX - 150, midY + 46, midX + 140, midY + 46, P.coral, P.coral, "a", "b");
        env.drawBadge(ctx, midX, midY, "Homologs separate · Condensing", P.blue, P.textInvert, "center");
      } else if (sub === 1) {
        // Zygotene: zipped together by Synaptonemal Complex ladder!
        drawChrom(midX - 150, midY - 18, midX + 140, midY - 18, P.blue, P.blue, "A", "B");
        drawChrom(midX - 150, midY + 18, midX + 140, midY + 18, P.coral, P.coral, "a", "b");
        ctx.strokeStyle = P.teal; ctx.lineWidth = 2;
        for (var z = -120; z <= 120; z += 18) {
          ctx.beginPath(); ctx.moveTo(midX + z, midY - 11); ctx.lineTo(midX + z, midY + 11); ctx.stroke();
        }
        env.drawBadge(ctx, midX, sy + 24, "SYNAPTONEMAL COMPLEX (Protein Zipper = Bivalent!)", P.teal, P.textInvert, "center");
      } else if (sub === 2) {
        // Pachytene: 4 chromatids (Tetrad) + Crossing Over!
        drawChrom(midX - 155, midY - 44, midX + 145, midY - 44, P.blue, P.blue, "A", "B");
        drawChrom(midX - 155, midY - 16, midX + 145, midY + 16, P.blue, P.coral, "A", "b (Swapped!)");
        drawChrom(midX - 155, midY + 16, midX + 145, midY - 16, P.coral, P.blue, "a", "B (Swapped!)");
        drawChrom(midX - 155, midY + 44, midX + 145, midY + 44, P.coral, P.coral, "a", "b");
        ctx.beginPath(); ctx.arc(midX + 35, midY, 12, 0, Math.PI * 2); ctx.fillStyle = P.amberFill; ctx.fill();
        ctx.strokeStyle = P.text; ctx.lineWidth = 2; ctx.stroke();
        env.drawBadge(ctx, midX, sy + 22, "PACHYTENE CROSSING-OVER: Non-Sister Chromatids Swap Tips!", P.coral, P.textInvert, "center");
      } else if (sub === 3) {
        // Diplotene: Repelling homologs held at X-Chiasma
        ctx.lineCap = "round"; ctx.lineWidth = 10;
        ctx.strokeStyle = P.blue; ctx.beginPath(); ctx.moveTo(midX - 150, midY - 48); ctx.quadraticCurveTo(midX, midY - 5, midX + 55, midY); ctx.stroke();
        ctx.strokeStyle = P.coral; ctx.beginPath(); ctx.moveTo(midX + 55, midY); ctx.lineTo(midX + 145, midY + 42); ctx.stroke();
        ctx.strokeStyle = P.coral; ctx.beginPath(); ctx.moveTo(midX - 150, midY + 48); ctx.quadraticCurveTo(midX, midY + 5, midX + 55, midY); ctx.stroke();
        ctx.strokeStyle = P.blue; ctx.beginPath(); ctx.moveTo(midX + 55, midY); ctx.lineTo(midX + 145, midY - 42); ctx.stroke();
        ctx.beginPath(); ctx.arc(midX + 55, midY, 10, 0, Math.PI * 2); ctx.fillStyle = P.purple; ctx.fill();
        env.drawBadge(ctx, midX + 55, midY - 44, "X-CHIASMA (Oocyte Arrest Stage!)", P.purple, P.textInvert, "center");
      } else {
        // Diakinesis: Terminalized X at very tip
        drawChrom(midX - 150, midY - 38, midX + 130, midY - 6, P.blue, P.coral, "A", "b");
        drawChrom(midX - 150, midY + 38, midX + 130, midY + 6, P.coral, P.blue, "a", "B");
        env.drawBadge(ctx, midX + 115, sy + 28, "TERMINALIZATION → Tip!", P.amberFill, P.textInvert, "center");
      }

      // Bottom description bar
      env.drawCard(ctx, sx, 294, sw, h - 308, 10, P.surface, cur.col, 2);
      ctx.fillStyle = cur.col; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(cur.name.toUpperCase() + " — " + cur.tag, sx + 14, 318);
      ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
      env.wrapText(ctx, cur.desc, sx + 14, 340, sw - 28, 17, 2);

      return {
        readouts: [
          { label: "Active Substage", value: cur.name, tone: "accent" },
          { label: "Key Event", value: cur.tag, tone: "purple" },
          { label: "Synapsis", value: "Zygotene", tone: "teal" },
          { label: "Crossing-Over", value: "Pachytene ★", tone: "danger" }
        ],
        insight: "<b>Top VCI Exam Favorite:</b> Memorize the 5 Prophase I substages via <b>L-Z-P-D-D</b>: <b>L</b>eptotene (bouquet) → <b>Z</b>ygotene (Synapsis zipper) → <b>P</b>achytene (Crossing-Over!) → <b>D</b>iplotene (Chiasma & oocyte arrest) → <b>D</b>iakinesis (Terminalization)!",
        formula: "Zygotene = Synapsis   |   Pachytene = Crossing-Over   |   Diplotene = Chiasmata   |   Cattle Gametes = 2³⁰ > 1 Billion!"
      };
    }

    // view === "compare": Split-Screen Mitosis vs Meiosis + Spermatogenesis vs Oogenesis
    var mid = w / 2;
    env.drawCard(ctx, 18, 22, mid - 26, h - 38, 12, P.blueLight, P.blue, 2);
    ctx.fillStyle = P.blue; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("MITOSIS (Somatic · Equational)", 18 + (mid - 26) / 2, 46);
    var mcx = 18 + (mid - 26) / 2;
    ctx.beginPath(); ctx.arc(mcx, 96, 26, 0, Math.PI * 2); ctx.fillStyle = P.surface; ctx.fill(); ctx.strokeStyle = P.blue; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontMono; ctx.fillText("2n=60", mcx, 100);
    env.drawArrow(ctx, mcx - 10, 126, mcx - 50, 186, P.blue, 2.5);
    env.drawArrow(ctx, mcx + 10, 126, mcx + 50, 186, P.blue, 2.5);
    env.drawBadge(ctx, mcx, 158, "NO Synapsis · Centromeres SPLIT", P.blue, P.textInvert, "center");
    [mcx - 58, mcx + 58].forEach(function (xx) {
      ctx.beginPath(); ctx.arc(xx, 214, 24, 0, Math.PI * 2); ctx.fillStyle = P.surface; ctx.fill(); ctx.strokeStyle = P.blue; ctx.stroke();
      ctx.fillStyle = P.blue; ctx.font = "700 12px " + P.fontMono; ctx.fillText("2n=60", xx, 218);
    });
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
    env.wrapText(ctx, "Result: 2 genetically IDENTICAL Diploid (2n) body cells. Metaphase = best stage for karyotyping!", mcx, 274, mid - 56, 18, 3);

    env.drawCard(ctx, mid + 8, 22, mid - 26, h - 38, 12, P.purpleLight, P.purple, 2);
    var qcx = mid + 8 + (mid - 26) / 2;
    ctx.fillStyle = P.purple; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("MEIOSIS (Germline · Reductional)", qcx, 46);
    ctx.beginPath(); ctx.arc(qcx, 92, 24, 0, Math.PI * 2); ctx.fillStyle = P.surface; ctx.fill(); ctx.strokeStyle = P.purple; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = P.purple; ctx.font = "700 12px " + P.fontMono; ctx.fillText("2n=60", qcx, 96);
    env.drawArrow(ctx, qcx - 8, 118, qcx - 52, 160, P.purple, 2.5);
    env.drawArrow(ctx, qcx + 8, 118, qcx + 52, 160, P.purple, 2.5);
    env.drawBadge(ctx, qcx, 140, "Meiosis I: Homologs split (n=30)", P.purple, P.textInvert, "center");
    [qcx - 82, qcx - 28, qcx + 28, qcx + 82].forEach(function (xx, idx) {
      var isOog = st.params.gamete === "oogenesis";
      var rad = isOog ? (idx === 0 ? 22 : 10) : 18;
      ctx.beginPath(); ctx.arc(xx, 214, rad, 0, Math.PI * 2);
      ctx.fillStyle = (isOog && idx > 0) ? P.bgAlt : P.surface; ctx.fill();
      ctx.strokeStyle = (isOog && idx > 0) ? P.textMuted : P.teal; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = (isOog && idx > 0) ? P.textMuted : P.teal; ctx.font = "700 10px " + P.fontMono;
      ctx.fillText(isOog ? (idx === 0 ? "1 Ovum" : "PB") : "n=30", xx, 218);
    });
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
    var gNote = st.params.gamete === "oogenesis"
      ? "Oogenesis: Asymmetric! 1 giant functional Ovum (all cytoplasm/mtDNA) + 3 tiny Polar Bodies!"
      : "Spermatogenesis: Symmetric! 4 unique Haploid (n) spermatozoa via Crossing-Over + Indep. Assortment!";
    env.wrapText(ctx, gNote, qcx, 274, mid - 56, 18, 3);

    return {
      readouts: [
        { label: "Mitosis Output", value: "2 × Diploid (2n)", tone: "accent" },
        { label: "Meiosis Output", value: st.params.gamete === "oogenesis" ? "1 Ovum + 3 Polar Bodies" : "4 Haploid Sperm (n)", tone: "purple" },
        { label: "Anaphase I Centromere", value: "DOES NOT Divide!", tone: "danger" },
        { label: "Anaphase II Centromere", value: "Divides (Equational)", tone: "ok" }
      ],
      insight: "<b>Anaphase I vs Anaphase II Trap:</b> In <b>Anaphase I</b>, centromeres DO NOT split (whole homologs separate → 2n becomes n). In <b>Anaphase II</b>, centromeres split just like mitosis!",
      formula: "Mitosis: 2n → 2×(2n)   |   Spermatogenesis: 1 → 4 Sperm (n)   |   Oogenesis: 1 → 1 Ovum (n) + 3 Polar Bodies"
    };
  });

  /* ------------------------------------------------------------
     3. PLEIOTROPY, PENETRANCE, EXPRESSIVITY & PHENOCOPY (u2-t07)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_pleiotropy_penetrance", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = st.params.mode || "pleiotropy";
    var penPct = st.params.penetrance != null ? Math.round(st.params.penetrance) : 70;

    if (mode === "pleiotropy") {
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("PLEIOTROPY: ONE Single Gene Controls MULTIPLE Unrelated Organs!", w / 2, 26);

      var gx = w * 0.22, gy = h * 0.52;
      env.drawCard(ctx, gx - 88, gy - 44, 176, 88, 14, P.purple, P.text, 2.5);
      ctx.fillStyle = P.textInvert; ctx.font = "700 14px " + P.fontSans;
      ctx.fillText("1 GENE: Dominant W", gx, gy - 8);
      ctx.font = "600 11px " + P.fontMono;
      ctx.fillText("(KIT Gene in White Cats)", gx, gy + 16);

      var effects = [
        { y: 92, col: P.blue, t: "1. Pure White Coat", d: "Blocks melanoblast migration to hair follicles" },
        { y: 196, col: P.teal, t: "2. Blue Iris Eyes", d: "Lack of stromal melanin in the iris" },
        { y: 300, col: P.coral, t: "3. Congenital Deafness!", d: "Degeneration of stria vascularis in inner ear cochlea" }
      ];
      var rx = w * 0.52, rw = w - rx - 24;
      effects.forEach(function (ef) {
        env.drawArrow(ctx, gx + 90, gy, rx - 6, ef.y, ef.col, 3);
        env.drawCard(ctx, rx, ef.y - 34, rw, 68, 10, P.surface2, ef.col, 2);
        ctx.fillStyle = ef.col; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText(ef.t, rx + 14, ef.y - 6);
        ctx.fillStyle = P.text; ctx.font = "500 12px " + P.fontSans;
        ctx.fillText(ef.d, rx + 14, ef.y + 16);
      });
      return {
        readouts: [
          { label: "Concept", value: "Pleiotropy (1 → Many)", tone: "purple" },
          { label: "Cat Example", value: "White + Blue Eyes + Deaf", tone: "accent" },
          { label: "Cattle Example", value: "Dexter Short Legs + Bulldog", tone: "warn" },
          { label: "Sheep Example", value: "Frizzle Feather / Curly Wool", tone: "teal" }
        ],
        insight: "<b>1 Gene → Many Traits:</b> Pleiotropy is also the #1 cause of permanent <b>Genetic Correlations</b> between economic traits in livestock (e.g., Growth hormone gene boosting both height and body weight)!",
        formula: "Pleiotropy = 1 Gene → Multiple Phenotypes   (Opposite of Polygenic = Many Genes → 1 Trait!)"
      };
    }

    if (mode === "penetrance" || mode === "expressivity") {
      var isPen = mode === "penetrance";
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(isPen
        ? "PENETRANCE = % of Identical Genotypes (AA) Showing the Trait (ALL or NONE!)"
        : "EXPRESSIVITY = DEGREE / SEVERITY of the Trait Among Affected Carriers!", 20, 26);

      var showCount = Math.round((penPct / 100) * 10);
      var cols = 5, cw = (w - 40 - 40) / 5, ch = 112;
      var shades = [0.22, 0.35, 0.48, 0.62, 0.78, 0.95, 0.30, 0.55, 0.85, 1.0];
      for (var i = 0; i < 10; i++) {
        var r = Math.floor(i / cols), c = i % cols;
        var x = 20 + c * (cw + 10), y = 48 + r * (ch + 14);
        var active = isPen ? (i < showCount) : true;
        var alpha = isPen ? (active ? 0.9 : 0.08) : shades[i];
        env.drawCard(ctx, x, y, cw, ch, 10, P.surface2, active ? P.blue : P.borderStrong, active ? 2 : 1.2);
        // Animal circle badge
        ctx.save();
        ctx.beginPath(); ctx.arc(x + cw / 2, y + 42, 24, 0, Math.PI * 2);
        ctx.fillStyle = P.coral; ctx.globalAlpha = alpha; ctx.fill();
        ctx.globalAlpha = 1; ctx.strokeStyle = active ? P.coral : P.borderStrong; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
        ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
        ctx.fillText("Animal #" + (i + 1) + " (AA)", x + cw / 2, y + 84);
        ctx.fillStyle = active ? P.coral : P.textMuted; ctx.font = "700 10px " + P.fontSans;
        ctx.fillText(isPen ? (active ? "AFFECTED" : "HIDDEN (Silent)") : ("Severity: " + Math.round(shades[i] * 100) + "%"), x + cw / 2, y + 101);
      }

      env.drawCard(ctx, 20, 304, w - 40, h - 318, 10, P.surface, P.purple, 2);
      ctx.fillStyle = P.purple; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(isPen
        ? "Penetrance = " + showCount + "/10 = " + (showCount * 10) + "%  (" + (showCount === 10 ? "Complete Penetrance" : "Incomplete Penetrance — skipped generations!") + ")"
        : "Variable Expressivity: 100% Penetrant (ALL 10 show spotting), yet severity ranges from 22% pale to 100% heavy (e.g., Holstein white spotting)!", 34, 336);

      return {
        readouts: [
          { label: "Concept", value: isPen ? "Penetrance (Yes/No %)" : "Expressivity (Severity)", tone: "accent" },
          { label: "All 10 Genotypes", value: "Identical (AA)", tone: "teal" },
          { label: "Phenotypic Pattern", value: isPen ? showCount + " of 10 Affected" : "Mild → Severe Gradient", tone: "purple" }
        ],
        insight: "<b>Never Confuse These Two Again:</b> <b>Penetrance</b> is a <i>Population %</i> ('DOES the animal show it? Yes/No'), whereas <b>Expressivity</b> is <i>Individual Degree</i> ('HOW STRONGLY does it show it? Mild/Moderate/Severe' — e.g., Holstein piebald spotting)!",
        formula: "Penetrance (%) = (Affected Carriers / Total Carriers) × 100   |   Expressivity = Mild → Severe range"
      };
    }

    // mode === "phenocopy"
    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("PHENOCOPY: Environment Mimics a Genetic Trait (NOT Inherited!)", w / 2, 26);

    var mw = w * 0.44;
    env.drawCard(ctx, 20, 50, mw, 224, 12, P.blueLight, P.blue, 2.2);
    ctx.fillStyle = P.blue; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("TRUE GENETIC DEFECT", 20 + mw / 2, 80);
    env.drawBadge(ctx, 20 + mw / 2, 110, "Mutant Gene (aa)", P.blue, P.textInvert, "center");
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
    env.wrapText(ctx, "e.g., Genetic Congenital Blindness or Hereditary Creeper Fowl (Cp/+). Passed to offspring according to Mendelian laws!", 20 + mw / 2, 146, mw - 28, 18, 4);
    env.drawBadge(ctx, 20 + mw / 2, 246, "HERITABLE ✓", P.blue, P.textInvert, "center");

    env.drawBadge(ctx, w / 2, 152, "LOOK IDENTICAL!", P.coral, P.textInvert, "center");

    env.drawCard(ctx, w - 20 - mw, 50, mw, 224, 12, P.amberLight, P.coral, 2.2);
    ctx.fillStyle = P.coral; ctx.font = "700 14px " + P.fontSans;
    ctx.fillText("PHENOCOPY (Environmental Mimic)", w - 20 - mw / 2, 80);
    env.drawBadge(ctx, w - 20 - mw / 2, 110, "Normal Gene (AA) + Env Trigger", P.coral, P.textInvert, "center");
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
    env.wrapText(ctx, "e.g., Maternal Vitamin A Deficiency → Blind Calves, or Insulin/Thalidomide → Micromelia mimicking Creeper fowl! Offspring are NORMAL!", w - 20 - mw / 2, 146, mw - 28, 18, 4);
    env.drawBadge(ctx, w - 20 - mw / 2, 246, "NOT HERITABLE ✕", P.danger, P.textInvert, "center");

    env.drawCard(ctx, 20, 294, w - 40, h - 308, 10, P.surface, P.sage, 2);
    ctx.fillStyle = P.sage; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("Clinical Tip: Test-mating proves a Phenocopy — its offspring DO NOT inherit the defect!", w / 2, 330);

    return {
      readouts: [
        { label: "Phenocopy Cause", value: "Environment (Diet/Drug/Virus)", tone: "warn" },
        { label: "Underlying Genotype", value: "Completely Normal!", tone: "ok" },
        { label: "Transmitted to Offspring?", value: "NEVER (Non-Heritable)", tone: "danger" }
      ],
      insight: "<b>Classic Vet Phenocopy Examples:</b> Maternal <b>Vitamin A deficiency</b> causes congenital blindness in calves (mimics hereditary blindness); <b>Insulin injection</b> into chick embryos causes rumplessness mimicking genetic rumplessness!",
      formula: "Phenocopy = Normal Genotype + Environmental Insult → Mimics Mutant Phenotype (Non-Heritable)"
    };
  });

  /* ------------------------------------------------------------
     4. MULTIPLE ALLELES & LIVESTOCK BLOOD GROUPS / NI (u2-t08)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_multiple_alleles", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = st.params.mode || "rabbit";

    if (mode === "rabbit") {
      var a1 = st.params.a1 || "C", a2 = st.params.a2 || "c";
      var order = ["C", "cch", "ch", "c"];
      var meta = {
        C:   { lbl: "C (Full Agouti)", rank: 0, coat: "Dark Brown-Grey Agouti", col: P.amber, bg: P.amberLight, desc: "Full tyrosinase enzyme — completely dominant over all 3 lower alleles!" },
        cch: { lbl: "cᶜʰ (Chinchilla)", rank: 1, coat: "Silver-Grey Chinchilla", col: P.textMuted, bg: P.bgAlt, desc: "Partial pigment (blocks yellow) — dominant over Himalayan & Albino!" },
        ch:  { lbl: "cʰ (Himalayan)", rank: 2, coat: "White Body + Black Ears/Nose/Feet!", col: P.purple, bg: P.purpleLight, desc: "Heat-sensitive tyrosinase! Pigment forms ONLY on cool extremities (<33°C)!" },
        c:   { lbl: "c (Albino)", rank: 3, coat: "Pure White + Pink Eyes", col: P.coral, bg: P.surface, desc: "Zero tyrosinase enzyme — recessive to all other alleles (only cc is Albino)!" }
      };
      var dom = meta[a1].rank <= meta[a2].rank ? meta[a1] : meta[a2];

      // Top Dominance Ladder
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Multiple Alleles at ONE Locus (4 Alleles → 10 Possible Genotypes): C > cᶜʰ > cʰ > c", 20, 24);

      var lw = (w - 40 - 48) / 4;
      order.forEach(function (k, i) {
        var x = 20 + i * (lw + 16), m = meta[k];
        var used = (k === a1 || k === a2);
        env.drawCard(ctx, x, 38, lw, 64, 10, used ? m.bg : P.surface2, used ? m.col : P.border, used ? 2.5 : 1);
        ctx.fillStyle = m.col; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(m.lbl, x + lw / 2, 64);
        ctx.fillStyle = P.textMuted; ctx.font = "600 10px " + P.fontMono;
        ctx.fillText("Rank #" + (i + 1), x + lw / 2, 86);
        if (i < 3) {
          ctx.fillStyle = P.text; ctx.font = "700 16px " + P.fontMono;
          ctx.fillText(">", x + lw + 8, 74);
        }
      });

      // Result Rabbit Card
      env.drawCard(ctx, 20, 122, w - 40, h - 138, 12, dom.bg, dom.col, 2.5);
      env.drawBadge(ctx, 38, 150, "DIPLOID GENOTYPE: " + a1 + " / " + a2 + " (Max 2 Alleles Per Animal!)", dom.col, P.textInvert, "left");
      ctx.fillStyle = P.text; ctx.font = "700 22px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Resulting Coat: " + dom.coat, 38, 198);
      ctx.fillStyle = P.text; ctx.font = "600 13px " + P.fontSans;
      env.wrapText(ctx, dom.desc, 38, 232, w - 76, 20, 2);
      ctx.fillStyle = P.blue; ctx.font = "700 12px " + P.fontMono;
      ctx.fillText("Genotype Formula: n(n+1)/2 = 4(5)/2 = 10 genotypes!  |  Cattle B-Blood System has >600 alleles!", 38, 298);

      return {
        readouts: [
          { label: "Alleles in Population", value: "4 (C, cᶜʰ, cʰ, c)", tone: "accent" },
          { label: "Alleles per Rabbit", value: "Always 2 (" + a1 + "/" + a2 + ")", tone: "teal" },
          { label: "Possible Genotypes", value: "n(n+1)/2 = 10", tone: "purple" },
          { label: "Phenotype", value: dom.coat.split(" ")[0] + " " + (dom.coat.split(" ")[1] || ""), tone: "ok" }
        ],
        insight: "<b>Key Rule of Multiple Alleles:</b> A population can carry dozens or hundreds of alleles at one locus (e.g., <b>Cattle B-blood group > 600 alleles</b>, <b>ABO = 3 alleles</b>), but any single diploid animal can carry <b>AT MOST 2 alleles</b>!",
        formula: "Possible Diploid Genotypes = n(n + 1) / 2   |   Homozygotes = n   |   Heterozygotes = n(n − 1) / 2"
      };
    }

    // mode === "blood": Livestock Blood Groups & Neonatal Isoerythrolysis (NI)
    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Veterinary Blood Groups & Neonatal Isoerythrolysis (NI) in Foals!", 20, 24);

    var steps = [
      { t: "1. Mating (Aa− Mare × Aa+ Stallion)", d: "Foal inherits Stallion's Aa+ RBC antigen.", col: P.blue },
      { t: "2. Sensitization of Mare", d: "Previous foaling/leakage exposes Mare → makes Anti-Aa IgG antibodies!", col: P.amberFill },
      { t: "3. Colostrum Ingestion!", d: "Epitheliochorial placenta blocks IgG in utero — Foal born HEALTHY, then drinks colostrum!", col: P.purple },
      { t: "4. Acute Hemolysis (12–48h)", d: "Absorbed maternal Anti-Aa lyses foal RBCs → Jaundice, Hemoglobinuria, Collapse!", col: P.danger }
    ];
    var sw = (w - 40 - 30) / 4;
    steps.forEach(function (sp, i) {
      var x = 20 + i * (sw + 10);
      env.drawCard(ctx, x, 42, sw, 152, 10, P.surface2, sp.col, 2);
      ctx.fillStyle = sp.col; ctx.font = "700 11px " + P.fontSans; ctx.textAlign = "left";
      env.wrapText(ctx, sp.t, x + 10, 64, sw - 20, 15, 2);
      ctx.fillStyle = P.text; ctx.font = "500 11px " + P.fontSans;
      env.wrapText(ctx, sp.d, x + 10, 104, sw - 20, 16, 4);
      if (i < 3) env.drawArrow(ctx, x + sw + 1, 118, x + sw + 9, 118, sp.col, 2.5, 6);
    });

    // Species Blood Group Table card
    env.drawCard(ctx, 20, 212, w - 40, h - 228, 12, P.surface, P.teal, 2);
    ctx.fillStyle = P.teal; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("High-Yield Farm Animal Blood Group Systems (VCI Exam Must-Know)", 34, 238);
    var spRows = [
      "• Cattle (11 systems): B-system (>600 alleles — highest polymorphism!), J-system (soluble plasma antigen, like human Lewis!)",
      "• Horse (7 systems): Aa & Qa cause >90% of Neonatal Isoerythrolysis (NI) in foals!",
      "• Dog (DEA): DEA 1.1+ = Universal Recipient; DEA 1.1− = Universal Donor!  |  Cat (AB): Type B cats have strong natural Anti-A!"
    ];
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
    spRows.forEach(function (sr, i) { env.wrapText(ctx, sr, 34, 264 + i * 36, w - 68, 16, 2); });

    return {
      readouts: [
        { label: "Cattle Most Polymorphic", value: "B-System (>600 alleles)", tone: "accent" },
        { label: "Foal NI Culprits", value: "Aa & Qa Antigens", tone: "danger" },
        { label: "Dog Universal Donor", value: "DEA 1.1 Negative", tone: "ok" },
        { label: "Why Foal Born Healthy?", value: "Antibodies via Colostrum!", tone: "purple" }
      ],
      insight: "<b>Clinical Pearl:</b> Because horses have an <b>epitheliochorial placenta</b>, antibodies NEVER cross into the fetus — the foal is born 100% healthy and only develops fatal hemolytic jaundice <i>after nursing colostrum</i>! Prevention: Muzzle foal for 24h & feed safe donor colostrum!",
      formula: "Cattle: 11 Systems (B, J)  |  Horse: 7 Systems (Aa, Qa → NI)  |  Dog: DEA 1.1  |  Cat: A, B, AB"
    };
  });

  /* ------------------------------------------------------------
     5. SEX DETERMINATION, CALICO BARR BODY & FREEMARTIN (u2-t09)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_sex_determination", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = st.params.mode || "xx_zz";

    if (mode === "xx_zz") {
      var mw = (w - 52) / 2;
      // Left: Mammals XX / XY
      env.drawCard(ctx, 20, 26, mw, h - 46, 12, P.blueLight, P.blue, 2.2);
      ctx.fillStyle = P.blue; ctx.font = "700 15px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("MAMMALS (Cattle, Horse, Dog)", 20 + mw / 2, 54);
      env.drawBadge(ctx, 20 + mw / 2, 82, "MALE IS HETEROGAMETIC (XY)", P.blue, P.textInvert, "center");
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontMono;
      ctx.fillText("♀ XX  ×  ♂ XY", 20 + mw / 2, 122);
      ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontSans;
      ctx.fillText("Ovum: 100% X   |   Sperm: 50% X · 50% Y", 20 + mw / 2, 150);
      env.drawCard(ctx, 36, 174, mw - 32, 92, 10, P.surface, P.blue, 1.5);
      ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontSans;
      ctx.fillText("SRY Gene (on Y Chromosome)", 20 + mw / 2, 198);
      ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
      env.wrapText(ctx, "Triggers Testis-Determining Factor (TDF) → Testes → Testosterone + AMH → Male phenotype! Sperm decides calf sex!", 20 + mw / 2, 222, mw - 52, 17, 3);
      env.drawBadge(ctx, 20 + mw / 2, 296, "50% XX (♀) : 50% XY (♂)", P.sage, P.textInvert, "center");

      // Right: Poultry ZZ / ZW
      var rx = w - 20 - mw;
      env.drawCard(ctx, rx, 26, mw, h - 46, 12, P.amberLight, P.coral, 2.2);
      ctx.fillStyle = P.coral; ctx.font = "700 15px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("BIRDS & POULTRY (Chicken 2n=78)", rx + mw / 2, 54);
      env.drawBadge(ctx, rx + mw / 2, 82, "FEMALE IS HETEROGAMETIC (ZW!)", P.coral, P.textInvert, "center");
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontMono;
      ctx.fillText("♂ ZZ  ×  ♀ ZW", rx + mw / 2, 122);
      ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontSans;
      ctx.fillText("Sperm: 100% Z   |   Ovum: 50% Z · 50% W", rx + mw / 2, 150);
      env.drawCard(ctx, rx + 16, 174, mw - 32, 92, 10, P.surface, P.coral, 1.5);
      ctx.fillStyle = P.coral; ctx.font = "700 13px " + P.fontSans;
      ctx.fillText("DMRT1 Dosage (on Z Chromosome)", rx + mw / 2, 198);
      ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
      env.wrapText(ctx, "2 doses of Z (ZZ) = Rooster! 1 dose (ZW) = Hen! Because the HEN produces Z and W ova, the MOTHER determines chick sex!", rx + mw / 2, 222, mw - 52, 17, 3);
      env.drawBadge(ctx, rx + mw / 2, 296, "50% ZZ (♂) : 50% ZW (♀)", P.purple, P.textInvert, "center");

      return {
        readouts: [
          { label: "Mammal Sex Decider", value: "Father (X vs Y Sperm)", tone: "accent" },
          { label: "Poultry Sex Decider", value: "Mother (Z vs W Ovum!)", tone: "danger" },
          { label: "Mammal Master Gene", value: "SRY on Y-Chr", tone: "teal" },
          { label: "Avian Master Gene", value: "DMRT1 (Z Dosage)", tone: "purple" }
        ],
        insight: "<b>#1 Board Question:</b> In Mammals (XX/XY), the <b>SIRE</b> determines offspring sex. In Poultry/Birds (ZZ/ZW), the <b>HEN (Female)</b> is heterogametic (ZW) and determines chick sex!",
        formula: "Mammals: XX♀ / XY♂ (SRY)   |   Poultry: ZZ♂ / ZW♀ (DMRT1)   |   Bees: Haplo-Diploidy (n♂ / 2n♀)"
      };
    }

    if (mode === "calico") {
      var karyo = st.params.karyo || "XX";
      var barr = karyo === "XX" ? 1 : (karyo === "XY" ? 0 : (karyo === "XXY" ? 1 : 0));
      var patches = st.custom.patches || [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0];

      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Lyon's Hypothesis (X-Inactivation): Click Any Coat Patch to Flip Active X!", 20, 24);

      // 4x4 Interactive Calico Cat Coat Mosaic Grid
      var gx = 24, gy = 46, gw = w * 0.44, gh = 248, cw = gw / 4, ch = gh / 4;
      for (var i = 0; i < 16; i++) {
        var r = Math.floor(i / 4), c = i % 4;
        var x = gx + c * cw, y = gy + r * ch;
        var isOrange = karyo === "XY" ? true : (karyo === "XO" ? false : patches[i] === 1);
        ctx.fillStyle = isOrange ? P.amberFill : P.text;
        ctx.fillRect(x + 2, y + 2, cw - 4, ch - 4);
        ctx.fillStyle = P.textInvert; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "center";
        ctx.fillText(isOrange ? "Xᴼ on" : "Xᴮ on", x + cw / 2, y + ch / 2 + 4);
        (function (idx) {
          env.addHit({ x: x, y: y, w: cw, h: ch, onClick: function (s) {
            var arr = (s.custom.patches || patches).slice();
            arr[idx] = arr[idx] ? 0 : 1;
            s.custom.patches = arr;
          }});
        })(i);
      }

      // Right: Barr Body Cell Diagram
      var rx = gx + gw + 24, rw = w - rx - 20;
      env.drawCard(ctx, rx, gy, rw, gh, 12, P.surface2, P.purple, 2);
      ctx.fillStyle = P.purple; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Nucleus & Barr Body Count", rx + rw / 2, gy + 28);
      ctx.beginPath(); ctx.arc(rx + rw / 2, gy + 106, 48, 0, Math.PI * 2);
      ctx.fillStyle = P.surface; ctx.fill(); ctx.strokeStyle = P.purple; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontMono;
      ctx.fillText(karyo, rx + rw / 2, gy + 110);
      if (barr > 0) {
        // Dark Barr Body dot on nuclear rim!
        ctx.beginPath(); ctx.arc(rx + rw / 2 + 36, gy + 82, 10, 0, Math.PI * 2);
        ctx.fillStyle = P.coral; ctx.fill();
        env.drawBadge(ctx, rx + rw / 2, gy + 174, "1 BARR BODY (Inactive X)!", P.coral, P.textInvert, "center");
      } else {
        env.drawBadge(ctx, rx + rw / 2, gy + 174, "0 BARR BODIES!", P.textMuted, P.textInvert, "center");
      }
      ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
      var msg = karyo === "XX" ? "Normal Female (XᴼXᴮ): Random inactivation creates Orange + Black Calico mosaic!"
        : (karyo === "XY" ? "Normal Male (XᴼY): Only 1 X → Solid Orange OR Solid Black (NEVER Calico)!"
        : "Klinefelter Tomcat (XᴼXᴮY): Rare CALICO MALE — sterile because of extra X!");
      env.wrapText(ctx, msg, rx + rw / 2, gy + 204, rw - 24, 17, 3);

      return {
        readouts: [
          { label: "Karyotype", value: karyo, tone: "accent" },
          { label: "Barr Bodies (N_X − 1)", value: String(barr), tone: "purple" },
          { label: "Coat Pattern", value: karyo === "XY" ? "Solid (1 Color)" : "Calico Mosaic!", tone: "teal" },
          { label: "Calico Male?", value: "XXY (Klinefelter, Sterile!)", tone: "danger" }
        ],
        insight: "<b>Dosage Compensation (Mary Lyon, 1961):</b> One X chromosome randomly condenses into an inactive dark <b>Barr Body</b> early in female embryos, equalizing X-gene dosage with XY males! Formula: <b>Barr Bodies = Number of X − 1</b>.",
        formula: "Barr Bodies = N_X − 1   |   XX = 1 Barr · XY = 0 · XO (Turner) = 0 · XXY (Calico Tomcat) = 1"
      };
    }

    // mode === "freemartin"
    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("BOVINE FREEMARTINISM: Placental Vascular Anastomosis in Heterosexual Twins!", w / 2, 26);

    var lx = w * 0.23, rx2 = w * 0.77, cy = 152;
    env.drawCard(ctx, lx - 105, cy - 64, 210, 128, 14, P.blueLight, P.blue, 2.5);
    ctx.fillStyle = P.blue; ctx.font = "700 14px " + P.fontSans; ctx.fillText("BULL TWIN (XY)", lx, cy - 32);
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
    env.wrapText(ctx, "Testes develop EARLIER → secretes AMH (Anti-Müllerian Hormone) + Testosterone + XY stem cells!", lx, cy - 4, 186, 17, 3);

    env.drawArrow(ctx, lx + 108, cy - 12, rx2 - 108, cy - 12, P.danger, 4, 11);
    env.drawArrow(ctx, lx + 108, cy + 16, rx2 - 108, cy + 16, P.purple, 3, 9);
    env.drawBadge(ctx, w / 2, cy - 34, "FUSED CHORIONIC VESSELS", P.danger, P.textInvert, "center");
    env.drawBadge(ctx, w / 2, cy + 38, "AMH + XY Blood Cells!", P.purple, P.textInvert, "center");

    env.drawCard(ctx, rx2 - 105, cy - 64, 210, 128, 14, P.dangerSoft, P.danger, 2.5);
    ctx.fillStyle = P.danger; ctx.font = "700 14px " + P.fontSans; ctx.fillText("HEIFER TWIN (FREEMARTIN)", rx2, cy - 32);
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
    env.wrapText(ctx, "92% STERILE! AMH destroys Müllerian ducts (blind short vagina, no cervix/uterus); XX/XY blood chimera!", rx2, cy - 4, 186, 17, 3);

    env.drawCard(ctx, 22, 246, w - 44, h - 262, 12, P.surface, P.teal, 2);
    ctx.fillStyle = P.teal; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Clinical Diagnosis: Blood Lymphocyte Karyotyping shows XX/XY Chimerism + SRY PCR Positive in a Female Calf!", 38, 282);
    ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontSans;
    ctx.fillText("Occurs in ~92% of bovine heterosexual twins (rare in sheep/goats/horses because chorions rarely fuse).", 38, 312);

    return {
      readouts: [
        { label: "Sterility Rate", value: "~92% of ♂+♀ Twins", tone: "danger" },
        { label: "Primary Hormone", value: "AMH (from Bull Twin)", tone: "purple" },
        { label: "Blood Karyotype", value: "XX / XY Chimera", tone: "accent" },
        { label: "Gold Test", value: "SRY PCR / Karyotype", tone: "ok" }
      ],
      insight: "<b>VCI Clinical Classic:</b> A Freemartin is a sterile masculinized heifer born co-twin to a bull calf. Because chorionic blood vessels fuse around Day 30 of gestation, <b>AMH</b> suppresses her ovaries/uterus and she becomes an <b>XX/XY blood chimera</b>!",
      formula: "Freemartin = XX/XY Blood Chimera + AMH Suppression of Müllerian Ducts (~92% Sterile in Cattle)"
    };
  });

  /* ------------------------------------------------------------
     6. SEX-LINKED vs SEX-INFLUENCED vs SEX-LIMITED (u2-t10)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_sex_traits", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = st.params.mode || "influenced";

    if (mode === "linked") {
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("SEX-LINKED (Z-LINKED) CRISS-CROSS AUTOSEXING IN POULTRY!", w / 2, 24);

      env.drawCard(ctx, 28, 46, w * 0.40, 74, 10, P.amberLight, P.coral, 2);
      ctx.fillStyle = P.coral; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Barred Plymouth Rock HEN (♀)", 28 + w * 0.20, 72);
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontMono; ctx.fillText("Zᴮ W  (Barred Dominant)", 28 + w * 0.20, 98);

      env.drawCard(ctx, w - 28 - w * 0.40, 46, w * 0.40, 74, 10, P.blueLight, P.blue, 2);
      ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontSans; ctx.fillText("Non-Barred RIR ROOSTER (♂)", w - 28 - w * 0.20, 72);
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontMono; ctx.fillText("Zᵇ Zᵇ  (Solid Recessive)", w - 28 - w * 0.20, 98);

      // Criss-cross X arrows!
      var lx = 28 + w * 0.20, rx = w - 28 - w * 0.20;
      env.drawArrow(ctx, lx + 20, 124, rx - 20, 214, P.coral, 3.5);
      env.drawArrow(ctx, rx - 20, 124, lx + 20, 214, P.blue, 3.5);
      env.drawBadge(ctx, w / 2, 168, "CRISS-CROSS! Mother → Sons · Father → Daughters", P.purple, P.textInvert, "center");

      env.drawCard(ctx, 28, 218, w * 0.40, 92, 10, P.surface2, P.blue, 2.2);
      ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontSans; ctx.fillText("ALL F1 DAUGHTERS (Zᵇ W)", lx, 246);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.fillText("SOLID BLACK (Like Father!)", lx, 270);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("No white head spot at hatch!", lx, 292);

      env.drawCard(ctx, w - 28 - w * 0.40, 218, w * 0.40, 92, 10, P.okSoft, P.sage, 2.2);
      ctx.fillStyle = P.sage; ctx.font = "700 13px " + P.fontSans; ctx.fillText("ALL F1 SONS (Zᴮ Zᵇ)", rx, 246);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.fillText("BARRED (Like Mother!)", rx, 270);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.fillText("White spot on head → Instant Day-1 Sexing!", rx, 292);

      return {
        readouts: [
          { label: "Gene Location", value: "Sex Chromosome (X or Z)", tone: "accent" },
          { label: "Hallmark Pattern", value: "Criss-Cross Inheritance!", tone: "purple" },
          { label: "Commercial Use", value: "Autosexing Day-Old Chicks", tone: "ok" }
        ],
        insight: "<b>Criss-Cross Autosexing Magic:</b> Crossing a Barred Hen (`ZᴮW`) × Non-Barred Rooster (`ZᵇZᵇ`) gives <b>100% Barred Sons</b> (white head dot) and <b>100% Solid Black Daughters</b> — hatcheries sex 1,000 chicks/hour at Day 1 with zero vent-sexing!",
        formula: "Sex-Linked = Gene ON X/Z   |   ZᴮW (♀) × ZᵇZᵇ (♂) → ZᴮZᵇ (Barred ♂) + ZᵇW (Black ♀)"
      };
    }

    if (mode === "influenced") {
      var sex = st.params.sex || "male";
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("SEX-INFLUENCED TRAIT: Autosomal Gene Whose DOMINANCE FLIPS With Sex Hormones!", w / 2, 26);

      var rows = [
        { g: "HH", m: "HORNED", f: "HORNED", same: true },
        { g: "Hh  ★ (Heterozygote Flips!)", m: "HORNED (H Dominant!)", f: "POLLED (H Recessive!)", same: false },
        { g: "hh", m: "POLLED", f: "POLLED", same: true }
      ];
      rows.forEach(function (rw, i) {
        var ry = 54 + i * 86;
        var hl = !rw.same;
        env.drawCard(ctx, 24, ry, w - 48, 72, 12, hl ? (sex === "male" ? P.blueLight : P.amberLight) : P.surface2, hl ? (sex === "male" ? P.blue : P.coral) : P.border, hl ? 2.5 : 1.2);
        ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontMono; ctx.textAlign = "left";
        ctx.fillText(rw.g, 40, ry + 42);

        // Male badge
        var mAct = hl && sex === "male";
        env.drawBadge(ctx, w * 0.58, ry + 36, "♂ Ram: " + rw.m, mAct ? P.blue : P.bgAlt, mAct ? P.textInvert : P.text, "center");
        // Female badge
        var fAct = hl && sex === "female";
        env.drawBadge(ctx, w * 0.84, ry + 36, "♀ Ewe: " + rw.f, fAct ? P.coral : P.bgAlt, fAct ? P.textInvert : P.text, "center");
      });

      env.drawCard(ctx, 24, 318, w - 48, h - 332, 10, P.surface, P.purple, 2);
      ctx.fillStyle = P.purple; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText(sex === "male"
        ? "ACTIVE: Testosterone makes 'H' DOMINANT → Heterozygote Hh Ram grows HORNS! (Also Mahogany Ayrshire Coat & Human Baldness)"
        : "ACTIVE: Estrogen makes 'H' RECESSIVE → Same Heterozygote Hh Ewe stays POLLED!", w / 2, 348);

      return {
        readouts: [
          { label: "Gene Location", value: "AUTOSOME (Not X/Y!)", tone: "accent" },
          { label: "Key Genotype", value: "Heterozygote (Hh) Flips!", tone: "danger" },
          { label: "Hh in Male (♂)", value: "HORNED (Testosterone)", tone: "teal" },
          { label: "Hh in Female (♀)", value: "POLLED (Estrogen)", tone: "purple" }
        ],
        insight: "<b>Classic Exam Example (Dorset × Suffolk Sheep Horns):</b> The gene is on an <b>AUTOSOME</b>, NOT a sex chromosome! Both sexes can be horned (`HH`) or polled (`hh`), but in heterozygotes (`Hh`), testosterone makes `H` dominant in rams and recessive in ewes!",
        formula: "Sex-Influenced = Autosomal · Expressed in BOTH sexes · Heterozygote (Hh) flips dominance by hormone!"
      };
    }

    // mode === "limited"
    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("SEX-LIMITED TRAIT: Autosomal Genes Carried by BOTH Sexes, Expressed in ONLY ONE!", w / 2, 26);

    env.drawCard(ctx, 26, 56, w * 0.42, 180, 12, P.blueLight, P.blue, 2.2);
    ctx.fillStyle = P.blue; ctx.font = "700 14px " + P.fontSans; ctx.fillText("ELITE SAHIWAL BULL (♂)", 26 + w * 0.21, 86);
    env.drawBadge(ctx, 26 + w * 0.21, 118, "Genotype: High-Milk M⁺M⁺", P.blue, P.textInvert, "center");
    ctx.fillStyle = P.danger; ctx.font = "700 16px " + P.fontMono; ctx.fillText("Milk Yield = 0 L (LOCKED!)", 26 + w * 0.21, 162);
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
    env.wrapText(ctx, "Lacks mammary anatomy & lactation hormones — yet transmits 50% of elite milk alleles to every daughter!", 26 + w * 0.21, 192, w * 0.36, 17, 2);

    env.drawArrow(ctx, 26 + w * 0.42 + 6, 146, w - 26 - w * 0.42 - 6, 146, P.sage, 4);
    env.drawBadge(ctx, w / 2, 118, "Transmits M⁺ via Sperm!", P.sage, P.textInvert, "center");

    var rx3 = w - 26 - w * 0.42;
    env.drawCard(ctx, rx3, 56, w * 0.42, 180, 12, P.okSoft, P.sage, 2.2);
    ctx.fillStyle = P.sage; ctx.font = "700 14px " + P.fontSans; ctx.fillText("HIS DAUGHTERS (♀)", rx3 + w * 0.21, 86);
    env.drawBadge(ctx, rx3 + w * 0.21, 118, "Inherit Elite M⁺ Alleles!", P.sage, P.textInvert, "center");
    ctx.fillStyle = P.sage; ctx.font = "700 16px " + P.fontMono; ctx.fillText("Milk Yield = 3,600 L (UNLOCKED!)", rx3 + w * 0.21, 162);
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
    env.wrapText(ctx, "Also: Egg production in hens (roosters carry egg genes!), Litter size in sows, Semen quality in bulls!", rx3 + w * 0.21, 192, w * 0.36, 17, 2);

    env.drawCard(ctx, 26, 262, w - 52, h - 278, 10, P.surface, P.purple, 2);
    ctx.fillStyle = P.purple; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("Breeding Consequence: Because bulls don't express milk yield, we MUST use Progeny Testing / Genomic Selection!", w / 2, 302);

    return {
      readouts: [
        { label: "Gene Location", value: "AUTOSOME (Zero Penetrance in 1 sex)", tone: "accent" },
        { label: "Female-Limited", value: "Milk Yield · Egg Prod · Litter Size", tone: "ok" },
        { label: "Male-Limited", value: "Semen Quality · Cock Feathering", tone: "purple" }
      ],
      insight: "<b>Instant 3-Way Distinction:</b> <b>Sex-Linked</b> = on X/Z chromosome (criss-cross!) · <b>Sex-Influenced</b> = Autosomal, BOTH sexes express, Hh flips · <b>Sex-Limited</b> = Autosomal, ONLY ONE sex expresses (e.g., Milk, Eggs)!",
      formula: "Sex-Linked (X/Z)  ≠  Sex-Influenced (Autosomal, Hh Flips)  ≠  Sex-Limited (Autosomal, 1 Sex Only)"
    };
  });

  /* ------------------------------------------------------------
     7. INTERACTIVE 3-POINT CHROMOSOME LINKAGE MAP BUILDER (u2-t11, p2-t03)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_linkage_map", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var dAB = st.params.dAB != null ? st.params.dAB : 12; // cM (1..35)
    var dBC = st.params.dBC != null ? st.params.dBC : 18; // cM (1..35)
    var coc = st.params.coc != null ? st.params.coc : 0.7; // Coincidence (0..1)
    var phase = st.params.phase || "coupling";

    var pAB = dAB / 100, pBC = dBC / 100;
    var dcoExp = pAB * pBC;
    var dcoObs = dcoExp * coc;
    var sco1 = Math.max(0, pAB - dcoObs);
    var sco2 = Math.max(0, pBC - dcoObs);
    var par = Math.max(0, 1 - sco1 - sco2 - dcoObs);
    var interf = 1 - coc;
    var N = 1000;

    // Top Visual Chromosome Bar with Loci A — B — C
    var padX = 48, cy = 76, span = w - padX * 2;
    var maxMap = 75;
    var xA = padX + 20;
    var xB = xA + (dAB / maxMap) * (span - 40);
    var xC = xB + (dBC / maxMap) * (span - 40);

    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("3-Point Testcross Chromosome Map (1% Recombination = 1 centiMorgan / Map Unit)", 22, 24);

    // Upper & lower homolog bars
    ctx.lineCap = "round"; ctx.lineWidth = 10;
    ctx.strokeStyle = P.blue; ctx.beginPath(); ctx.moveTo(padX, cy - 14); ctx.lineTo(w - padX, cy - 14); ctx.stroke();
    ctx.strokeStyle = P.coral; ctx.beginPath(); ctx.moveTo(padX, cy + 14); ctx.lineTo(w - padX, cy + 14); ctx.stroke();

    var topL = phase === "coupling" ? ["A", "B", "C"] : ["A", "b", "C"];
    var botL = phase === "coupling" ? ["a", "b", "c"] : ["a", "B", "c"];
    [[xA, 0], [xB, 1], [xC, 2]].forEach(function (pt) {
      ctx.beginPath(); ctx.arc(pt[0], cy - 14, 9, 0, Math.PI * 2); ctx.fillStyle = P.surface; ctx.fill(); ctx.strokeStyle = P.blue; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(pt[0], cy + 14, 9, 0, Math.PI * 2); ctx.fillStyle = P.surface; ctx.fill(); ctx.strokeStyle = P.coral; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = P.blue; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center"; ctx.fillText(topL[pt[1]], pt[0], cy - 28);
      ctx.fillStyle = P.coral; ctx.fillText(botL[pt[1]], pt[0], cy + 40);
    });

    // Distance brackets
    env.drawBadge(ctx, (xA + xB) / 2, cy - 42, dAB + " cM", P.blue, P.textInvert, "center");
    env.drawBadge(ctx, (xB + xC) / 2, cy - 42, dBC + " cM", P.teal, P.textInvert, "center");

    // 4 Progeny Class Bars (Parental >> SCO1, SCO2 >> DCO!)
    var classes = [
      { lbl: "Parental (Non-CO)", sub: topL.join("") + " & " + botL.join(""), n: Math.round(par * N), pct: par * 100, col: P.blue },
      { lbl: "Single CO (A–B)", sub: "Region I Crossover", n: Math.round(sco1 * N), pct: sco1 * 100, col: P.teal },
      { lbl: "Single CO (B–C)", sub: "Region II Crossover", n: Math.round(sco2 * N), pct: sco2 * 100, col: P.purple },
      { lbl: "Double CO (RAREST!)", sub: "Flips MIDDLE gene B!", n: Math.round(dcoObs * N), pct: dcoObs * 100, col: P.coral }
    ];
    var pad = { l: 56, r: 24, t: 150, b: 64 };
    env.drawAxes(ctx, pad, w, h, P, "Testcross Progeny Classes (Total N = 1,000 Offspring)", "Progeny %");
    var pw = w - pad.l - pad.r, ph = h - pad.t - pad.b, bw = Math.min(110, (pw / 4) * 0.62);
    classes.forEach(function (cl, idx) {
      var bx = pad.l + ((idx + 0.5) / 4) * pw;
      var bh = Math.max(8, (cl.pct / 100) * ph * 1.05);
      ctx.fillStyle = cl.col; env.roundRect(ctx, bx - bw / 2, h - pad.b - bh, bw, bh, 6); ctx.fill();
      ctx.fillStyle = cl.col; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText(cl.n + " (" + cl.pct.toFixed(1) + "%)", bx, h - pad.b - bh - 8);
      ctx.fillStyle = P.text; ctx.font = "700 11px " + P.fontSans;
      ctx.fillText(cl.lbl, bx, h - pad.b + 18);
      ctx.fillStyle = P.textMuted; ctx.font = "600 10px " + P.fontMono;
      ctx.fillText(cl.sub, bx, h - pad.b + 34);
    });

    return {
      readouts: [
        { label: "Gene Order", value: "A —(" + dAB + " cM)— B —(" + dBC + " cM)— C", tone: "accent" },
        { label: "Total Map Length", value: (dAB + dBC) + " cM", tone: "teal" },
        { label: "Coincidence (COC)", value: coc.toFixed(2), tone: "purple" },
        { label: "Interference (1−COC)", value: (interf * 100).toFixed(0) + "%", tone: interf > 0.3 ? "warn" : "ok" }
      ],
      insight: "<b>3-Point Testcross Shortcut (Never Miss a Numerical!):</b> (1) <b>LARGEST pair = Parental</b>; (2) <b>SMALLEST pair = Double Crossovers (DCO)</b> — whichever gene flipped between Parental and DCO is the <b>MIDDLE GENE (B)</b>! (3) Distance A–B = `(SCO₁ + DCO) / N × 100` (max RF = 50%)!",
      formula: "RF% = [(SCO + DCO) / N] × 100 (cM)   |   COC = Obs DCO / Exp DCO   |   Interference I = 1 − COC"
    };
  });

  /* ------------------------------------------------------------
     8. LIVE DNA → mRNA → AMINO ACID RIBBON MUTATOR (u2-t12)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_codon_mutator", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mut = st.params.mutation || "missense";

    var modes = {
      none:       { lbl: "Wild-Type (Normal β-Globin)", dna: "TAC-CTC-CTC-GTC-ATT", mrna: ["AUG", "GAG", "GAG", "CAG", "UAA"], aa: ["Met", "Glu", "Glu", "Gln", "STOP"], hi: -1, col: P.sage,
        desc: "Normal reading frame: every 3 bases (1 codon) codes for the exact amino acid until the terminal STOP codon (UAA)." },
      silent:     { lbl: "Silent Mutation (GAA/GAG Degeneracy)", dna: "TAC-CTC-CTT-GTC-ATT", mrna: ["AUG", "GAG", "GAA", "CAG", "UAA"], aa: ["Met", "Glu", "Glu ✓", "Gln", "STOP"], hi: 2, col: P.teal,
        desc: "3rd wobble base changes (GAG → GAA), yet BOTH code for Glutamic acid (Glu)! Zero change in protein function." },
      missense:   { lbl: "Missense Mutation (Sickle Cell Glu → Val!)", dna: "TAC-CAC-CTC-GTC-ATT", mrna: ["AUG", "GUG", "GAG", "CAG", "UAA"], aa: ["Met", "VAL!", "Glu", "Gln", "STOP"], hi: 1, col: P.amberFill,
        desc: "Single base substitution (GAG → GUG) swaps hydrophilic Glu for hydrophobic Val — altering protein folding (e.g., BLAD Asp128Gly)!" },
      nonsense:   { lbl: "Nonsense Mutation (Premature STOP!)", dna: "TAC-CTC-CTC-ATC-ATT", mrna: ["AUG", "GAG", "GAG", "UAG", "UAA"], aa: ["Met", "Glu", "Glu", "STOP!", "—CUT—"], hi: 3, col: P.danger,
        desc: "Point mutation turns Gln codon (CAG) into premature STOP codon (UAG)! Polypeptide is truncated and usually non-functional!" },
      frameshift: { lbl: "Frameshift (+1 Base Insertion Shifts ALL Codons!)", dna: "TAC-GCT-CCT-CGT-CAT", mrna: ["AUG", "CGA", "GGA", "GCA", "GUA"], aa: ["Met", "Arg!", "Gly!", "Ala!", "Val!"], hi: 1, col: P.purple,
        desc: "Inserting 1 base (+G) NOT in a multiple of 3 shifts EVERY downstream triplet — scrambling the entire protein into gibberish!" }
    };
    var cur = modes[mut] || modes.missense;

    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText(cur.lbl, 20, 26);

    var nCod = 5, padX = 24, gap = 12, cw = (w - padX * 2 - gap * 4) / nCod;
    var dnaArr = cur.dna.split("-");

    // Row labels
    ctx.fillStyle = P.textMuted; ctx.font = "700 11px " + P.fontMono;
    ctx.fillText("1. DNA Template (3'→5')", padX, 52);
    ctx.fillText("2. mRNA Codons (5'→3')", padX, 134);
    ctx.fillText("3. Polypeptide Amino Acid Chain", padX, 224);

    for (var i = 0; i < nCod; i++) {
      var x = padX + i * (cw + gap);
      var isHi = (mut === "frameshift" ? i >= 1 : i === cur.hi);
      var boxCol = isHi ? cur.col : P.blue;

      // DNA triplet box
      env.drawCard(ctx, x, 60, cw, 44, 8, isHi ? P.dangerSoft : P.blueLight, boxCol, isHi ? 2.5 : 1.5);
      ctx.fillStyle = boxCol; ctx.font = "700 15px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText(dnaArr[i], x + cw / 2, 88);

      env.drawArrow(ctx, x + cw / 2, 106, x + cw / 2, 140, boxCol, 2, 6);

      // mRNA codon box
      env.drawCard(ctx, x, 144, cw, 44, 8, isHi ? P.amberLight : P.tealLight, isHi ? cur.col : P.teal, isHi ? 2.5 : 1.5);
      ctx.fillStyle = isHi ? cur.col : P.teal; ctx.font = "700 15px " + P.fontMono;
      ctx.fillText(cur.mrna[i], x + cw / 2, 172);

      env.drawArrow(ctx, x + cw / 2, 190, x + cw / 2, 228, isHi ? cur.col : P.purple, 2, 6);

      // Amino acid bead
      var isCut = cur.aa[i] === "—CUT—";
      var isStop = cur.aa[i].indexOf("STOP") >= 0;
      var beadCol = isCut ? P.bgAlt : (isStop ? P.danger : (isHi ? cur.col : P.sage));
      env.drawCard(ctx, x + 4, 234, cw - 8, 46, 23, isHi || isStop ? beadCol : P.okSoft, beadCol, 2.2);
      ctx.fillStyle = (isHi || isStop) && !isCut ? P.textInvert : (isCut ? P.textFaint : P.sage);
      ctx.font = "700 13px " + P.fontSans;
      ctx.fillText(cur.aa[i], x + cw / 2, 262);
      if (i < nCod - 1 && !isCut && cur.aa[i + 1] !== "—CUT—") {
        ctx.strokeStyle = P.borderStrong; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x + cw - 4, 257); ctx.lineTo(x + cw + gap + 4, 257); ctx.stroke();
      }
    }

    env.drawCard(ctx, padX, 298, w - padX * 2, h - 312, 10, P.surface, cur.col, 2);
    ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans; ctx.textAlign = "left";
    env.wrapText(ctx, cur.desc, padX + 14, 322, w - padX * 2 - 28, 18, 2);

    return {
      readouts: [
        { label: "Mutation Class", value: mut.toUpperCase(), tone: mut === "none" || mut === "silent" ? "ok" : "danger" },
        { label: "Transition vs Transversion", value: "Pur↔Pur vs Pur↔Pyr", tone: "accent" },
        { label: "3 STOP Codons", value: "UAA · UAG · UGA", tone: "purple" },
        { label: "Start Codon", value: "AUG (Methionine)", tone: "teal" }
      ],
      insight: "<b>Visual Memory Key:</b> <b>Silent</b> = same amino acid · <b>Missense</b> = 1 wrong bead · <b>Nonsense</b> = scissors cut the chain early (UAA/UAG/UGA) · <b>Frameshift</b> = every bead downstream scrambles!",
      formula: "Transition: A↔G or C↔T   |   Transversion: Purine ↔ Pyrimidine   |   Frameshift: Indel ≠ multiple of 3"
    };
  });

  /* ------------------------------------------------------------
     9. CHROMOSOME SURGERY (ROB 1/29) & CYTOGENETICS BANDING (u2-t13, t14, p2-t04)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_aberrations_karyotype", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.defaultMode || "aberrations";

    if (mode === "karyotype") {
      var band = st.params.banding || "G";
      var bInfo = {
        G: { name: "G-Banding (Giemsa + Trypsin)", dark: "AT-rich Heterochromatin (Late replicating)", light: "GC-rich Gene-dense Euchromatin", col: P.blue },
        R: { name: "R-Banding (Reverse Giemsa + Heat)", dark: "GC-rich Gene-dense regions (EXACT reverse of G!)", light: "AT-rich regions", col: P.purple },
        C: { name: "C-Banding (Centromeric Barium Hydroxide)", dark: "Constitutive Heterochromatin at CENTROMERES ONLY!", light: "Rest of chromosome pale", col: P.coral },
        Q: { name: "Q-Banding (Quinacrine Mustard UV)", dark: "Bright Fluorescent AT-rich bands (Y-chr glows!)", light: "Dull GC-rich regions", col: P.teal }
      };
      var bi = bInfo[band] || bInfo.G;

      // Top 5-step Cytogenetics Lab Pipeline
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("5-Step Lymphocyte Karyotyping Protocol (Must-Know Practical Steps!)", 20, 22);
      var pipe = [
        ["1. Heparin Blood", "72h Culture + PHA\n(Mitogen stimulates T-cells)"],
        ["2. Colchicine!", "Arrests spindle at\nMETAPHASE (Max cond.!)"],
        ["3. Hypotonic KCl", "0.075M KCl swells cells\n(Spreads chromosomes!)"],
        ["4. Carnoy Fix", "3:1 Methanol : Acetic\n(Fixes spread on slide)"],
        ["5. " + band + "-Banding", "Stain → Photograph →\nPair by size & centromere"]
      ];
      var pw = (w - 40 - 32) / 5;
      pipe.forEach(function (stx, i) {
        var x = 20 + i * (pw + 8);
        env.drawCard(ctx, x, 34, pw, 76, 8, i === 1 ? P.amberLight : P.surface2, i === 1 ? P.coral : P.blue, i === 1 ? 2 : 1.2);
        ctx.fillStyle = i === 1 ? P.coral : P.blue; ctx.font = "700 11px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(stx[0], x + pw / 2, 54);
        ctx.fillStyle = P.text; ctx.font = "500 10px " + P.fontSans;
        stx[1].split("\n").forEach(function (ln, li) { ctx.fillText(ln, x + pw / 2, 74 + li * 14); });
      });

      // Bottom Live Banded Chromosome Pair + Legend
      var by = 128, bh = h - by - 16;
      env.drawCard(ctx, 20, by, w * 0.38, bh, 12, P.surface2, bi.col, 2);
      var cx = 20 + w * 0.19, cy = by + bh / 2;
      // Draw 2 sister chromatids with real band pattern!
      var bandCols = band === "G" ? [1, 0, 1, 0, 0, 1, 0, 1, 1, 0]
        : (band === "R" ? [0, 1, 0, 1, 1, 0, 1, 0, 0, 1]
        : (band === "C" ? [0, 0, 0, 1, 0, 0, 0, 0, 0, 0] : [1, 0, 1, 0, 0, 1, 0, 1, 1, 0]));
      [-14, 14].forEach(function (dx) {
        for (var k = 0; k < 10; k++) {
          var y0 = by + 24 + k * ((bh - 48) / 10), sh = (bh - 48) / 10 - 1;
          var isCent = k === 3;
          var dark = bandCols[k] === 1;
          ctx.fillStyle = isCent ? P.coral : (dark ? (band === "Q" ? P.amberFill : bi.col) : P.surface);
          env.roundRect(ctx, cx + dx - (isCent ? 6 : 10), y0, isCent ? 12 : 20, sh, 4); ctx.fill();
          ctx.strokeStyle = P.borderStrong; ctx.lineWidth = 1; ctx.stroke();
        }
      });
      ctx.fillStyle = P.coral; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "left";
      ctx.fillText("← Centromere", cx + 30, by + 24 + 3.5 * ((bh - 48) / 10));

      var rx = 34 + w * 0.38, rw = w - rx - 20;
      env.drawCard(ctx, rx, by, rw, bh, 12, P.surface, bi.col, 2);
      env.drawBadge(ctx, rx + 14, by + 26, bi.name, bi.col, P.textInvert, "left");
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Dark / Bright Bands:", rx + 14, by + 64);
      ctx.fillStyle = bi.col; ctx.font = "600 12px " + P.fontSans;
      env.wrapText(ctx, bi.dark, rx + 14, by + 84, rw - 28, 17, 2);
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans;
      ctx.fillText("Light / Pale Bands:", rx + 14, by + 132);
      ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontSans;
      env.wrapText(ctx, bi.light, rx + 14, by + 152, rw - 28, 17, 2);
      ctx.fillStyle = P.sage; ctx.font = "700 11px " + P.fontMono;
      env.wrapText(ctx, "Livestock 2n: Cattle/Goat=60 · Riv.Buff=50 · Sw.Buff=48 · Sheep=54 · Pig/Cat=38 · Horse=64 · Dog/Chik=78", rx + 14, by + 198, rw - 28, 15, 2);

      return {
        readouts: [
          { label: "Mitogen Used", value: "PHA (Phytohemagglutinin)", tone: "accent" },
          { label: "Metaphase Arrest", value: "Colchicine (Blocks spindle)", tone: "danger" },
          { label: "Cell Swelling", value: "0.075M KCl Hypotonic", tone: "teal" },
          { label: "Active Banding", value: band + "-Banding", tone: "purple" }
        ],
        insight: "<b>Exam Practical Gold:</b> Remember the 3 magic reagents in blood karyotyping: <b>PHA</b> makes lymphocytes divide → <b>Colchicine</b> freezes them at Metaphase → <b>Hypotonic KCl (0.075M)</b> swells cells so chromosomes spread cleanly without overlapping!",
        formula: "G-Band = Trypsin+Giemsa (AT dark)   |   R-Band = Reverse (GC dark)   |   C-Band = Centromeres Only!"
      };
    }

    // mode === "aberrations" (u2-t13): Visual Chromosome Surgery & Cattle Rob(1;29)
    var ab = st.params.aberration || "robertsonian";
    var cy2 = h * 0.54;
    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";

    if (ab === "robertsonian") {
      ctx.fillText("CATTLE ROBERTSONIAN 1/29 TRANSLOCATION (Centric Fusion: 2n = 60 → 59!)", 20, 26);
      // Left: Two Acrocentric Chromosomes (Chr 1 + Chr 29)
      env.drawCard(ctx, 20, 44, w * 0.36, 240, 12, P.surface2, P.blue, 2);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("BEFORE: 2 Acrocentrics (2n = 60)", 20 + w * 0.18, 68);
      // Chr 1
      ctx.fillStyle = P.blue; env.roundRect(ctx, 20 + w * 0.10 - 12, 108, 24, 146, 10); ctx.fill();
      ctx.beginPath(); ctx.arc(20 + w * 0.10, 106, 10, 0, Math.PI * 2); ctx.fillStyle = P.coral; ctx.fill();
      ctx.fillStyle = P.textInvert; ctx.font = "700 11px " + P.fontMono; ctx.fillText("Chr 1", 20 + w * 0.10, 184);
      // Chr 29
      ctx.fillStyle = P.teal; env.roundRect(ctx, 20 + w * 0.26 - 12, 148, 24, 96, 10); ctx.fill();
      ctx.beginPath(); ctx.arc(20 + w * 0.26, 146, 10, 0, Math.PI * 2); ctx.fillStyle = P.coral; ctx.fill();
      ctx.fillStyle = P.textInvert; ctx.fillText("29", 20 + w * 0.26, 198);

      env.drawArrow(ctx, 24 + w * 0.36, 164, w * 0.48, 164, P.coral, 4);
      env.drawBadge(ctx, 24 + w * 0.41, 136, "CENTRIC FUSION!", P.coral, P.textInvert, "center");

      // Right: One Giant Submetacentric + Tiny Lost Fragment!
      var rx2 = w * 0.50, rw2 = w - rx2 - 20;
      env.drawCard(ctx, rx2, 44, rw2, 240, 12, P.amberLight, P.coral, 2.2);
      ctx.fillStyle = P.coral; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("AFTER: 1 Giant Submetacentric (2n = 59!)", rx2 + rw2 / 2, 68);
      var fcx = rx2 + rw2 * 0.35;
      // Short arm (Chr 29) + Centromere + Long arm (Chr 1)
      ctx.fillStyle = P.teal; env.roundRect(ctx, fcx - 13, 84, 26, 70, 10); ctx.fill();
      ctx.beginPath(); ctx.arc(fcx, 156, 11, 0, Math.PI * 2); ctx.fillStyle = P.coral; ctx.fill();
      ctx.fillStyle = P.blue; env.roundRect(ctx, fcx - 13, 168, 26, 100, 10); ctx.fill();
      ctx.fillStyle = P.textInvert; ctx.font = "700 11px " + P.fontMono;
      ctx.fillText("29", fcx, 122); ctx.fillText("Chr 1", fcx, 224);

      // Tiny lost p-arms fragment
      ctx.fillStyle = P.textMuted; ctx.font = "700 11px " + P.fontSans; ctx.textAlign = "left";
      env.wrapText(ctx, "• Tiny p-arms LOST (no essential genes → carrier bull looks 100% NORMAL!)\n• BUT trivalent segregation causes ~5–10% unbalanced aneuploid gametes → Embryonic Death / Subfertility!", rx2 + rw2 * 0.50, 104, rw2 * 0.46, 17, 8);

      env.drawCard(ctx, 20, 300, w - 40, h - 314, 10, P.surface, P.blue, 2);
      ctx.fillStyle = P.blue; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Same Mechanism Explains Evolution: River Buffalo (2n=50) vs Swamp Buffalo (2n=48) & Sheep (2n=54) vs Goat (2n=60)!", w / 2, 332);
    } else {
      var map = {
        deletion:      { title: "DELETION (Loss of Segment C → Causes Pseudodominance!)", segs: ["A", "B", "D", "E"], cols: [P.blue, P.teal, P.amberFill, P.coral], note: "Missing segment C exposes recessive allele 'c' on the normal homolog (Pseudodominance)! Paired homolog forms a Deletion Loop." },
        duplication:   { title: "DUPLICATION (Segment C Repeated Twice — Gene Dosage ↑)", segs: ["A", "B", "C", "C", "D", "E"], cols: [P.blue, P.teal, P.purple, P.purple, P.amberFill, P.coral], note: "Caused by unequal crossing-over (e.g., Bar-eye Drosophila; EDN3 duplication causes Kadaknath black fibromelanosis!)." },
        inversion:     { title: "INVERSION (B–C–D Flipped 180° → D–C–B · Crossover Suppressor!)", segs: ["A", "D", "C", "B", "E"], cols: [P.blue, P.amberFill, P.purple, P.teal, P.coral], note: "Paracentric (excludes centromere → dicentric bridge + acentric fragment) vs Pericentric (includes centromere → alters arm ratio!)." },
        translocation: { title: "RECIPROCAL TRANSLOCATION (Non-Homologs Swap Tips → Quadrivalent Cross!)", segs: ["A", "B", "C", "X", "Y"], cols: [P.blue, P.teal, P.purple, P.coral, P.coral], note: "Heterozygotes form a classic '+' Cross-Shaped Quadrivalent at Pachytene; ~50% gametes are unbalanced (semi-sterility)." },
        trisomy:       { title: "NUMERICAL ANEUPLOIDY: TRISOMY (2n + 1 via Nondisjunction!)", segs: ["Copy 1", "Copy 2", "EXTRA +1"], cols: [P.blue, P.blue, P.danger], note: "Failure of chromosomes to separate at Anaphase I/II yields n+1 gamete → 2n+1 Zygote (e.g., XXY Klinefelter, Bovine Trisomy 17/18 lethal!)." }
      };
      var m = map[ab] || map.deletion;
      ctx.fillText(m.title, 20, 26);

      function drawBar(y, lbl, segs, cols) {
        ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText(lbl, 24, y - 10);
        var bw = (w - 48) / segs.length;
        segs.forEach(function (sg, i) {
          env.drawCard(ctx, 24 + i * bw + 3, y, bw - 6, 46, 8, cols[i], P.surface, 2);
          ctx.fillStyle = P.textInvert; ctx.font = "700 14px " + P.fontMono; ctx.textAlign = "center";
          ctx.fillText(sg, 24 + i * bw + bw / 2, y + 29);
        });
      }
      drawBar(74, "Normal Reference Chromosome (5 Segments):", ["A", "B", "C", "D", "E"], [P.blue, P.teal, P.purple, P.amberFill, P.coral]);
      env.drawArrow(ctx, w / 2, 130, w / 2, 168, P.coral, 3.5);
      drawBar(188, "Aberrant Chromosome (" + ab.toUpperCase() + "):", m.segs, m.cols);

      env.drawCard(ctx, 24, 264, w - 48, h - 280, 12, P.surface2, P.purple, 2);
      ctx.fillStyle = P.text; ctx.font = "600 13px " + P.fontSans; ctx.textAlign = "left";
      env.wrapText(ctx, m.note, 38, 294, w - 76, 20, 3);
    }

    return {
      readouts: [
        { label: "Aberration Type", value: ab.toUpperCase(), tone: "danger" },
        { label: "Class", value: ab === "trisomy" ? "Numerical (Aneuploidy)" : "Structural", tone: "accent" },
        { label: "Cattle Rob(1;29)", value: "2n = 59 (Subfertile)", tone: "warn" }
      ],
      insight: "<b>VCI Cytogenetics Favorite:</b> <b>Robertsonian 1/29 Translocation</b> (Gustavsson, 1964) is the #1 chromosomal abnormality screened in AI dairy bulls worldwide — drops cattle `2n = 60 → 59` and lowers herd fertility by 5–10%!",
      formula: "Euploidy: n, 2n, 3n, 4n   |   Aneuploidy: 2n−1 (Monosomy), 2n+1 (Trisomy)   |   Rob(1;29): 2n = 59"
    };
  });

  /* ------------------------------------------------------------
     10. MITOCHONDRIAL INHERITANCE & REPLICATION / CENTRAL DOGMA (u2-t15, t17)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_mtdna_central_dogma", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.defaultMode || "mtdna";

    if (mode === "mtdna") {
      var cross = st.params.cross || "aff_mom";
      var affMom = cross === "aff_mom";
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Extra-Chromosomal (Mitochondrial) Inheritance: ONLY the Ovum Donates Cytoplasm!", 20, 24);

      // Left: Fertilization Scene (Giant Ovum with circular mtDNA vs Tiny Sperm head ONLY)
      var ox = w * 0.24, oy = 148;
      ctx.beginPath(); ctx.arc(ox, oy, 74, 0, Math.PI * 2);
      ctx.fillStyle = affMom ? P.dangerSoft : P.okSoft; ctx.fill();
      ctx.strokeStyle = affMom ? P.danger : P.sage; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.arc(ox, oy, 22, 0, Math.PI * 2); ctx.fillStyle = P.blueLight; ctx.fill(); ctx.strokeStyle = P.blue; ctx.stroke();
      ctx.fillStyle = P.blue; ctx.font = "700 10px " + P.fontMono; ctx.textAlign = "center"; ctx.fillText("Nucleus", ox, oy + 4);
      // Circular mtDNA rings inside ovum cytoplasm
      [[-42, -32], [40, -34], [-44, 34], [42, 32], [0, -48]].forEach(function (mp) {
        ctx.beginPath(); ctx.arc(ox + mp[0], oy + mp[1], 10, 0, Math.PI * 2);
        ctx.strokeStyle = affMom ? P.danger : P.sage; ctx.lineWidth = 3; ctx.stroke();
      });
      ctx.fillStyle = P.text; ctx.font = "700 11px " + P.fontSans;
      ctx.fillText(affMom ? "AFFECTED OVUM (Mutant mtDNA ○)" : "HEALTHY OVUM (Normal mtDNA ○)", ox, oy + 92);

      // Sperm hitting ovum (leaves tail/mitochondria OUTSIDE!)
      var spx = w * 0.45;
      env.drawArrow(ctx, spx + 42, oy, ox + 78, oy, P.blue, 3);
      ctx.beginPath(); ctx.arc(spx + 48, oy, 11, 0, Math.PI * 2); ctx.fillStyle = P.blue; ctx.fill();
      ctx.strokeStyle = P.textMuted; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(spx + 59, oy); ctx.quadraticCurveTo(spx + 78, oy - 12, spx + 92, oy + 4); ctx.stroke();
      env.drawBadge(ctx, spx + 56, oy - 32, "SPERM: Nucleus ONLY!", P.blue, P.textInvert, "center");
      ctx.fillStyle = P.textMuted; ctx.font = "600 10px " + P.fontSans;
      ctx.fillText("(Tail mtDNA degraded!)", spx + 56, oy + 26);

      // Right: Offspring Pedigree Outcome
      var rx = w * 0.62, rw = w - rx - 20;
      env.drawCard(ctx, rx, 46, rw, 210, 12, P.surface2, affMom ? P.danger : P.sage, 2.2);
      ctx.fillStyle = affMom ? P.danger : P.sage; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText(affMom ? "AFFECTED ♀ × Normal ♂" : "Normal ♀ × AFFECTED ♂", rx + rw / 2, 74);
      env.drawBadge(ctx, rx + rw / 2, 112, affMom ? "100% OFFSPRING AFFECTED!" : "0% OFFSPRING AFFECTED!", affMom ? P.danger : P.sage, P.textInvert, "center");
      // 4 Offspring circles/squares
      for (var k = 0; k < 4; k++) {
        var kx = rx + ((k + 0.5) / 4) * rw;
        ctx.beginPath(); ctx.arc(kx, 164, 16, 0, Math.PI * 2);
        ctx.fillStyle = affMom ? P.danger : P.sage; ctx.fill();
        ctx.fillStyle = P.textInvert; ctx.font = "700 11px " + P.fontSans;
        ctx.fillText(k % 2 === 0 ? "♂" : "♀", kx, 168);
      }
      ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
      env.wrapText(ctx, affMom ? "Both Sons AND Daughters inherit mutant circular mtDNA from Mother!" : "Fathers NEVER pass mtDNA — Reciprocal crosses give TOTALLY different results!", rx + rw / 2, 206, rw - 24, 16, 2);

      // Bottom Mule vs Hinny strip
      env.drawCard(ctx, 20, 274, w - 40, h - 290, 10, P.surface, P.purple, 2);
      ctx.fillStyle = P.purple; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Classic Reciprocal Cross Proof: Mule (Jack Donkey ♂ × Mare ♀) vs Hinny (Stallion ♂ × Jenny ♀) — different size/vigor due to Maternal Effect & mtDNA!", 34, 304);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono;
      ctx.fillText("mtDNA Facts: Circular · Double-Stranded · ~16.5 kb · No histones · High mutation rate (ideal for breed phylogeny!)", 34, 328);

      return {
        readouts: [
          { label: "mtDNA Shape", value: "Circular dsDNA (~16.5 kb)", tone: "accent" },
          { label: "Inheritance Mode", value: "100% Maternal (Ovum)", tone: "purple" },
          { label: "Affected ♀ → Kids", value: "100% Affected", tone: "danger" },
          { label: "Affected ♂ → Kids", value: "0% Affected!", tone: "ok" }
        ],
        insight: "<b>Why Reciprocal Crosses Differ:</b> In Mendelian nuclear genes, `A×B` and `B×A` give the same result. In <b>Maternal / mtDNA inheritance</b>, ONLY the female transmits mitochondria (`Affected ♀ → 100%`, `Affected ♂ → 0%`)!",
        formula: "mtDNA = Circular (~16.5 kb, Maternal)   |   Mule (Jack × Mare) ≠ Hinny (Stallion × Jenny)"
      };
    }

    // mode === "dogma" (u2-t17): Replication Fork vs Central Dogma Assembly Line
    var sub = st.params.sub || "fork";
    if (sub === "fork") {
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Semi-Conservative DNA Replication Fork (Meselson & Stahl, 1958)", 20, 24);

      var fx = w * 0.34, fy = 174;
      // Unwound parent duplex on left -> fork at fx -> two separated template strands on right
      ctx.lineWidth = 8; ctx.lineCap = "round";
      ctx.strokeStyle = P.blue; ctx.beginPath(); ctx.moveTo(32, fy - 14); ctx.lineTo(fx, fy - 14); ctx.lineTo(w - 40, 74); ctx.stroke();
      ctx.strokeStyle = P.blue; ctx.beginPath(); ctx.moveTo(32, fy + 14); ctx.lineTo(fx, fy + 14); ctx.lineTo(w - 40, 274); ctx.stroke();

      // Helicase triangle at fork
      ctx.beginPath(); ctx.moveTo(fx - 14, fy); ctx.lineTo(fx + 22, fy - 24); ctx.lineTo(fx + 22, fy + 24); ctx.closePath();
      ctx.fillStyle = P.amberFill; ctx.fill(); ctx.strokeStyle = P.text; ctx.lineWidth = 2; ctx.stroke();
      env.drawBadge(ctx, fx, fy + 44, "HELICASE (Unzips H-bonds!)", P.amberFill, P.textInvert, "center");

      // Leading Strand (Continuous 5'->3' INTO fork!)
      env.drawArrow(ctx, w - 58, 96, fx + 34, fy - 22, P.sage, 6, 12);
      env.drawBadge(ctx, w * 0.68, 86, "LEADING STRAND: Continuous 5'→3' (DNA Pol III)", P.sage, P.textInvert, "center");

      // Lagging Strand (Discontinuous Okazaki Fragments AWAY from fork!)
      var segs = [[fx + 42, fy + 24, fx + 128, fy + 46], [fx + 146, fy + 50, fx + 232, fy + 72], [fx + 250, fy + 76, w - 56, 252]];
      segs.forEach(function (sg) { env.drawArrow(ctx, sg[0], sg[1], sg[2], sg[3], P.coral, 5, 10); });
      env.drawBadge(ctx, w * 0.68, 258, "LAGGING STRAND: Okazaki Fragments (Joined by DNA LIGASE!)", P.coral, P.textInvert, "center");

      env.drawCard(ctx, 20, 304, w - 40, h - 318, 10, P.surface, P.purple, 2);
      ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Why Lagging Needs Okazaki Fragments: DNA Polymerase III can ONLY add nucleotides in the 5' → 3' direction!", 34, 336);
    } else {
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Central Dogma & Eukaryotic Split Gene Splicing (Exons Kept · Introns Cut!)", 20, 24);

      var steps = [
        { x: 20, w: w * 0.21, col: P.blue, bg: P.blueLight, t: "1. DNA Gene", s: "Exon 1 | Intron | Exon 2\n(Nucleus)" },
        { x: 20 + w * 0.24, w: w * 0.22, col: P.teal, bg: P.tealLight, t: "2. Pre-mRNA", s: "RNA Pol II transcribes\n5' Cap + 3' Poly-A tail" },
        { x: 20 + w * 0.49, w: w * 0.22, col: P.purple, bg: P.purpleLight, t: "3. Splicing!", s: "Spliceosome CUTS Introns\n& joins Exon 1 + Exon 2!" },
        { x: 20 + w * 0.74, w: w * 0.22, col: P.sage, bg: P.okSoft, t: "4. Protein!", s: "Ribosome reads codons\n(tRNA anticodons → AA)" }
      ];
      steps.forEach(function (sp, i) {
        env.drawCard(ctx, sp.x, 54, sp.w, 168, 12, sp.bg, sp.col, 2.2);
        ctx.fillStyle = sp.col; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(sp.t, sp.x + sp.w / 2, 84);
        ctx.fillStyle = P.text; ctx.font = "600 11px " + P.fontSans;
        sp.s.split("\n").forEach(function (ln, li) { ctx.fillText(ln, sp.x + sp.w / 2, 120 + li * 22); });
        if (i < 3) env.drawArrow(ctx, sp.x + sp.w + 2, 138, steps[i + 1].x - 4, 138, sp.col, 3, 7);
      });

      env.drawCard(ctx, 20, 244, w - 40, h - 260, 12, P.surface, P.purple, 2);
      ctx.fillStyle = P.purple; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Modern Gene Units (Benzer):  CISTRON (Function)  ·  RECON (Recombination)  ·  MUTON (Mutation)", 34, 276);
      ctx.fillStyle = P.text; ctx.font = "600 12px " + P.fontSans;
      ctx.fillText("Memory Trick: EXons = EXpressed (leave nucleus!)  |  INtrons = INtervening junk cut out INside the nucleus!", 34, 306);
    }

    return {
      readouts: [
        { label: "Replication Mode", value: "Semi-Conservative", tone: "accent" },
        { label: "Polymerase Rule", value: "Strictly 5' → 3' ONLY!", tone: "danger" },
        { label: "Lagging Sealer", value: "DNA Ligase (Okazaki)", tone: "teal" },
        { label: "Exons vs Introns", value: "EXons EXpressed!", tone: "purple" }
      ],
      insight: "<b>Two Guaranteed Exam Questions:</b> (1) Both Leading and Lagging strands are synthesized strictly <b>5' → 3'</b>; (2) <b>DNA Ligase</b> seals Okazaki fragments; (3) <b>EXons</b> are expressed while <b>INtrons</b> are spliced out!",
      formula: "DNA →(Transcription: RNA Pol)→ mRNA →(Translation: Ribosome)→ Protein   |   Reverse: Retrovirus RT"
    };
  });

  /* ------------------------------------------------------------
     11. INTERACTIVE 20-COW GENE POOL COUNTER & HWE PARABOLA (u2-t19, t20, p2-t05)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_gene_pool_hwe", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    // 20 cows: 0 = AA, 1 = Aa, 2 = aa
    if (!st.custom.herd) {
      var pInit = st.params.p0 != null ? st.params.p0 : 0.6;
      var nAA = Math.round(20 * pInit * pInit);
      var nAa = Math.round(20 * 2 * pInit * (1 - pInit));
      var naa = Math.max(0, 20 - nAA - nAa);
      var arr = [];
      for (var i = 0; i < nAA; i++) arr.push(0);
      for (var j = 0; j < nAa; j++) arr.push(1);
      for (var k = 0; k < naa; k++) arr.push(2);
      st.custom.herd = arr.slice(0, 20);
    }
    var herd = st.custom.herd;
    var D = 0, H = 0, R = 0;
    herd.forEach(function (g) { if (g === 0) D++; else if (g === 1) H++; else R++; });
    var N = herd.length;
    var p = (2 * D + H) / (2 * N);
    var q = 1 - p;

    // Left: Clickable 20-Cow Herd Grid
    var gx = 20, gy = 40, gw = w * 0.48, gh = 224;
    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Click Any Cow to Flip AA → Aa → aa (N = 20 Cows = 40 Alleles!)", gx, 24);
    env.drawCard(ctx, gx, gy, gw, gh, 12, P.surface2, P.borderStrong, 1.5);

    var cols = 5, rows = 4, cw = (gw - 20) / cols, ch = (gh - 20) / rows;
    var gLabels = ["AA", "Aa", "aa"], gCols = [P.blue, P.purple, P.coral];
    herd.forEach(function (g, idx) {
      var r = Math.floor(idx / cols), c = idx % cols;
      var x = gx + 10 + c * cw + 3, y = gy + 10 + r * ch + 3;
      env.drawCard(ctx, x, y, cw - 6, ch - 6, 8, gCols[g], P.surface, 1.5);
      ctx.fillStyle = P.textInvert; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText(gLabels[g], x + (cw - 6) / 2, y + (ch - 6) / 2 + 5);
      env.addHit({ x: x, y: y, w: cw - 6, h: ch - 6, onClick: function (s) {
        s.custom.herd[idx] = (s.custom.herd[idx] + 1) % 3;
        s.params.p0 = Math.round(((2 * s.custom.herd.filter(function (v) { return v === 0; }).length + s.custom.herd.filter(function (v) { return v === 1; }).length) / 40) * 20) / 20;
      }});
    });

    // Gene Pool Bucket below herd
    env.drawCard(ctx, gx, gy + gh + 12, gw, h - (gy + gh + 26), 10, P.surface, P.blue, 2);
    ctx.fillStyle = P.blue; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "left";
    ctx.fillText("Allele A Pool: 2(" + D + ") + " + H + " = " + (2 * D + H) + "/40  →  p = " + p.toFixed(3), gx + 12, gy + gh + 38);
    ctx.fillStyle = P.coral;
    ctx.fillText("Allele a Pool: 2(" + R + ") + " + H + " = " + (2 * R + H) + "/40  →  q = " + q.toFixed(3), gx + 12, gy + gh + 62);

    // Right: Iconic HWE Parabola (p², 2pq, q² vs p!)
    var rx = gx + gw + 18, pad = { l: rx + 36, r: 20, t: 48, b: 50 };
    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("HWE Parabola: 2pq ALWAYS Peaks at 50% (p=0.5)!", rx, 24);

    env.drawAxes(ctx, pad, w, h, P, "Allele Frequency p (0 → 1)", "Genotype Freq");
    function sx(pv) { return pad.l + pv * (w - pad.l - pad.r); }
    function sy(fv) { return h - pad.b - fv * (h - pad.t - pad.b); }

    function plotCurve(fn, col) {
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
      for (var t = 0; t <= 50; t++) {
        var pv = t / 50;
        if (t === 0) ctx.moveTo(sx(pv), sy(fn(pv))); else ctx.lineTo(sx(pv), sy(fn(pv)));
      }
      ctx.stroke();
    }
    plotCurve(function (pv) { return pv * pv; }, P.blue);
    plotCurve(function (pv) { return 2 * pv * (1 - pv); }, P.purple);
    plotCurve(function (pv) { return (1 - pv) * (1 - pv); }, P.coral);

    // Vertical line at current p
    ctx.strokeStyle = P.text; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(sx(p), pad.t); ctx.lineTo(sx(p), h - pad.b); ctx.stroke(); ctx.setLineDash([]);
    [[p * p, P.blue], [2 * p * q, P.purple], [q * q, P.coral]].forEach(function (pt) {
      ctx.beginPath(); ctx.arc(sx(p), sy(pt[0]), 6, 0, Math.PI * 2); ctx.fillStyle = pt[1]; ctx.fill();
    });
    env.drawBadge(ctx, sx(0.5), sy(0.5) - 18, "MAX 2pq = 0.50!", P.purple, P.textInvert, "center");

    return {
      readouts: [
        { label: "Herd Counts (AA/Aa/aa)", value: D + " / " + H + " / " + R, tone: "accent" },
        { label: "Gene Freq (p / q)", value: p.toFixed(2) + " / " + q.toFixed(2), tone: "teal" },
        { label: "HWE Expected (p²/2pq/q²)", value: (p * p * 100).toFixed(0) + "% / " + (2 * p * q * 100).toFixed(0) + "% / " + (q * q * 100).toFixed(0) + "%", tone: "purple" }
      ],
      insight: "<b>Click cows on the left!</b> Notice that an <i>Individual</i> has a fixed genotype (`AA`), while a <i>Population</i> has a <b>Gene Pool</b> of `2N` alleles! On the right parabola, heterozygotes (<b>2pq</b>) can NEVER exceed <b>50% (0.50)</b> under random mating — peaking right at `p = q = 0.5`!",
      formula: "p = (2D + H) / 2N = P + ½H   |   q = 1 − p   |   Max Heterozygotes (2pq) = 0.50 at p = q = 0.5"
    };
  });

  /* ------------------------------------------------------------
     12. QUANTITATIVE GENETICS: BV SCALE, h² REGRESSION & MULTI-LACTATION r (u2-t24, t27, t28)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u2_quant_bv_h2_r", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.defaultMode || "bv_scale";

    if (mode === "bv_scale") {
      var a = 10, d = st.params.d != null ? st.params.d : 6;
      var p = st.params.p != null ? st.params.p : 0.6;
      var q = 1 - p;
      var M = a * (p - q) + 2 * p * q * d;
      var alpha = a + d * (q - p);
      var a1 = q * alpha, a2 = -p * alpha;
      var bvAA = 2 * a1, bvAa = a1 + a2, bvaa = 2 * a2;

      // Top Falconer Genetic Scale (-a, 0, +a, d)
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Falconer's Single-Locus Quantitative Scale (−a, d, +a) & Population Mean (M)", 22, 24);

      var lx = 64, rx = w - 64, ly = 104;
      ctx.strokeStyle = P.borderStrong; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ly); ctx.stroke();
      function sx(v) { return lx + ((v + 15) / 30) * (rx - lx); }

      [[-a, "aa (−a=" + (-a) + ")", P.coral], [0, "Midpoint (0)", P.textMuted], [d, "Aa (d=+" + d + ")", P.purple], [a, "AA (+a=+" + a + ")", P.blue]].forEach(function (pt) {
        ctx.beginPath(); ctx.arc(sx(pt[0]), ly, 10, 0, Math.PI * 2); ctx.fillStyle = pt[2]; ctx.fill();
        ctx.fillStyle = pt[2]; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
        ctx.fillText(pt[1], sx(pt[0]), pt[0] === d ? ly - 20 : ly + 28);
      });
      // Population Mean M marker
      env.drawArrow(ctx, sx(M), ly - 46, sx(M), ly - 12, P.sage, 3);
      env.drawBadge(ctx, sx(M), ly - 56, "Pop Mean M = " + M.toFixed(1), P.sage, P.textInvert, "center");

      // Bottom: 3 Genotype Breeding Value Bars!
      var cards = [
        { lbl: "Genotype AA", gVal: "+" + a, bv: bvAA, col: P.blue },
        { lbl: "Genotype Aa", gVal: "+" + d, bv: bvAa, col: P.purple },
        { lbl: "Genotype aa", gVal: "-" + a, bv: bvaa, col: P.coral }
      ];
      var cw = (w - 48 - 24) / 3, cy = 166;
      cards.forEach(function (c, i) {
        var x = 24 + i * (cw + 12);
        env.drawCard(ctx, x, cy, cw, 134, 12, P.surface2, c.col, 2);
        ctx.fillStyle = c.col; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(c.lbl, x + cw / 2, cy + 28);
        ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono;
        ctx.fillText("Genotypic Val (G) = " + c.gVal, x + cw / 2, cy + 52);
        ctx.fillStyle = c.col; ctx.font = "700 19px " + P.fontMono;
        ctx.fillText("BV = " + (c.bv >= 0 ? "+" : "") + c.bv.toFixed(2), x + cw / 2, cy + 90);
        ctx.fillStyle = P.textMuted; ctx.font = "600 10px " + P.fontSans;
        ctx.fillText("Transmissible Value (A)", x + cw / 2, cy + 114);
      });

      env.drawCard(ctx, 24, 314, w - 48, h - 328, 10, P.surface, P.teal, 2);
      ctx.fillStyle = P.teal; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText("Gene Substitution α = a + d(q − p) = " + alpha.toFixed(2) + "   |   Notice: Slide p → BV changes even though the cow's DNA didn't!", w / 2, 344);

      return {
        readouts: [
          { label: "Pop Mean (M)", value: M.toFixed(2), tone: "ok" },
          { label: "Gene Substitution (α)", value: alpha.toFixed(2), tone: "accent" },
          { label: "Avg Effect α₁ / α₂", value: "+" + a1.toFixed(2) + " / " + a2.toFixed(2), tone: "purple" },
          { label: "BV of AA (2qα)", value: "+" + bvAA.toFixed(2), tone: "teal" }
        ],
        insight: "<b>#1 Quantitative Genetics Aha Moment:</b> Slide allele frequency <b>p</b> up toward 0.90 — watch an `AA` bull's <b>Breeding Value shrink toward 0</b>! Why? Because Breeding Value is a property of <i>BOTH the animal AND the population it is mated to</i>!",
        formula: "M = a(p−q) + 2pqd   |   α = a + d(q − p)   |   BV(AA) = 2qα,  BV(Aa) = (q−p)α,  BV(aa) = −2pα"
      };
    }

    if (mode === "h2_est") {
      var h2 = st.params.h2 != null ? st.params.h2 : 0.35;
      var estType = st.params.method || "midparent";
      var slope = estType === "midparent" ? h2 : h2 * 0.5;
      var pad = { l: 62, r: 28, t: 46, b: 54 };
      env.drawAxes(ctx, pad, w, h, P, estType === "midparent" ? "Mid-Parent Milk Yield (kg) — Slope b = h²" : "Single Parent (Dam) Milk Yield (kg) — Slope b = ½ h²", "Offspring Yield (kg)");

      function sx(v) { return pad.l + ((v - 2000) / 2600) * (w - pad.l - pad.r); }
      function sy(v) { return h - pad.b - ((v - 2000) / 2600) * (h - pad.t - pad.b); }
      var meanY = 3300;
      var noiseScale = Math.sqrt(Math.max(0.05, 1 - h2)) * 380;

      // Deterministic scatter around regression slope
      for (var i = 0; i < 24; i++) {
        var px = 2250 + (i / 23) * 2100;
        var err = Math.sin(i * 19.3) * noiseScale;
        var py = Math.max(2100, Math.min(4500, meanY + slope * (px - meanY) + err));
        ctx.beginPath(); ctx.arc(sx(px), sy(py), 6, 0, Math.PI * 2);
        ctx.fillStyle = P.teal; ctx.fill(); ctx.strokeStyle = P.surface; ctx.lineWidth = 1.5; ctx.stroke();
      }

      // Regression Line
      var y1 = meanY + slope * (2100 - meanY), y2 = meanY + slope * (4500 - meanY);
      ctx.strokeStyle = P.coral; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(sx(2100), sy(y1)); ctx.lineTo(sx(4500), sy(y2)); ctx.stroke();

      env.drawBadge(ctx, pad.l + 155, pad.t + 20, "Regression Slope b = " + slope.toFixed(3) + "  →  h² = " + h2.toFixed(2), P.coral, P.textInvert, "center");

      return {
        readouts: [
          { label: "True Heritability (h²)", value: h2.toFixed(2), tone: "accent" },
          { label: "Regression Slope (b)", value: slope.toFixed(3), tone: "danger" },
          { label: "Mid-Parent Rule", value: "h² = b_OP (1×)", tone: "ok" },
          { label: "Half-Sib ANOVA Rule", value: "h² = 4t (t = " + (h2 / 4).toFixed(3) + ")", tone: "purple" }
        ],
        insight: "<b>How Breeders Actually Measure h²:</b> Plot Offspring vs Parents! The slope of <b>Offspring on Mid-Parent</b> equals <b>h² directly</b>; the slope on <b>One Parent (Dam/Sire)</b> equals <b>½ h²</b> (so multiply by 2!); and for <b>Paternal Half-Sibs</b> (share 25% genes), <b>h² = 4 × t</b>!",
        formula: "h² = b (Offspring on Mid-Parent)  |  h² = 2·b (One Parent)  |  h² = 4·t (Half-Sibs)  |  Realized h² = R / S"
      };
    }

    // mode === "rep_lact" (u2-t28): Multi-Lactation Cow Consistency Tracker
    var rVal = st.params.r != null ? st.params.r : 0.55;
    var pad = { l: 64, r: 28, t: 48, b: 54 };
    env.drawAxes(ctx, pad, w, h, P, "Consecutive Lactations of the Same 3 Cows (Lactation 1 → 5)", "Milk Yield (kg)");

    function sx(l) { return pad.l + ((l - 1) / 4) * (w - pad.l - pad.r); }
    function sy(v) { return h - pad.b - ((v - 1800) / 3000) * (h - pad.t - pad.b); }

    var cows = [
      { name: "Cow 1 (Elite Perm. Ability)", base: 4000, col: P.blue, wob: [1, -0.8, 0.6, -1.1, 0.4] },
      { name: "Cow 2 (Average)", base: 3300, col: P.teal, wob: [-0.9, 1.1, -0.5, 0.8, -0.6] },
      { name: "Cow 3 (Low Perm. Ability)", base: 2650, col: P.coral, wob: [0.8, -0.6, 1.2, -0.7, 0.9] }
    ];
    var tempNoise = (1 - rVal) * 780;

    cows.forEach(function (cw, ci) {
      ctx.strokeStyle = cw.col; ctx.lineWidth = 3;
      ctx.beginPath();
      for (var l = 1; l <= 5; l++) {
        var yv = Math.max(1900, Math.min(4700, cw.base + cw.wob[l - 1] * tempNoise));
        if (l === 1) ctx.moveTo(sx(l), sy(yv)); else ctx.lineTo(sx(l), sy(yv));
      }
      ctx.stroke();
      for (var l2 = 1; l2 <= 5; l2++) {
        var yv2 = Math.max(1900, Math.min(4700, cw.base + cw.wob[l2 - 1] * tempNoise));
        ctx.beginPath(); ctx.arc(sx(l2), sy(yv2), 6, 0, Math.PI * 2); ctx.fillStyle = cw.col; ctx.fill();
      }
      // Legend item
      ctx.fillStyle = cw.col; ctx.fillRect(pad.l + ci * 185, 14, 12, 12);
      ctx.fillStyle = P.text; ctx.font = "700 11px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(cw.name.split("(")[0].trim(), pad.l + 16 + ci * 185, 24);
    });
    ctx.fillStyle = P.textMuted; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
    for (var tk = 1; tk <= 5; tk++) ctx.fillText("Lact " + tk, sx(tk), h - pad.b + 18);

    return {
      readouts: [
        { label: "Repeatability (r)", value: rVal.toFixed(2), tone: rVal >= 0.45 ? "ok" : "warn" },
        { label: "Temp. Env Noise (1−r)", value: ((1 - rVal) * 100).toFixed(0) + "%", tone: rVal < 0.25 ? "danger" : "teal" },
        { label: "Culling on 1st Lact?", value: rVal >= 0.45 ? "RELIABLE ✓" : "WAIT FOR 2–3 RECS!", tone: rVal >= 0.45 ? "ok" : "danger" },
        { label: "Upper Limit Rule", value: "r ≥ H² ≥ h² ALWAYS", tone: "purple" }
      ],
      insight: rVal >= 0.45
        ? "<b>High Repeatability (r = " + rVal.toFixed(2) + "):</b> The 3 cows stay cleanly separated in rank every single lactation! Culling Cow 3 after her 1st lactation is highly accurate!"
        : "<b>Low Repeatability (r = " + rVal.toFixed(2) + "):</b> Temporary weather/disease noise (V_Et) makes the 3 lines criss-cross wildly! One poor record could be bad luck — wait for multiple records (MPPA) before culling!",
      formula: "r = (V_G + V_Ep) / V_P   |   Because V_Ep ≥ 0, Repeatability (r) is ALWAYS the Upper Limit of Heritability (h²)!"
    };
  });
})();
