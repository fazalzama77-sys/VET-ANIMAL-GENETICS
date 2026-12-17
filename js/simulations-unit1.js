/* ============================================================
   simulations-unit1.js — Dedicated 2-Min Visual Memory Engines
   Unit 1: Biostatistics & Computer Application (+ Practicals)
   100% Offline, Vanilla JS, Token-Driven Palette
   ============================================================ */
(function () {
  "use strict";
  if (!window.simEngine) return;

  /* ------------------------------------------------------------
     1. RAW DATA → FREQUENCY TABLE & STURGES' BINNING (u1-t01, t02, p1-t01)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u1_classification_binning", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var raw = [21, 22, 23, 24, 24, 25, 25, 26, 26, 27, 27, 27, 28, 28, 29, 29, 30, 31, 31, 32, 33, 34, 36, 38];
    var nBins = Math.max(3, Math.min(7, Math.round(st.params.bins != null ? st.params.bins : 5)));
    var clsType = st.params.clsType || "exclusive"; // exclusive (20-24, 24-28) vs inclusive (20-23, 24-27)
    var minV = 20, maxV = 40;
    var width = (maxV - minV) / nBins;
    var sturges = 1 + 3.322 * Math.log(raw.length) / Math.LN10;

    var bins = [];
    for (var i = 0; i < nBins; i++) {
      var lo = minV + i * width, hi = lo + width;
      bins.push({
        lo: lo, hi: hi, mid: (lo + hi) / 2, count: 0,
        lbl: clsType === "exclusive" ? lo.toFixed(0) + "–" + hi.toFixed(0) : lo.toFixed(0) + "–" + (hi - 1).toFixed(0)
      });
    }
    raw.forEach(function (v) {
      var idx = Math.min(nBins - 1, Math.max(0, Math.floor((v - minV) / width)));
      bins[idx].count++;
    });

    var maxC = Math.max.apply(null, bins.map(function (b) { return b.count; })) || 1;
    var pad = { l: 56, r: 24, t: 48, b: 56 };
    env.drawAxes(ctx, pad, w, h, P, "Calf Birth Weight Class Intervals (kg) — " + (clsType === "exclusive" ? "EXCLUSIVE (Upper limit excluded)" : "INCLUSIVE (Both limits included)"), "Frequency (f)");

    var pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
    var bw = pw / nBins;
    bins.forEach(function (b, idx) {
      var bx = pad.l + idx * bw;
      var bh = (b.count / (maxC * 1.18)) * ph;
      ctx.fillStyle = P.blueLight; ctx.strokeStyle = P.blue; ctx.lineWidth = 2;
      ctx.fillRect(bx + 2, h - pad.b - bh, bw - 4, bh);
      ctx.strokeRect(bx + 2, h - pad.b - bh, bw - 4, bh);
      ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText("f = " + b.count, bx + bw / 2, h - pad.b - bh - 8);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontMono;
      ctx.fillText(b.lbl, bx + bw / 2, h - pad.b + 18);
    });

    env.drawBadge(ctx, w - 24, 24, "Sturges' Rule k = 1 + 3.322 log₁₀(24) ≈ " + sturges.toFixed(1) + " → 5–6 classes!", P.teal, P.textInvert, "right");

    var cum = 0;
    var bench = '<table class="sim-table"><thead><tr><th>Class Interval (' + clsType + ')</th><th>Midpoint (X)</th><th>Frequency (f)</th><th>Cum. Freq (cf)</th><th>f × X</th></tr></thead><tbody>' +
      bins.map(function (b) {
        cum += b.count;
        return '<tr><td><b>' + b.lbl + ' kg</b></td><td class="sim-num">' + b.mid.toFixed(1) + '</td><td class="sim-num sim-highlight">' + b.count + '</td><td class="sim-num">' + cum + '</td><td class="sim-num">' + (b.count * b.mid).toFixed(1) + '</td></tr>';
      }).join("") + '</tbody></table>';

    return {
      readouts: [
        { label: "Total Records (N)", value: String(raw.length), tone: "accent" },
        { label: "Sturges' Ideal k", value: sturges.toFixed(2) + " (~5–6)", tone: "ok" },
        { label: "Class Width (h)", value: width.toFixed(1) + " kg", tone: "teal" },
        { label: "Class Method", value: clsType === "exclusive" ? "Exclusive (Continuous)" : "Inclusive (Discrete)", tone: "purple" }
      ],
      bench: bench,
      insight: clsType === "exclusive"
        ? "<b>Exclusive Classes (20–24, 24–28):</b> The upper limit (24) is EXCLUDED from the first class and counted in the next! Standard for <b>continuous traits</b> (birth weight, milk yield)."
        : "<b>Inclusive Classes (20–23, 24–27):</b> BOTH limits belong to that class! Used for <b>discrete counts</b> (litter size, parasites); convert to true boundaries (±0.5) before drawing a Histogram!",
      formula: "Sturges' Rule: k = 1 + 3.322 · log₁₀(N)   |   Class Width = Range / k   |   Midpoint = (L + U) / 2"
    };
  });

  /* ------------------------------------------------------------
     2. PARAMETER vs STATISTIC REPEATED-SAMPLING MACHINE (u1-t03)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u1_parameter_vs_statistic", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    // Fixed 30-cow herd with true μ = 16.0 L
    var herd = [11, 12, 12.5, 13, 13.5, 14, 14, 14.5, 15, 15, 15.5, 15.5, 16, 16, 16, 16, 16.5, 16.5, 17, 17, 17.5, 18, 18, 18.5, 19, 19, 19.5, 20, 20.5, 21];
    var mu = env.math.mean(herd), sigma = env.math.sd(herd, false);

    if (!st.custom.draws) {
      st.custom.draws = [
        { idx: [0, 3, 7, 12, 16, 21, 25, 28] },
        { idx: [1, 5, 9, 13, 14, 18, 22, 26] },
        { idx: [2, 6, 10, 15, 19, 23, 27, 29] }
      ];
    }
    var draws = st.custom.draws;
    var latest = draws[draws.length - 1];
    var latVals = latest.idx.map(function (i) { return herd[i]; });
    var xbar = env.math.mean(latVals), sVal = env.math.sd(latVals, true);

    // Top: Whole Herd Population (N=30, FIXED μ)
    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("POPULATION (All N=30 Cows): True Parameter μ = " + mu.toFixed(2) + " L (FIXED Greek Constant!)", 20, 22);
    env.drawCard(ctx, 20, 32, w - 40, 104, 12, P.blueLight, P.blue, 2);

    var cols = 15, cw = (w - 60) / cols;
    for (var i = 0; i < 30; i++) {
      var r = Math.floor(i / cols), c = i % cols;
      var cx = 30 + c * cw + cw / 2, cy = 60 + r * 44;
      var inSamp = latest.idx.indexOf(i) >= 0;
      ctx.beginPath(); ctx.arc(cx, cy, inSamp ? 14 : 10, 0, Math.PI * 2);
      ctx.fillStyle = inSamp ? P.coral : P.surface; ctx.fill();
      ctx.strokeStyle = inSamp ? P.text : P.blue; ctx.lineWidth = inSamp ? 2.5 : 1.5; ctx.stroke();
      ctx.fillStyle = inSamp ? P.textInvert : P.text; ctx.font = "700 9px " + P.fontMono;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(herd[i].toFixed(0), cx, cy);
    }
    ctx.textBaseline = "alphabetic";

    // Clickable "Draw New Sample" button right on canvas!
    var btnW = 196, btnH = 34, btnX = w / 2 - btnW / 2, btnY = 148;
    env.drawCard(ctx, btnX, btnY, btnW, btnH, 17, P.coral, P.text, 2);
    ctx.fillStyle = P.textInvert; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("🎲 Draw New Random Sample (n=8)", w / 2, btnY + 21);
    env.addHit({ x: btnX, y: btnY, w: btnW, h: btnH, onClick: function (s) {
      var pool = []; for (var k = 0; k < 30; k++) pool.push(k);
      for (var m = pool.length - 1; m > 0; m--) {
        var j = Math.floor(Math.random() * (m + 1));
        var tmp = pool[m]; pool[m] = pool[j]; pool[j] = tmp;
      }
      s.custom.draws = (s.custom.draws || []).concat([{ idx: pool.slice(0, 8) }]).slice(-12);
    }});

    // Bottom: Wobbling Sample Means (x̄) clustering around FIXED μ!
    var pad = { l: 54, r: 28, t: 210, b: 48 };
    env.drawAxes(ctx, pad, w, h, P, "Sample Means (x̄ — Latin Statistic WOBBLES!) Around Fixed μ = 16.0 L", "Samples");
    function sx(v) { return pad.l + ((v - 12) / 8) * (w - pad.l - pad.r); }

    // True μ vertical gold line
    ctx.strokeStyle = P.blue; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx(mu), pad.t - 6); ctx.lineTo(sx(mu), h - pad.b); ctx.stroke();
    env.drawBadge(ctx, sx(mu), pad.t - 10, "FIXED μ = " + mu.toFixed(1), P.blue, P.textInvert, "center");

    draws.forEach(function (dr, di) {
      var xm = env.math.mean(dr.idx.map(function (ii) { return herd[ii]; }));
      var isLast = di === draws.length - 1;
      var py = h - pad.b - 22 - (di % 4) * 24;
      ctx.beginPath(); ctx.arc(sx(xm), py, isLast ? 10 : 7, 0, Math.PI * 2);
      ctx.fillStyle = isLast ? P.coral : P.teal; ctx.fill();
      if (isLast) {
        ctx.fillStyle = P.coral; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "center";
        ctx.fillText("x̄=" + xm.toFixed(2), sx(xm), py - 14);
      }
    });

    ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono; ctx.textAlign = "center";
    for (var tk = 12; tk <= 20; tk++) ctx.fillText(String(tk), sx(tk), h - pad.b + 18);

    return {
      readouts: [
        { label: "Population Parameter (μ)", value: mu.toFixed(2) + " L (FIXED!)", tone: "accent" },
        { label: "Latest Sample (x̄)", value: xbar.toFixed(2) + " L (Varies!)", tone: "danger" },
        { label: "Pop σ vs Sample s", value: sigma.toFixed(2) + " vs " + sVal.toFixed(2), tone: "purple" },
        { label: "Samples Drawn", value: String(draws.length), tone: "teal" }
      ],
      insight: "<b>Click 'Draw New Random Sample' 5 times!</b> Watch <b>μ (Blue Greek Parameter)</b> stay rock-solid at 16.0 L while every new <b>x̄ (Coral Latin Statistic)</b> wobbles slightly around it! The difference `|x̄ − μ|` is <b>Sampling Error</b> (reduced by bigger n)!",
      formula: "Parameter = Population (Greek: μ, σ, σ², ρ)   |   Statistic = Sample (Latin: x̄, s, s², r)"
    };
  });

  /* ------------------------------------------------------------
     3. CHART COMPARATOR & INTERACTIVE OGIVE MEDIAN FINDER (u1-t04, p1-t02)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u1_charts_ogive", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var chart = st.params.chart || "ogive";
    var classes = [
      { lbl: "10–15", lo: 10, hi: 15, mid: 12.5, f: 4 },
      { lbl: "15–20", lo: 15, hi: 20, mid: 17.5, f: 10 },
      { lbl: "20–25", lo: 20, hi: 25, mid: 22.5, f: 18 },
      { lbl: "25–30", lo: 25, hi: 30, mid: 27.5, f: 12 },
      { lbl: "30–35", lo: 30, hi: 35, mid: 32.5, f: 6 }
    ];
    var N = 50; // Median at 25th obs -> inside 20-25: 20 + ((25-14)/18)*5 = 23.06!
    var med = 20 + ((25 - 14) / 18) * 5;
    var pad = { l: 58, r: 28, t: 44, b: 56 };

    if (chart === "ogive") {
      env.drawAxes(ctx, pad, w, h, P, "Milk Yield (L/day) — Intersection of Less-Than & More-Than Ogives = MEDIAN!", "Cum. Freq (N=50)");
      function sx(v) { return pad.l + ((v - 10) / 25) * (w - pad.l - pad.r); }
      function sy(c) { return h - pad.b - (c / 54) * (h - pad.t - pad.b); }

      var lt = [[10, 0], [15, 4], [20, 14], [25, 32], [30, 44], [35, 50]];
      var mt = [[10, 50], [15, 46], [20, 36], [25, 18], [30, 6], [35, 0]];

      ctx.strokeStyle = P.blue; ctx.lineWidth = 3; ctx.beginPath();
      lt.forEach(function (p, i) { if (i === 0) ctx.moveTo(sx(p[0]), sy(p[1])); else ctx.lineTo(sx(p[0]), sy(p[1])); }); ctx.stroke();

      ctx.strokeStyle = P.teal; ctx.lineWidth = 3; ctx.beginPath();
      mt.forEach(function (p, i) { if (i === 0) ctx.moveTo(sx(p[0]), sy(p[1])); else ctx.lineTo(sx(p[0]), sy(p[1])); }); ctx.stroke();

      // Glowing intersection -> drop plumb line straight onto Median!
      ctx.strokeStyle = P.coral; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(pad.l, sy(25)); ctx.lineTo(sx(med), sy(25)); ctx.lineTo(sx(med), h - pad.b); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(sx(med), sy(25), 9, 0, Math.PI * 2); ctx.fillStyle = P.coral; ctx.fill();
      env.drawBadge(ctx, sx(med), sy(25) - 22, "MEDIAN = " + med.toFixed(2) + " L (at N/2 = 25!)", P.coral, P.textInvert, "center");

      [10, 15, 20, 25, 30, 35].forEach(function (tk) {
        ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono; ctx.textAlign = "center";
        ctx.fillText(String(tk), sx(tk), h - pad.b + 18);
      });
    } else if (chart === "pie") {
      var pcx = w * 0.38, pcy = h * 0.54, rad = Math.min(115, h * 0.34);
      var cols = [P.blue, P.teal, P.purple, P.amberFill, P.coral];
      var ang = -Math.PI / 2;
      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Pie Diagram (Categorical / Breed Shares · Total Angle = 360°)", 20, 26);
      classes.forEach(function (cl, i) {
        var sweep = (cl.f / N) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(pcx, pcy); ctx.arc(pcx, pcy, rad, ang, ang + sweep); ctx.closePath();
        ctx.fillStyle = cols[i]; ctx.fill(); ctx.strokeStyle = P.surface; ctx.lineWidth = 2; ctx.stroke();
        // Legend on right
        var ly = 84 + i * 42;
        ctx.fillStyle = cols[i]; ctx.fillRect(w * 0.64, ly - 10, 14, 14);
        ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText(cl.lbl + " L: " + Math.round((cl.f / N) * 100) + "% (" + Math.round((cl.f / N) * 360) + "°)", w * 0.64 + 22, ly + 2);
        ang += sweep;
      });
    } else {
      var isBar = chart === "bar";
      env.drawAxes(ctx, pad, w, h, P, isBar ? "Discrete Categories (GAPS Between Bars!)" : "Continuous Class Intervals (TOUCHING Bars + Polygon!)", "Frequency (f)");
      var pw = w - pad.l - pad.r, ph = h - pad.t - pad.b, stepW = pw / classes.length;
      classes.forEach(function (cl, i) {
        var gap = isBar ? stepW * 0.28 : 0;
        var bx = pad.l + i * stepW + gap / 2, bw = stepW - gap;
        var bh = (cl.f / 21) * ph;
        ctx.fillStyle = isBar ? P.teal : P.blueLight; ctx.strokeStyle = isBar ? P.teal : P.blue; ctx.lineWidth = 2;
        ctx.fillRect(bx, h - pad.b - bh, bw, bh); ctx.strokeRect(bx, h - pad.b - bh, bw, bh);
        ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
        ctx.fillText(String(cl.f), pad.l + (i + 0.5) * stepW, h - pad.b - bh - 8);
        ctx.fillText(cl.lbl, pad.l + (i + 0.5) * stepW, h - pad.b + 18);
      });
      if (chart === "polygon") {
        ctx.strokeStyle = P.coral; ctx.lineWidth = 3; ctx.beginPath();
        classes.forEach(function (cl, i) {
          var mx = pad.l + (i + 0.5) * stepW, my = h - pad.b - (cl.f / 21) * ph;
          if (i === 0) ctx.moveTo(mx, my); else ctx.lineTo(mx, my);
        });
        ctx.stroke();
        classes.forEach(function (cl, i) {
          var mx = pad.l + (i + 0.5) * stepW, my = h - pad.b - (cl.f / 21) * ph;
          ctx.beginPath(); ctx.arc(mx, my, 6, 0, Math.PI * 2); ctx.fillStyle = P.coral; ctx.fill();
        });
      }
      if (chart === "hist") {
        env.drawBadge(ctx, pad.l + 2.5 * stepW, pad.t + 16, "Histogram finds MODE graphically!", P.purple, P.textInvert, "center");
      }
    }

    return {
      readouts: [
        { label: "Active Graph", value: chart.toUpperCase(), tone: "accent" },
        { label: "Histogram Finds", value: "MODE (Touching Bars!)", tone: "purple" },
        { label: "Ogive Finds", value: "MEDIAN (" + med.toFixed(2) + " L)", tone: "ok" },
        { label: "Bar vs Histogram", value: "Gaps (Discrete) vs Touching", tone: "teal" }
      ],
      insight: "<b>#1 Graphical Exam Rule:</b> <b>Bar Diagram</b> has GAPS (discrete/qualitative breeds), <b>Histogram</b> has TOUCHING bars (continuous data — finds <b>Mode</b> graphically!), and intersecting <b>Less-Than + More-Than Ogives</b> pinpoint the exact <b>Median</b>!",
      formula: "Pie Angle = (Component / Total) × 360°   |   Histogram → Mode   |   Ogive → Median & Quartiles"
    };
  });

  /* ------------------------------------------------------------
     4. VISUAL DEVIATION SQUARES & DISPERSION LAB (u1-t06, p1-t04)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u1_dispersion_squares", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state, m = env.math;
    var outV = st.params.outlier != null ? st.params.outlier : 24;
    var data = [11, 13, 14, 15, 16, 17, 19, outV];
    var mn = m.mean(data), vr = m.variance(data, true), sd = Math.sqrt(vr);
    var sorted = data.slice().sort(function (a, b) { return a - b; });
    var range = sorted[sorted.length - 1] - sorted[0];
    var q1 = (sorted[1] + sorted[2]) / 2, q3 = (sorted[5] + sorted[6]) / 2;
    var qd = (q3 - q1) / 2;
    var md = data.reduce(function (s, x) { return s + Math.abs(x - mn); }, 0) / data.length;

    var pad = { l: 48, r: 28, t: 54, b: 84 };
    function sx(v) { return pad.l + ((v - 5) / 38) * (w - pad.l - pad.r); }
    var baseY = h - pad.b;

    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Why Variance Explodes: Each Colored Square = Actual Squared Deviation (x − x̄)²!", pad.l, 24);

    // Axis line
    ctx.strokeStyle = P.borderStrong; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(pad.l, baseY); ctx.lineTo(w - pad.r, baseY); ctx.stroke();

    // Draw actual squares for each observation (side = |sx(x) - sx(mn)|!)
    var xM = sx(mn);
    data.forEach(function (v, idx) {
      var xv = sx(v);
      var side = Math.min(baseY - pad.t - 8, Math.abs(xv - xM));
      var isOut = idx === data.length - 1;
      var leftX = Math.min(xv, xM);
      ctx.fillStyle = isOut ? P.coral : P.blue;
      ctx.globalAlpha = isOut ? 0.25 : 0.14;
      ctx.fillRect(leftX, baseY - side, Math.abs(xv - xM), side);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = isOut ? P.coral : P.blue; ctx.lineWidth = isOut ? 2.5 : 1.2;
      ctx.strokeRect(leftX, baseY - side, Math.abs(xv - xM), side);

      ctx.beginPath(); ctx.arc(xv, baseY, isOut ? 9 : 6, 0, Math.PI * 2);
      ctx.fillStyle = isOut ? P.coral : P.blue; ctx.fill();
    });

    // Mean vertical line
    ctx.strokeStyle = P.teal; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(xM, pad.t - 10); ctx.lineTo(xM, baseY + 12); ctx.stroke();
    env.drawBadge(ctx, xM, pad.t - 12, "Mean x̄ = " + mn.toFixed(1), P.teal, P.textInvert, "center");

    // Boxplot IQR bar underneath showing QD resists outlier!
    var boxY = baseY + 34;
    ctx.strokeStyle = P.purple; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx(sorted[0]), boxY); ctx.lineTo(sx(sorted[sorted.length - 1]), boxY); ctx.stroke();
    ctx.fillStyle = P.purpleLight; ctx.fillRect(sx(q1), boxY - 10, sx(q3) - sx(q1), 20);
    ctx.strokeRect(sx(q1), boxY - 10, sx(q3) - sx(q1), 20);
    ctx.fillStyle = P.purple; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "center";
    ctx.fillText("IQR Box (QD = " + qd.toFixed(2) + " — Resists Outlier!)", (sx(q1) + sx(q3)) / 2, boxY + 26);

    return {
      readouts: [
        { label: "Range (Max−Min)", value: range.toFixed(1), tone: "warn" },
        { label: "Quartile Dev (QD)", value: qd.toFixed(2), tone: "purple", sub: "(Q₃−Q₁)/2" },
        { label: "Mean Dev (MD)", value: md.toFixed(2), tone: "teal" },
        { label: "SD (s) / Var (s²)", value: sd.toFixed(2) + " / " + vr.toFixed(1), tone: outV > 26 ? "danger" : "accent" }
      ],
      insight: "<b>Visual Proof of Quadratic Sensitivity:</b> Slide the extreme cow from 20 → 38 and watch the giant <b>coral square</b> explode in area — inflating Variance & SD! Meanwhile the purple <b>Quartile Deviation (QD = (Q₃−Q₁)/2)</b> barely budges!",
      formula: "Range = Max − Min  |  QD = (Q₃ − Q₁)/2  |  SD = √[Σ(x−x̄)²/(n−1)]  |  Normal: QD : MD : SD ≈ 10 : 12 : 15"
    };
  });

  /* ------------------------------------------------------------
     5. PROBABILITY VENN DIAGRAM & MULTIPLICATION TREE (u1-t09)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u1_probability_venn", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = st.params.mode || "venn";

    if (mode === "venn") {
      var pA = st.params.pA != null ? st.params.pA : 0.35;
      var pB = st.params.pB != null ? st.params.pB : 0.30;
      var overlap = st.params.overlap != null ? st.params.overlap : 0.12;
      var pAB = Math.min(pA, pB, overlap);
      var pUnion = Math.min(1, pA + pB - pAB);
      var mutEx = pAB === 0;

      ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(mutEx ? "ADDITION LAW (Mutually Exclusive Events): P(A or B) = P(A) + P(B)" : "GENERAL ADDITION LAW (Overlapping): P(A or B) = P(A) + P(B) − P(A ∩ B)", 20, 26);

      // Sample space box
      env.drawCard(ctx, 24, 44, w - 48, 232, 12, P.surface2, P.borderStrong, 1.5);
      var cy = 160, rA = 76, rB = 72;
      var sep = mutEx ? 168 : (144 - (pAB / 0.30) * 86);
      var cAx = w / 2 - sep / 2, cBx = w / 2 + sep / 2;

      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.beginPath(); ctx.arc(cAx, cy, rA, 0, Math.PI * 2); ctx.fillStyle = P.blue; ctx.fill();
      ctx.beginPath(); ctx.arc(cBx, cy, rB, 0, Math.PI * 2); ctx.fillStyle = P.coral; ctx.fill();
      ctx.restore();
      ctx.strokeStyle = P.blue; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cAx, cy, rA, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = P.coral; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cBx, cy, rB, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Event A: Mastitis", cAx - 18, cy - 10);
      ctx.font = "700 13px " + P.fontMono; ctx.fillText("P(A) = " + pA.toFixed(2), cAx - 18, cy + 12);

      ctx.fillStyle = P.coral; ctx.font = "700 13px " + P.fontSans;
      ctx.fillText("Event B: Ketosis", cBx + 18, cy - 10);
      ctx.font = "700 13px " + P.fontMono; ctx.fillText("P(B) = " + pB.toFixed(2), cBx + 18, cy + 12);

      if (!mutEx) {
        env.drawBadge(ctx, w / 2, cy + 56, "BOTH P(A∩B) = " + pAB.toFixed(2) + " (Don't Double-Count!)", P.purple, P.textInvert, "center");
      } else {
        env.drawBadge(ctx, w / 2, cy + 68, "ZERO OVERLAP (Mutually Exclusive!)", P.sage, P.textInvert, "center");
      }

      env.drawCard(ctx, 24, 294, w - 48, h - 308, 10, P.surface, P.purple, 2);
      ctx.fillStyle = P.purple; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText("P(A ∪ B) = " + pA.toFixed(2) + " + " + pB.toFixed(2) + " − " + pAB.toFixed(2) + " = " + pUnion.toFixed(2) + "  (" + Math.round(pUnion * 100) + "%)", w / 2, 326);

      return {
        readouts: [
          { label: "P(A) Mastitis", value: pA.toFixed(2), tone: "accent" },
          { label: "P(B) Ketosis", value: pB.toFixed(2), tone: "warn" },
          { label: "Overlap P(A∩B)", value: pAB.toFixed(2), tone: "purple" },
          { label: "Union P(A or B)", value: pUnion.toFixed(2) + " (" + Math.round(pUnion * 100) + "%)", tone: "ok" }
        ],
        insight: "<b>OR = ADD (Addition Theorem)!</b> If two events CANNOT happen together (e.g., Calf is Male OR Female), just add `P(A) + P(B)`. If they CAN overlap (Mastitis + Ketosis in the same cow), subtract `P(A ∩ B)` once so you don't double-count the middle!",
        formula: "Addition (OR): P(A∪B) = P(A) + P(B) − P(A∩B)   |   Multiplication (AND, Indep.): P(A∩B) = P(A) × P(B)"
      };
    }

    // mode === "tree": Independent Multiplication Law Tree (3 Calvings!)
    var pF = st.params.pA != null ? st.params.pA : 0.50;
    var pM = 1 - pF;
    ctx.fillStyle = P.text; ctx.font = "700 14px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("MULTIPLICATION LAW ('AND' = Multiply!): 3 Consecutive Calvings (P(Heifer) = " + pF.toFixed(2) + ")", 20, 26);

    var levels = [
      [{ x: 0.10, y: 0.52, lbl: "Start" }],
      [{ x: 0.34, y: 0.28, lbl: "♀ (" + pF.toFixed(2) + ")", col: P.coral }, { x: 0.34, y: 0.76, lbl: "♂ (" + pM.toFixed(2) + ")", col: P.blue }],
      [
        { x: 0.60, y: 0.18, lbl: "♀♀", col: P.coral }, { x: 0.60, y: 0.38, lbl: "♀♂", col: P.purple },
        { x: 0.60, y: 0.66, lbl: "♂♀", col: P.purple }, { x: 0.60, y: 0.86, lbl: "♂♂", col: P.blue }
      ],
      [
        { x: 0.86, y: 0.14, lbl: "♀♀♀ = " + (Math.pow(pF, 3) * 100).toFixed(1) + "%", col: P.sage },
        { x: 0.86, y: 0.34, lbl: "2♀ 1♂ = " + (3 * pF * pF * pM * 100).toFixed(1) + "%", col: P.purple },
        { x: 0.86, y: 0.66, lbl: "1♀ 2♂ = " + (3 * pF * pM * pM * 100).toFixed(1) + "%", col: P.teal },
        { x: 0.86, y: 0.86, lbl: "♂♂♂ = " + (Math.pow(pM, 3) * 100).toFixed(1) + "%", col: P.blue }
      ]
    ];
    // Connect tree
    function pt(lv, i) { return { x: lv[i].x * w, y: 36 + lv[i].y * (h - 56) }; }
    [0, 1].forEach(function (i) {
      var a = pt(levels[0], 0), b = pt(levels[1], i);
      ctx.strokeStyle = levels[1][i].col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });
    [[0, 0], [0, 1], [1, 2], [1, 3]].forEach(function (pr) {
      var a = pt(levels[1], pr[0]), b = pt(levels[2], pr[1]);
      ctx.strokeStyle = levels[2][pr[1]].col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });
    for (var j = 0; j < 4; j++) {
      var a2 = pt(levels[2], j), b2 = pt(levels[3], j);
      ctx.strokeStyle = levels[3][j].col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a2.x, a2.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
    }
    levels.forEach(function (lv, li) {
      lv.forEach(function (nd, ni) {
        var c = pt(lv, ni);
        var bw = li === 3 ? 132 : (li === 1 ? 82 : 58);
        env.drawCard(ctx, c.x - bw / 2, c.y - 16, bw, 32, 16, nd.col || P.text, P.surface, 2);
        ctx.fillStyle = P.textInvert; ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(nd.lbl, c.x, c.y);
      });
    });
    ctx.textBaseline = "alphabetic";

    return {
      readouts: [
        { label: "P(3 Heifers in a Row)", value: (Math.pow(pF, 3) * 100).toFixed(1) + "%", tone: "ok" },
        { label: "P(3 Bulls in a Row)", value: (Math.pow(pM, 3) * 100).toFixed(1) + "%", tone: "accent" },
        { label: "Rule Used", value: "AND → Multiply (p × p × p)", tone: "purple" }
      ],
      insight: "<b>Multiplication Law ('AND'):</b> Independent events multiply along tree branches! With normal semen (p=0.5), 3 heifers in a row = `0.5 × 0.5 × 0.5 = 12.5%`; with <b>Sexed Semen (p=0.90)</b>, it jumps to `0.9³ = 72.9%`!",
      formula: "P(A and B and C) = P(A) × P(B) × P(C)   |   Bayes' Theorem: P(D|+) = [P(+|D)·P(D)] / P(+)"
    };
  });

  /* ------------------------------------------------------------
     6. SIGNAL-TO-NOISE PAIRED t-TEST & 2x2 CLINICAL CHI-SQUARE (u1-t16, t17)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u1_ttest_chisq_2x2", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state, m = env.math;
    var mode = env.cfg.defaultMode || "paired_t";

    if (mode === "paired_t") {
      var diff = st.params.diff != null ? st.params.diff : 2.5;
      var sdAnimal = st.params.sd != null ? st.params.sd : 4.2;
      var paired = (st.params.design || "paired") === "paired";
      var n = 10;
      var se = paired ? (sdAnimal * 0.38) / Math.sqrt(n) : Math.sqrt((2 * sdAnimal * sdAnimal) / n);
      var tCalc = diff / Math.max(0.05, se);
      var df = paired ? (n - 1) : (2 * n - 2);
      var tCrit = m.tCrit(df, 0.05);
      var sig = Math.abs(tCalc) > tCrit;

      // Visual comparison of 10 cows Before vs After Deworming!
      var pad = { l: 54, r: 28, t: 48, b: 54 };
      env.drawAxes(ctx, pad, w, h, P, paired ? "PAIRED t-Test: Same 10 Cows Connected (Removes Animal-to-Animal Noise!)" : "UNPAIRED t-Test: Two Separate Cow Clouds (Huge Animal Spread Masks Effect!)", "Daily Milk (L)");
      var xL = pad.l + (w - pad.l - pad.r) * 0.25, xR = pad.l + (w - pad.l - pad.r) * 0.75;
      function sy(v) { return h - pad.b - ((v - 6) / 22) * (h - pad.t - pad.b); }

      var bases = [9.5, 11.2, 12.6, 13.8, 14.5, 15.8, 17.0, 18.2, 19.4, 21.0];
      bases.forEach(function (b0, i) {
        var yA = Math.max(7, Math.min(26, 15 + (b0 - 15) * (sdAnimal / 4.2)));
        var yB = Math.max(7, Math.min(27, yA + diff + Math.sin(i * 3.1) * 0.6));
        if (paired) {
          ctx.strokeStyle = P.sage; ctx.lineWidth = 2; ctx.globalAlpha = 0.75;
          ctx.beginPath(); ctx.moveTo(xL, sy(yA)); ctx.lineTo(xR, sy(yB)); ctx.stroke();
          ctx.globalAlpha = 1;
        }
        ctx.beginPath(); ctx.arc(xL, sy(yA), 6.5, 0, Math.PI * 2); ctx.fillStyle = P.blue; ctx.fill();
        ctx.beginPath(); ctx.arc(xR, sy(yB), 6.5, 0, Math.PI * 2); ctx.fillStyle = P.coral; ctx.fill();
      });

      env.drawBadge(ctx, xL, h - pad.b + 18, "Before / Control", P.blue, P.textInvert, "center");
      env.drawBadge(ctx, xR, h - pad.b + 18, "After / Treated (+" + diff.toFixed(1) + " L)", P.coral, P.textInvert, "center");
      env.drawBadge(ctx, w / 2, pad.t + 16, "t = Signal/Noise = " + tCalc.toFixed(2) + " vs Crit " + tCrit.toFixed(2) + " → " + (sig ? "SIGNIFICANT (*)!" : "NOT SIG (NS)"), sig ? P.sage : P.danger, P.textInvert, "center");

      return {
        readouts: [
          { label: "Mean Diff (Signal)", value: "+" + diff.toFixed(1) + " L", tone: "accent" },
          { label: "Std Error (Noise)", value: se.toFixed(2) + " L", tone: paired ? "ok" : "warn" },
          { label: "Calc t vs Crit t", value: tCalc.toFixed(2) + " vs " + tCrit.toFixed(2), tone: sig ? "ok" : "danger" },
          { label: "Degrees of Freedom", value: "df = " + df, tone: "purple" }
        ],
        insight: paired
          ? "<b>Why Paired t-Test Wins (Same Cows Before & After):</b> Connecting each cow to herself cancels out huge cow-to-cow yield differences, slashing SE from <b>" + Math.sqrt((2 * sdAnimal * sdAnimal) / n).toFixed(2) + "</b> down to <b>" + se.toFixed(2) + "</b> — boosting t sharply!"
          : "<b>Unpaired t-Test Trap:</b> Even with a real +" + diff.toFixed(1) + " L deworming gain, huge spread between low- and high-yielding cows inflates SE (" + se.toFixed(2) + ")! Switch to <b>Paired t-Test</b> to see the green connecting lines crush the noise!",
        formula: "t = Signal / Noise = d̄ / (s_d / √n)   |   Paired df = n − 1   |   Unpaired df = n₁ + n₂ − 2"
      };
    }

    // mode === "chisq_2x2" (u1-t17, p1-t09): Clinical 2x2 Contingency Table!
    var vaccSick = Math.round(st.params.vaccSick != null ? st.params.vaccSick : 8);
    var unvaccSick = Math.round(st.params.unvaccSick != null ? st.params.unvaccSick : 28);
    var a = vaccSick, b = 50 - a, c = unvaccSick, d = 50 - c;
    var N = 100, r1 = 50, r2 = 50, c1 = a + c, c2 = b + d;
    var yates = (st.params.yates || "off") === "on";
    var eA = (r1 * c1) / N, eB = (r1 * c2) / N, eC = (r2 * c1) / N, eD = (r2 * c2) / N;
    var obs = [a, b, c, d], exp = [eA, eB, eC, eD];
    var chi = 0;
    for (var i = 0; i < 4; i++) {
      var diff2 = Math.max(0, Math.abs(obs[i] - exp[i]) - (yates ? 0.5 : 0));
      chi += (diff2 * diff2) / Math.max(0.01, exp[i]);
    }
    var crit = 3.841;
    var sig2 = chi > crit;

    // Visual 2x2 Clinical Bar Chart on Canvas
    var pad2 = { l: 58, r: 28, t: 46, b: 56 };
    env.drawAxes(ctx, pad2, w, h, P, "2×2 Clinical FMD Vaccine Trial (df = (r−1)(c−1) = 1 · Crit χ²₀.₀₅ = 3.841)", "Calves (out of 50)");
    var pw = w - pad2.l - pad2.r, ph = h - pad2.t - pad2.b;
    var bars = [
      { lbl: "Vacc · Sick", o: a, e: eA, col: P.coral },
      { lbl: "Vacc · Healthy", o: b, e: eB, col: P.sage },
      { lbl: "Unvacc · Sick", o: c, e: eC, col: P.danger },
      { lbl: "Unvacc · Healthy", o: d, e: eD, col: P.blue }
    ];
    var bw = Math.min(92, (pw / 4) * 0.56);
    bars.forEach(function (br, idx) {
      var cx = pad2.l + ((idx + 0.5) / 4) * pw;
      var bh = (br.o / 55) * ph, eh = (br.e / 55) * ph;
      ctx.fillStyle = br.col; env.roundRect(ctx, cx - bw / 2, h - pad2.b - bh, bw, bh, 6); ctx.fill();
      // Expected dashed horizontal marker!
      ctx.strokeStyle = P.text; ctx.lineWidth = 2.5; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(cx - bw / 2 - 6, h - pad2.b - eh); ctx.lineTo(cx + bw / 2 + 6, h - pad2.b - eh); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText("O=" + br.o + " (E=" + br.e.toFixed(0) + ")", cx, h - pad2.b - Math.max(bh, eh) - 8);
      ctx.fillStyle = P.textMuted; ctx.font = "700 11px " + P.fontSans;
      ctx.fillText(br.lbl, cx, h - pad2.b + 18);
    });
    env.drawBadge(ctx, w / 2, pad2.t + 10, "χ² = " + chi.toFixed(2) + (sig2 ? " > 3.841 → VACCINE WORKS! (Reject H₀)" : " ≤ 3.841 → No Significant Link (NS)"), sig2 ? P.sage : P.amberFill, P.textInvert, "center");

    var bench = '<table class="sim-table"><thead><tr><th>2×2 Contingency Table</th><th>Diseased (Sick)</th><th>Healthy</th><th>Row Total</th></tr></thead><tbody>' +
      '<tr><td><b>Vaccinated Group</b></td><td class="sim-num">' + a + ' (E=' + eA.toFixed(1) + ')</td><td class="sim-num">' + b + ' (E=' + eB.toFixed(1) + ')</td><td class="sim-num">50</td></tr>' +
      '<tr><td><b>Unvaccinated Control</b></td><td class="sim-num">' + c + ' (E=' + eC.toFixed(1) + ')</td><td class="sim-num">' + d + ' (E=' + eD.toFixed(1) + ')</td><td class="sim-num">50</td></tr>' +
      '<tr><th>Column Total</th><th class="sim-num">' + c1 + '</th><th class="sim-num">' + c2 + '</th><th class="sim-num sim-highlight">χ² = ' + chi.toFixed(2) + '</th></tr></tbody></table>';

    return {
      readouts: [
        { label: "Calculated χ²", value: chi.toFixed(2), tone: sig2 ? "ok" : "warn" },
        { label: "Critical χ² (df=1)", value: "3.841 (α=0.05)", tone: "accent" },
        { label: "Yates' Correction", value: yates ? "ON (−0.5)" : "OFF", tone: "purple" },
        { label: "Clinical Verdict", value: sig2 ? "Dependent (Vaccine Works!)" : "Independent (NS)", tone: sig2 ? "ok" : "danger" }
      ],
      bench: bench,
      insight: "<b>Test of Independence (2×2 Table):</b> Expected count in every cell = <b>(Row Total × Col Total) / Grand Total</b>. When df = 1 and any Expected count is small (<5–10), apply <b>Yates' Continuity Correction</b> `(|O−E| − 0.5)² / E`!",
      formula: "E = (R × C) / N   |   df = (r − 1)(c − 1) = 1   |   Yates: χ²_Y = Σ[(|O − E| − 0.5)² / E]"
    };
  });

  /* ------------------------------------------------------------
     7. NON-PARAMETRIC RANK/MIRROR MAP, RELATIONAL DBMS & LIVE EXCEL (u1-t20, t21, t22)
     ------------------------------------------------------------ */
  window.simEngine.registerRenderer("u1_nonparam_dbms", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.defaultMode || "nonparam";

    if (mode === "nonparam") {
      var rankOn = (st.params.view || "ranks") === "ranks";
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Why Non-Parametric Tests Ignore Extreme Outliers: Replacing Raw Values with RANKS!", 20, 22);

      // Top Strip: Raw Parasite Egg Counts (EPG) vs Ranks!
      var vals = [20, 45, 70, 95, 5000];
      var bw = (w - 40 - 32) / 5;
      vals.forEach(function (v, i) {
        var x = 20 + i * (bw + 8), isOut = i === 4;
        env.drawCard(ctx, x, 36, bw, 66, 8, isOut ? (rankOn ? P.okSoft : P.dangerSoft) : P.surface2, isOut ? (rankOn ? P.sage : P.danger) : P.blue, 2);
        ctx.fillStyle = P.textMuted; ctx.font = "700 10px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText("Sheep #" + (i + 1), x + bw / 2, 54);
        ctx.fillStyle = isOut ? (rankOn ? P.sage : P.danger) : P.blue; ctx.font = "700 16px " + P.fontMono;
        ctx.fillText(rankOn ? ("Rank " + (i + 1)) : (v + " EPG"), x + bw / 2, 82);
      });
      env.drawBadge(ctx, w / 2, 118, rankOn ? "✓ 5000 EPG Outlier tamed into simple 'Rank 5'!" : "✕ 5000 EPG Outlier DESTROYS parametric Mean & t-test!", rankOn ? P.sage : P.danger, P.textInvert, "center");

      // Bottom: Unforgettable 4-Row Parametric ↔ Non-Parametric Mirror Map!
      var pairs = [
        ["Two-Sample Unpaired t-test", "Mann-Whitney U Test (Wilcoxon Rank-Sum)", P.blue],
        ["Paired t-test (Before vs After)", "Wilcoxon Signed-Rank / Sign Test", P.teal],
        ["One-Way ANOVA (≥3 Diets)", "Kruskal-Wallis H Test (Friedman for RBD!)", P.purple],
        ["Pearson's Correlation (r)", "Spearman's Rank Correlation (ρ)", P.coral]
      ];
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("30-Second VCI Cheat Map — Parametric (Normal)  ↔  Non-Parametric (Distribution-Free):", 20, 148);
      pairs.forEach(function (pr, i) {
        var y = 160 + i * 50, colW = (w - 86) / 2;
        env.drawCard(ctx, 20, y, colW, 40, 8, P.surface2, pr[2], 1.5);
        ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(pr[0], 20 + colW / 2, y + 24);
        env.drawArrow(ctx, 24 + colW, y + 20, 20 + colW + 42, y + 20, pr[2], 2.5, 7);
        env.drawCard(ctx, 20 + colW + 46, y, colW, 40, 8, P.surface, pr[2], 2);
        ctx.fillStyle = pr[2]; ctx.font = "700 12px " + P.fontSans;
        ctx.fillText(pr[1], 20 + colW + 46 + colW / 2, y + 24);
      });

      return {
        readouts: [
          { label: "Unpaired t Mirror", value: "Mann-Whitney U", tone: "accent" },
          { label: "Paired t Mirror", value: "Wilcoxon Signed-Rank", tone: "teal" },
          { label: "ANOVA Mirror", value: "Kruskal-Wallis H", tone: "purple" },
          { label: "Pearson r Mirror", value: "Spearman Rank ρ", tone: "ok" }
        ],
        insight: "<b>When to Switch to Non-Parametric (Distribution-Free) Tests:</b> Use them for <b>skewed biological counts</b> (fecal egg counts, somatic cells), <b>ordinal clinical scores</b> (body condition score 1–5, lameness score), or tiny non-normal samples!",
        formula: "Parametric → Non-Parametric:  t → Mann-Whitney U  |  Paired t → Wilcoxon  |  ANOVA → Kruskal-Wallis"
      };
    }

    if (mode === "dbms") {
      var selCow = st.params.cow || "IVRI-101";
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText("Relational Herd DBMS (Click Any Cow Row in Master Table to Trace Primary Key → Foreign Key!)", 20, 22);

      var masters = [
        { id: "IVRI-101", breed: "Sahiwal", lact: 3 },
        { id: "IVRI-102", breed: "Vrindavani", lact: 2 },
        { id: "IVRI-103", breed: "Murrah", lact: 4 }
      ];
      var milks = [
        { cow: "IVRI-101", d: "Day 30", y: "15.2 L" }, { cow: "IVRI-101", d: "Day 60", y: "16.4 L" },
        { cow: "IVRI-102", d: "Day 30", y: "21.0 L" }, { cow: "IVRI-103", d: "Day 30", y: "13.8 L" }
      ];
      var healths = [
        { cow: "IVRI-101", tx: "FMD Vaccine" }, { cow: "IVRI-102", tx: "Dewormed" },
        { cow: "IVRI-103", tx: "HS/BQ Vaccine" }, { cow: "IVRI-102", tx: "Mastitis Tx" }
      ];

      // Table 1 (Left): Animal_Master (PK = Cow_ID)
      var t1x = 20, t1w = w * 0.34, t1y = 44;
      env.drawCard(ctx, t1x, t1y, t1w, 198, 10, P.surface2, P.blue, 2.2);
      ctx.fillStyle = P.blue; ctx.fillRect(t1x, t1y, t1w, 30);
      ctx.fillStyle = P.textInvert; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Animal_Master (PK: Cow_ID 🔑)", t1x + t1w / 2, t1y + 20);
      masters.forEach(function (ms, i) {
        var ry = t1y + 40 + i * 48, act = ms.id === selCow;
        env.drawCard(ctx, t1x + 10, ry, t1w - 20, 40, 8, act ? P.blueLight : P.surface, act ? P.blue : P.border, act ? 2.5 : 1);
        ctx.fillStyle = act ? P.blue : P.text; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "left";
        ctx.fillText(ms.id, t1x + 18, ry + 24);
        ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans; ctx.textAlign = "right";
        ctx.fillText(ms.breed + " (L" + ms.lact + ")", t1x + t1w - 18, ry + 24);
        env.addHit({ x: t1x + 10, y: ry, w: t1w - 20, h: 40, onClick: function (s) { s.params.cow = ms.id; } });
      });

      // Arrows (1-to-Many!)
      var t2x = t1x + t1w + 38, t2w = w - t2x - 20;
      env.drawArrow(ctx, t1x + t1w + 2, 106, t2x - 4, 88, P.teal, 3);
      env.drawArrow(ctx, t1x + t1w + 2, 174, t2x - 4, 212, P.purple, 3);
      env.drawBadge(ctx, t1x + t1w + 19, 138, "1:N", P.coral, P.textInvert, "center");

      // Table 2 (Top Right): Milk_Yield (FK: Cow_ID)
      env.drawCard(ctx, t2x, 40, t2w, 126, 10, P.surface2, P.teal, 2);
      ctx.fillStyle = P.teal; ctx.fillRect(t2x, 40, t2w, 26);
      ctx.fillStyle = P.textInvert; ctx.font = "700 11px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Milk_Records (Foreign Key: Cow_ID 🔗)", t2x + t2w / 2, 57);
      milks.forEach(function (mk, i) {
        var ry = 72 + i * 22, match = mk.cow === selCow;
        ctx.fillStyle = match ? P.tealLight : "transparent";
        if (match) ctx.fillRect(t2x + 6, ry - 4, t2w - 12, 20);
        ctx.fillStyle = match ? P.teal : P.textMuted; ctx.font = (match ? "700" : "500") + " 11px " + P.fontMono; ctx.textAlign = "left";
        ctx.fillText(mk.cow + "  |  " + mk.d + "  |  " + mk.y, t2x + 14, ry + 10);
      });

      // Table 3 (Bottom Right): Health_Log (FK: Cow_ID)
      env.drawCard(ctx, t2x, 178, t2w, 126, 10, P.surface2, P.purple, 2);
      ctx.fillStyle = P.purple; ctx.fillRect(t2x, 178, t2w, 26);
      ctx.fillStyle = P.textInvert; ctx.font = "700 11px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText("Health_Log (Foreign Key: Cow_ID 🔗)", t2x + t2w / 2, 195);
      healths.forEach(function (hl, i) {
        var ry = 210 + i * 22, match = hl.cow === selCow;
        ctx.fillStyle = match ? P.purpleLight : "transparent";
        if (match) ctx.fillRect(t2x + 6, ry - 4, t2w - 12, 20);
        ctx.fillStyle = match ? P.purple : P.textMuted; ctx.font = (match ? "700" : "500") + " 11px " + P.fontMono; ctx.textAlign = "left";
        ctx.fillText(hl.cow + "  |  " + hl.tx, t2x + 14, ry + 10);
      });

      // Live SQL Bar at bottom
      env.drawCard(ctx, 20, 316, w - 40, h - 330, 10, P.surface, P.blue, 2);
      ctx.fillStyle = P.blue; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "left";
      ctx.fillText("SQL: SELECT * FROM Milk_Records JOIN Health_Log USING (Cow_ID) WHERE Cow_ID = '" + selCow + "';", 32, 344);

      return {
        readouts: [
          { label: "Primary Key (PK)", value: "Cow_ID (Unique!)", tone: "accent" },
          { label: "Relationship", value: "One-to-Many (1 : N)", tone: "purple" },
          { label: "Selected Record", value: selCow, tone: "teal" },
          { label: "RDBMS Benefit", value: "Zero Duplicate Data!", tone: "ok" }
        ],
        insight: "<b>Click any cow in Animal_Master!</b> A <b>Primary Key (`Cow_ID`)</b> uniquely identifies each animal and links via <b>Foreign Keys</b> to unlimited Milk & Health records (1:N relationship) — the exact database backbone of India's <b>INAPH / Bharat Pashudhan</b> portal!",
        formula: "Primary Key (Unique, NOT NULL)  ──(1:N)──▶  Foreign Key   |   SQL: SELECT · FROM · WHERE · GROUP BY"
      };
    }

    // mode === "excel_live" (u1-t22, p1-t11): REAL Interactive Editable MS-Excel Sheet!
    if (!st.custom.trt) st.custom.trt = [14.2, 16.8, 15.5, 18.1, 13.9, 17.4];
    var trt = st.custom.trt;
    var ctrl = [12.5, 13.1, 14.0, 13.8, 12.9, 14.2];
    var fnName = st.params.formula || "TTEST";
    var m1 = env.math.mean(trt), s1 = env.math.sd(trt, true);
    var m2 = env.math.mean(ctrl), s2 = env.math.sd(ctrl, true);
    var sp2 = ((5 * s1 * s1) + (5 * s2 * s2)) / 10;
    var tVal = (m1 - m2) / Math.sqrt(Math.max(0.0001, sp2 * (2 / 6)));
    var sigT = Math.abs(tVal) > env.math.tCrit(10, 0.05);

    var outVal = fnName === "AVERAGE" ? m1.toFixed(2) + " L"
      : (fnName === "STDEV.S" ? s1.toFixed(2) + " L"
      : (fnName === "TTEST" ? "t = " + tVal.toFixed(2) + (sigT ? " (Sig *)" : " (NS)") : "CV = " + ((s1 / m1) * 100).toFixed(1) + "%"));
    var syntax = fnName === "AVERAGE" ? "=AVERAGE(B2:B7)"
      : (fnName === "STDEV.S" ? "=STDEV.S(B2:B7)"
      : (fnName === "TTEST" ? "=T.TEST(B2:B7, C2:C7, 2, 2)" : "=(STDEV.S(B2:B7)/AVERAGE(B2:B7))*100"));

    var padX = 22, cw = (w - padX * 2) / 4, rh = 38;
    env.drawCard(ctx, padX, 12, w - padX * 2, 34, 8, P.surface2, P.blue, 1.5);
    ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "left";
    ctx.fillText("fx  " + syntax + "   →   " + outVal, padX + 12, 34);

    var hdrs = ["Cow ID (A)", "Diet Yield (B) — Click +1!", "Control (C)", "Breed (D)"];
    var ids = ["IVRI-101", "IVRI-102", "IVRI-103", "IVRI-104", "IVRI-105", "IVRI-106"];
    var brs = ["Sahiwal", "Sahiwal", "Vrindavani", "Vrindavani", "Tharparkar", "Vrindavani"];
    var y0 = 58;
    hdrs.forEach(function (hd, c) {
      ctx.fillStyle = P.blueLight; ctx.fillRect(padX + c * cw, y0, cw, rh);
      ctx.strokeStyle = P.borderStrong; ctx.strokeRect(padX + c * cw, y0, cw, rh);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText(hd, padX + c * cw + cw / 2, y0 + 24);
    });

    for (var r = 0; r < 6; r++) {
      var rowVals = [ids[r], trt[r].toFixed(1), ctrl[r].toFixed(1), brs[r]];
      for (var c2 = 0; c2 < 4; c2++) {
        var cx = padX + c2 * cw, cy = y0 + (r + 1) * rh;
        var hl = c2 === 1 || (c2 === 2 && fnName === "TTEST");
        ctx.fillStyle = hl ? P.tealLight : P.surface;
        ctx.fillRect(cx, cy, cw, rh);
        ctx.strokeStyle = P.border; ctx.strokeRect(cx, cy, cw, rh);
        ctx.fillStyle = c2 === 1 ? P.blue : P.text;
        ctx.font = (c2 === 1 || c2 === 2 ? "700 13px " + P.fontMono : "500 12px " + P.fontSans);
        ctx.textAlign = "center";
        ctx.fillText(rowVals[c2], cx + cw / 2, cy + 24);
        if (c2 === 1) {
          (function (rowIdx) {
            env.addHit({ x: cx, y: cy, w: cw, h: rh, onClick: function (s) {
              var arr = (s.custom.trt || trt).slice();
              arr[rowIdx] = arr[rowIdx] >= 22 ? 12.0 : Number((arr[rowIdx] + 1.5).toFixed(1));
              s.custom.trt = arr;
            }});
          })(r);
        }
      }
    }

    return {
      readouts: [
        { label: "Live Formula", value: syntax.split("(")[0] + "(…)", tone: "accent" },
        { label: "Live Output", value: outVal, tone: sigT ? "ok" : "warn" },
        { label: "Diet Mean vs Ctrl", value: m1.toFixed(1) + " vs " + m2.toFixed(1) + " L", tone: "teal" },
        { label: "Live t-Stat (df=10)", value: tVal.toFixed(2) + (sigT ? " *" : " NS"), tone: sigT ? "ok" : "danger" }
      ],
      insight: "<b>Click any blue number in Column B!</b> Every tap edits that cow's yield and <b>LIVE recalculates</b> Excel's <code>=AVERAGE</code>, <code>=STDEV.S</code>, and two-sample <code>=T.TEST</code> right in front of you!",
      formula: "Excel: =AVERAGE(range) · =STDEV.S(range) · =T.TEST(arr1, arr2, tails, type) · =CORREL(x, y)"
    };
  });
})();
