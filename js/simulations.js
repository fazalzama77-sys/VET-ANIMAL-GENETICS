/* ============================================================
   simulations.js — Interactive Visual Lab & Simulation Engine
   Animal Genetics and Breeding Studio (100% Offline, Vanilla JS)
   ------------------------------------------------------------
   Provides:
   - Registry for per-topic simulation configs (Units 1–3 + Practicals)
   - HiDPI Canvas manager, Play/Pause/Reset/Step loop, ResizeObserver
   - Expand Full-Screen Modal & clean unmount() on route change
   - Token-driven Canvas color palette (reads tokens.css live)
   - 100% textbook-accurate statistical, genetic & breeding math library
   - 15 interactive 2D visualizers (3D renderers register from simulations-3d.js)
   ============================================================ */

window.simRegistry = window.simRegistry || {};

window.simEngine = (function () {
  "use strict";

  var renderers = {};
  var activeInstance = null;
  var modalOverlay = null;
  var themeObserver = null;

  /* ============================================================
     1. TOKEN-BASED PALETTE (Reads tokens.css — zero hardcoded hex)
     ============================================================ */
  function getPalette() {
    var cs = getComputedStyle(document.documentElement);
    function v(name) {
      return (cs.getPropertyValue(name) || "").trim();
    }
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
      isDark: isDark,
      blue: v("--ivri-blue"),
      blueDark: v("--ivri-blue-dark"),
      blueLight: v("--ivri-blue-light"),
      teal: v("--ivri-teal"),
      tealLight: v("--ivri-teal-light"),
      purple: v("--ivri-purple"),
      purpleLight: v("--ivri-purple-light"),
      amber: v("--ivri-amber"),
      amberFill: v("--ivri-amber-fill"),
      amberLight: v("--ivri-amber-light"),
      coral: v("--ivri-coral"),
      sage: v("--ivri-sage"),
      ok: v("--ok"),
      okSoft: v("--ok-soft"),
      warn: v("--warn"),
      warnSoft: v("--warn-soft"),
      danger: v("--danger"),
      dangerSoft: v("--danger-soft"),
      info: v("--info"),
      infoSoft: v("--info-soft"),
      bg: v("--bg"),
      bgAlt: v("--bg-alt"),
      surface: v("--surface"),
      surface2: v("--surface-2"),
      text: v("--text"),
      textMuted: v("--text-muted"),
      textFaint: v("--text-faint"),
      textInvert: v("--text-invert"),
      border: v("--border"),
      borderStrong: v("--border-strong"),
      accent: v("--accent") || v("--ivri-blue"),
      fontSans: v("--font-sans") || "sans-serif",
      fontMono: v("--font-mono") || "monospace"
    };
  }

  /* ============================================================
     2. TEXTBOOK-ACCURATE MATH & BIOSTATISTICS LIBRARY
     ============================================================ */
  var math = {
    mean: function (arr) {
      if (!arr.length) return 0;
      var s = 0;
      for (var i = 0; i < arr.length; i++) s += arr[i];
      return s / arr.length;
    },
    median: function (arr) {
      if (!arr.length) return 0;
      var a = arr.slice().sort(function (x, y) { return x - y; });
      var m = Math.floor(a.length / 2);
      return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
    },
    mode: function (arr) {
      if (!arr.length) return 0;
      var freq = {}, best = arr[0], maxF = 0;
      for (var i = 0; i < arr.length; i++) {
        var k = Math.round(arr[i] * 2) / 2;
        freq[k] = (freq[k] || 0) + 1;
        if (freq[k] > maxF) { maxF = freq[k]; best = k; }
      }
      return best;
    },
    variance: function (arr, sample) {
      if (arr.length < 2) return 0;
      var m = math.mean(arr), ss = 0;
      for (var i = 0; i < arr.length; i++) ss += (arr[i] - m) * (arr[i] - m);
      return ss / (sample === false ? arr.length : arr.length - 1);
    },
    sd: function (arr, sample) {
      return Math.sqrt(math.variance(arr, sample));
    },
    sem: function (arr) {
      return arr.length ? math.sd(arr, true) / Math.sqrt(arr.length) : 0;
    },
    cv: function (arr) {
      var m = math.mean(arr);
      return m ? (math.sd(arr, true) / Math.abs(m)) * 100 : 0;
    },
    erf: function (x) {
      var sign = x < 0 ? -1 : 1;
      x = Math.abs(x);
      var t = 1 / (1 + 0.3275911 * x);
      var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
      return sign * y;
    },
    normalPDF: function (x, mu, sigma) {
      var z = (x - mu) / sigma;
      return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
    },
    normalCDF: function (z) {
      return 0.5 * (1 + math.erf(z / Math.SQRT2));
    },
    invNormal: function (p) {
      if (p <= 0) return -4;
      if (p >= 1) return 4;
      var a1 = -3.969683028665376e1, a2 = 2.209460984245205e2, a3 = -2.759285104469687e2;
      var a4 = 1.383577518672690e2, a5 = -3.066479806614716e1, a6 = 2.506628277459239e0;
      var b1 = -5.447609879822406e1, b2 = 1.615858368580409e2, b3 = -1.556989798598866e2;
      var b4 = 6.680131188771972e1, b5 = -1.328068155288572e1;
      var c1 = -7.784894002430293e-3, c2 = -3.223964580411365e-1, c3 = -2.400758277161838e0;
      var c4 = -2.549732539343734e0, c5 = 4.374664141464968e0, c6 = 2.938163982698783e0;
      var d1 = 7.784695709041462e-3, d2 = 3.224671290700398e-1, d3 = 2.445134137142996e0, d4 = 3.754408661907416e0;
      var pLow = 0.02425, pHigh = 1 - pLow, q, r;
      if (p < pLow) {
        q = Math.sqrt(-2 * Math.log(p));
        return (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
      } else if (p <= pHigh) {
        q = p - 0.5; r = q * q;
        return (((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q / (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1);
      } else {
        q = Math.sqrt(-2 * Math.log(1 - p));
        return -(((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
      }
    },
    selectionIntensity: function (p) {
      p = Math.max(0.005, Math.min(0.995, p));
      var z = math.invNormal(1 - p);
      return math.normalPDF(z, 0, 1) / p;
    },
    logGamma: function (z) {
      var g = 7, p = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
        -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
      if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - math.logGamma(1 - z);
      z -= 1;
      var x = p[0];
      for (var i = 1; i < g + 2; i++) x += p[i] / (z + i);
      var t = z + g + 0.5;
      return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
    },
    binomialPMF: function (n, k, p) {
      if (k < 0 || k > n) return 0;
      if (p <= 0) return k === 0 ? 1 : 0;
      if (p >= 1) return k === n ? 1 : 0;
      var logC = math.logGamma(n + 1) - math.logGamma(k + 1) - math.logGamma(n - k + 1);
      return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
    },
    poissonPMF: function (k, lam) {
      if (k < 0) return 0;
      if (lam <= 0) return k === 0 ? 1 : 0;
      return Math.exp(k * Math.log(lam) - lam - math.logGamma(k + 1));
    },
    tPDF: function (t, df) {
      var c = Math.exp(math.logGamma((df + 1) / 2) - math.logGamma(df / 2)) / Math.sqrt(df * Math.PI);
      return c * Math.pow(1 + (t * t) / df, -(df + 1) / 2);
    },
    chiSqPDF: function (x, df) {
      if (x <= 0) return 0;
      var k = df / 2;
      return Math.exp((k - 1) * Math.log(x) - x / 2 - k * Math.log(2) - math.logGamma(k));
    },
    tCrit: function (df, alpha) {
      var t05 = [12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228,
        2.201, 2.179, 2.160, 2.145, 2.131, 2.120, 2.110, 2.101, 2.093, 2.086,
        2.080, 2.074, 2.069, 2.064, 2.060, 2.056, 2.052, 2.048, 2.045, 2.042];
      var t01 = [63.657, 9.925, 5.841, 4.604, 4.032, 3.707, 3.499, 3.355, 3.250, 3.169,
        3.106, 3.055, 3.012, 2.977, 2.947, 2.921, 2.898, 2.878, 2.861, 2.845,
        2.831, 2.819, 2.807, 2.797, 2.787, 2.779, 2.771, 2.763, 2.756, 2.750];
      var tbl = alpha <= 0.01 ? t01 : t05;
      var d = Math.max(1, Math.round(df));
      if (d <= 30) return tbl[d - 1];
      if (d <= 60) return alpha <= 0.01 ? 2.660 : 2.000;
      return alpha <= 0.01 ? 2.576 : 1.960;
    },
    chiCrit: function (df, alpha) {
      var c05 = [3.841, 5.991, 7.815, 9.488, 11.070, 12.592, 14.067, 15.507, 16.919, 18.307, 19.675, 21.026];
      var c01 = [6.635, 9.210, 11.345, 13.277, 15.086, 16.812, 18.475, 20.090, 21.666, 23.209, 24.725, 26.217];
      var tbl = alpha <= 0.01 ? c01 : c05;
      var d = Math.max(1, Math.min(tbl.length, Math.round(df)));
      return tbl[d - 1];
    },
    fCrit: function (df1, df2, alpha) {
      var z = alpha <= 0.01 ? 2.326 : 1.645;
      if (df1 === 3 && df2 === 12) return alpha <= 0.01 ? 5.95 : 3.49;
      if (df1 === 3 && df2 === 9) return alpha <= 0.01 ? 6.99 : 3.86;
      if (df1 === 2 && df2 === 12) return alpha <= 0.01 ? 6.93 : 3.89;
      if (df1 === 2 && df2 === 15) return alpha <= 0.01 ? 6.36 : 3.68;
      var a = 2 / (9 * df1), b = 2 / (9 * df2);
      var num = (1 - a) * (1 - b) + z * Math.sqrt(a * Math.pow(1 - b, 2) + b * Math.pow(1 - a, 2) - a * b * z * z);
      var den = Math.pow(1 - b, 2) - b * z * z;
      var val = Math.pow(Math.max(0.1, num / Math.max(0.05, den)), 3);
      return Math.max(1.2, val);
    },
    linReg: function (pts) {
      var n = pts.length;
      if (n < 2) return { a: 0, b: 0, r: 0, r2: 0, rho: 0 };
      var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
      for (var i = 0; i < n; i++) {
        sx += pts[i].x; sy += pts[i].y;
        sxx += pts[i].x * pts[i].x; syy += pts[i].y * pts[i].y; sxy += pts[i].x * pts[i].y;
      }
      var mx = sx / n, my = sy / n;
      var num = sxy - n * mx * my;
      var dx = sxx - n * mx * mx, dy = syy - n * my * my;
      var b = dx > 1e-9 ? num / dx : 0;
      var a = my - b * mx;
      var r = (dx > 1e-9 && dy > 1e-9) ? Math.max(-1, Math.min(1, num / Math.sqrt(dx * dy))) : 0;
      function ranks(vals) {
        var idx = vals.map(function (v, i) { return { v: v, i: i }; }).sort(function (u, w) { return u.v - w.v; });
        var rk = new Array(vals.length);
        for (var j = 0; j < idx.length; j++) rk[idx[j].i] = j + 1;
        return rk;
      }
      var rx = ranks(pts.map(function (p) { return p.x; }));
      var ry = ranks(pts.map(function (p) { return p.y; }));
      var sd2 = 0;
      for (var k = 0; k < n; k++) sd2 += (rx[k] - ry[k]) * (rx[k] - ry[k]);
      var rho = Math.max(-1, Math.min(1, 1 - (6 * sd2) / (n * (n * n - 1))));
      return { a: a, b: b, r: r, r2: r * r, rho: rho };
    }
  };

  /* ============================================================
     3. CANVAS DRAWING UTILITIES (Crisp HiDPI, Large Readable Fonts)
     ============================================================ */
  function setupCanvas(canvas) {
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(canvas.minPlotWidth || 820, Math.round(rect.width || 820));
    var h = Math.max(400, Math.round(rect.height || 400));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function drawBg(ctx, w, h, P) {
    ctx.fillStyle = P.surface;
    ctx.fillRect(0, 0, w, h);
  }

  function drawAxes(ctx, pad, w, h, P, xLabel, yLabel) {
    var x0 = pad.l, y0 = h - pad.b, x1 = w - pad.r, y1 = pad.t;
    ctx.strokeStyle = P.borderStrong;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x0, y1);
    ctx.lineTo(x0, y0);
    ctx.lineTo(x1, y0);
    ctx.stroke();

    ctx.fillStyle = P.textMuted;
    ctx.font = "600 13px " + P.fontSans;
    if (xLabel) {
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(xLabel, (x0 + x1) / 2, h - 6);
    }
    if (yLabel) {
      ctx.save();
      ctx.translate(16, (y0 + y1) / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(yLabel, 0, 0);
      ctx.restore();
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width, headLen) {
    var hl = headLen || 9;
    var ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 2.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - Math.cos(ang) * (hl * 0.6), y2 - Math.sin(ang) * (hl * 0.6));
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - Math.PI / 6), y2 - hl * Math.sin(ang - Math.PI / 6));
    ctx.lineTo(x2 - hl * Math.cos(ang + Math.PI / 6), y2 - hl * Math.sin(ang + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBadge(ctx, x, y, text, bg, fg, align) {
    ctx.save();
    ctx.font = "700 11px sans-serif";
    var tw = ctx.measureText(text).width;
    var bw = tw + 16, bh = 22;
    var bx = align === "left" ? x : (align === "right" ? x - bw : x - bw / 2);
    var by = y - bh / 2;
    roundRect(ctx, bx, by, bw, bh, 11);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, bx + bw / 2, y + 0.5);
    ctx.restore();
    return { x: bx, y: by, w: bw, h: bh };
  }

  function drawCard(ctx, x, y, w, h, r, bg, stroke, lw) {
    ctx.save();
    roundRect(ctx, x, y, w, h, r || 10);
    if (bg) { ctx.fillStyle = bg; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
    ctx.restore();
  }

  function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
    var words = String(text || "").split(/\s+/);
    var line = "", lines = [];
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    if (maxLines && lines.length > maxLines) lines = lines.slice(0, maxLines);
    for (var j = 0; j < lines.length; j++) {
      ctx.fillText(lines[j], x, y + j * lineH);
    }
    return lines.length;
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getLockedMap() {
    try { return JSON.parse(localStorage.getItem("vgen-sim-locks") || "{}") || {}; }
    catch (e) { return {}; }
  }
  function isTopicLocked(id) { return !!getLockedMap()[id]; }
  function markTopicLocked(id) {
    try {
      var m = getLockedMap();
      m[id] = Date.now();
      localStorage.setItem("vgen-sim-locks", JSON.stringify(m));
    } catch (e) {}
  }

  /* ============================================================
     4. CORE ENGINE LIFECYCLE (Mount / Unmount / Expand Modal)
     ============================================================ */
  function registerRenderer(name, fn) { renderers[name] = fn; }
  function registerTopic(topicId, config) { window.simRegistry[topicId] = config; }
  function registerTopics(map) {
    for (var k in map) {
      if (Object.prototype.hasOwnProperty.call(map, k)) window.simRegistry[k] = map[k];
    }
  }

  function buildLabDOM(topicId, cfg, isModal) {
    var controls = cfg.controls || [];
    var hasControls = controls.length > 0;
    var hasChallenge = !!(cfg.challenge && cfg.challenge.options && cfg.challenge.options.length > 0);
    var is3D = !!cfg.is3D;
    var locked = isTopicLocked(topicId);
    var idSuffix = isModal ? "-modal" : "";

    var controlsHtml = "";
    if (hasControls) {
      controlsHtml = '<div class="sim-controls">' + controls.map(function (c) {
        var domId = "sim-ctrl-" + escHtml(c.id) + idSuffix;
        if (c.type === "slider") {
          return '<div class="sim-control">' +
            '<div class="sim-control__top">' +
              '<label class="sim-control__label" for="' + domId + '">' + escHtml(c.label) + '</label>' +
              '<span class="sim-control__val" data-val-for="' + escHtml(c.id) + '">' + escHtml(c.format ? c.format(c.value) : c.value) + '</span>' +
            '</div>' +
            '<input class="sim-slider" id="' + domId + '" type="range" data-ctrl="' + escHtml(c.id) + '" min="' + c.min + '" max="' + c.max + '" step="' + (c.step || 1) + '" value="' + c.value + '">' +
          '</div>';
        } else if (c.type === "select") {
          return '<div class="sim-control">' +
            '<div class="sim-control__top"><label class="sim-control__label" for="' + domId + '">' + escHtml(c.label) + '</label></div>' +
            '<select class="sim-select" id="' + domId + '" data-ctrl="' + escHtml(c.id) + '">' +
              c.options.map(function (o) {
                var val = typeof o === "object" ? o.value : o;
                var lbl = typeof o === "object" ? o.label : o;
                return '<option value="' + escHtml(val) + '"' + (String(val) === String(c.value) ? ' selected' : '') + '>' + escHtml(lbl) + '</option>';
              }).join("") +
            '</select>' +
          '</div>';
        } else if (c.type === "toggle") {
          return '<div class="sim-control">' +
            '<div class="sim-control__top"><span class="sim-control__label">' + escHtml(c.label) + '</span></div>' +
            '<div class="sim-toggle-group" data-toggle-ctrl="' + escHtml(c.id) + '">' +
              c.options.map(function (o) {
                var val = typeof o === "object" ? o.value : o;
                var lbl = typeof o === "object" ? o.label : o;
                return '<button type="button" class="sim-toggle-pill' + (String(val) === String(c.value) ? ' is-active' : '') + '" data-val="' + escHtml(val) + '">' + escHtml(lbl) + '</button>';
              }).join("") +
            '</div>' +
          '</div>';
        }
        return "";
      }).join("") + '</div>';
    }

    var tip = is3D ? "Drag to rotate" : ({
      central_dispersion: "Drag across the graph to change one yield",
      corr_regression: "Tap the plot to add a point",
      u2_gene_pool_hwe: "Tap a cow to change its genotype",
      u1_parameter_vs_statistic: "Tap the sample button to draw again"
    })[cfg.type];
    if (!is3D && !cfg.interactiveCanvas && /^(central_dispersion|corr_regression)$/.test(cfg.type)) tip = "";
    return '<section class="sim-lab" aria-label="Interactive Visual Lab">' +
      '<div class="sim-lab__header">' +
        '<div class="sim-lab__title-wrap">' +
          '<span class="sim-lab__badge">' + (is3D ? '🧊 3D Interactive Lab' : '✨ Interactive Lab') + '</span>' +
          '<h3 class="sim-lab__title">' + escHtml(cfg.goal || cfg.title) + '</h3>' +
          '<span class="sim-lock-pill" data-sim-lock-pill' + (locked ? '' : ' hidden') + '>🏆 Mastered!</span>' +
        '</div>' +
        '<div class="sim-lab__actions">' +
          (is3D ? '<button type="button" class="sim-btn sim-btn--primary" data-sim-act="play">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>Play</span></button>' : '') +
          '<button type="button" class="sim-btn" data-sim-act="reset" title="Reset">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg><span>Reset</span></button>' +
          '<button type="button" class="sim-btn" data-sim-act="' + (isModal ? 'close-modal' : 'expand') + '" title="' + (isModal ? 'Close' : 'Expand') + '">' +
            (isModal
              ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg><span>Close</span>'
              : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg><span>Expand</span>') +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="sim-guide">' +
        '<div class="sim-guide__copy" aria-live="polite" aria-atomic="true">' +
          '<strong data-sim-progress></strong><span data-sim-caption-body></span>' +
        '</div>' +
        '<div class="sim-guide__nav">' +
          '<button type="button" class="sim-btn" data-sim-act="back">Back</button>' +
          '<button type="button" class="sim-btn sim-btn--primary" data-sim-act="next"></button>' +
        '</div>' +
      '</div>' +
      '<div class="sim-tools">' +
        '<span>' + (tip || "Tap Next to see what changes") + '</span>' +
        '<button type="button" class="sim-btn" data-sim-act="zoom">Zoom in</button>' +
      '</div>' +
      '<div class="sim-lab__stage">' +
        '<canvas aria-label="' + escHtml(cfg.title) + '" class="sim-lab__canvas' + (is3D ? ' sim-lab__canvas--3d' : (cfg.interactiveCanvas ? ' sim-lab__canvas--interactive' : '')) + '"></canvas>' +
      '</div>' +
      (hasControls ? '<details class="sim-options"><summary>Try it yourself</summary>' + controlsHtml + '</details>' : '') +
      '<details class="sim-study"><summary>See results and study notes</summary>' +
      '<div class="sim-guide__copy sim-detail" data-study></div>' +
      '<div class="sim-readouts" data-sim-readouts></div>' +
      '<details class="sim-data" hidden><summary>View data table</summary><div class="sim-bench" data-sim-bench></div></details>' +
      '<div class="sim-foot">' +
        '<div class="sim-foot__group">' +
          (hasChallenge ? '<button type="button" class="sim-foot-btn ' + (locked ? 'sim-foot-btn--done' : 'sim-foot-btn--quiz') + '" data-sim-pop="check">' + (locked ? 'Quiz complete' : 'Try a quiz') + '</button>' : '') +
          '<button type="button" class="sim-foot-btn" data-sim-pop="formula">Notes &amp; formula</button>' +
        '</div>' +
      '</div>' +
      (hasChallenge ? '<div class="sim-pop" data-sim-pop-panel="check" hidden><div class="sim-challenge' + (locked ? ' is-locked' : '') + '" data-sim-challenge></div></div>' : '') +
      '<div class="sim-pop" data-sim-pop-panel="formula" hidden>' +
        '<div class="sim-insight">' +
          '<p class="sim-insight__text" data-sim-insight-text></p>' +
          '<div class="sim-insight__formula" data-sim-insight-formula hidden></div>' +
        '</div>' +
      '</div></details>' +
    '</section>';
  }

  function createController(container, topicId, cfg, sharedState, isModal) {
    container.innerHTML = buildLabDOM(topicId, cfg, isModal);
    var root = container.querySelector(".sim-lab");
    formatFormulas(root);
    var canvas = root.querySelector(".sim-lab__canvas");
    if (cfg.type === "mendelian_epistasis" || cfg.compareSEM) {
      canvas.minPlotWidth = 510;
      canvas.style.aspectRatio = "510 / 400";
    }
    var readoutsEl = root.querySelector("[data-sim-readouts]");
    var benchEl = root.querySelector("[data-sim-bench]");
    var insightTextEl = root.querySelector("[data-sim-insight-text]");
    var insightFormulaEl = root.querySelector("[data-sim-insight-formula]");
    var progress = root.querySelector("[data-sim-progress]");
    var back = root.querySelector('[data-sim-act="back"]');
    var next = root.querySelector('[data-sim-act="next"]');
    var zoomBtn = root.querySelector('[data-sim-act="zoom"]');
    var stage = root.querySelector(".sim-lab__stage");
    var options = root.querySelector(".sim-options");
    var originalTip = root.querySelector(".sim-tools span").textContent;
    var captionBodyEl = root.querySelector("[data-sim-caption-body]");

    var challengeEl = root.querySelector("[data-sim-challenge]");
    var lockPillEl = root.querySelector("[data-sim-lock-pill]");
    var playBtn = root.querySelector('[data-sim-act="play"]');

    function paintSliderFill(inp) {
      if (!inp || inp.type !== "range") return;
      var mn = parseFloat(inp.min) || 0, mx = parseFloat(inp.max) || 100, v = parseFloat(inp.value) || 0;
      var pct = Math.max(0, Math.min(100, ((v - mn) / Math.max(0.0001, mx - mn)) * 100));
      inp.style.background = "linear-gradient(90deg, var(--accent) 0%, var(--accent) " + pct.toFixed(1) + "%, var(--bg-alt) " + pct.toFixed(1) + "%, var(--bg-alt) 100%)";
    }

    var hasSteps = !!(cfg.steps && cfg.steps.length > 0);

    var st = sharedState || {
      playing: false,
      t: 0,
      step: 0,
      openPop: "",
      rotX: cfg.rotX != null ? cfg.rotX : 0.35,
      rotY: cfg.rotY != null ? cfg.rotY : 0.55,
      zoom: 1,
      params: {},
      custom: {}
    };

    var hitRegions = [];
    var challengeRenderedKey = "";

    function initParams() {
      st.params = {};
      (cfg.controls || []).forEach(function (c) { st.params[c.id] = c.value; });
      if (cfg.steps && cfg.steps[0] && cfg.steps[0].apply) {
        cfg.steps[0].apply(st);
      }
    }
    if (!sharedState) initParams();

    var rafId = null;
    var lastTime = 0;
    var destroyed = false;
    var dragging = false;
    var lastPointer = { x: 0, y: 0 };

    function setPop(popId) {
      st.openPop = popId;
      Array.prototype.forEach.call(root.querySelectorAll("[data-sim-pop]"), function (b) {
        b.classList.toggle("is-open", b.getAttribute("data-sim-pop") === st.openPop);
      });
      Array.prototype.forEach.call(root.querySelectorAll("[data-sim-pop-panel]"), function (p) {
        p.hidden = (p.getAttribute("data-sim-pop-panel") !== st.openPop);
      });
    }

    function updatePlayBtn() {
      if (!playBtn) return;
      playBtn.innerHTML = st.playing
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg><span>Pause</span>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>Play</span>';
    }

    function updateCaption() {
      var custom = st.manual;
      var step = cfg.steps && cfg.steps[st.step];
      var last = hasSteps && st.step === cfg.steps.length - 1;
      var heading = custom ? "Your experiment" : hasSteps ? (last ? "What we learned · " : "Step ") + (st.step + 1) + " of " + cfg.steps.length : "Explore";
      var note = custom ? "You changed the picture. Look below to compare your results with the example."
        : step && step.note || cfg.memoryHook || "";
      if (heading !== progress.textContent) progress.textContent = heading;
      if (captionBodyEl.innerHTML !== note) captionBodyEl.innerHTML = note;
      var study = root.querySelector(".sim-study");
      if (custom && !st.wasManual) study.open = true;
      st.wasManual = custom;
      root.querySelector("[data-study]").textContent = custom ? "" : step.detail;
      next.hidden = !hasSteps;
      back.hidden = !st.step && !custom;
      root.querySelector(".sim-tools span").textContent = stage.classList.contains("is-enlarged") ? "Scroll sideways for details" : custom || last ? (originalTip.startsWith("Tap Next") ? "" : originalTip) : "Tap Next to see what changes";
      back.disabled = !custom && !st.step;
      next.textContent = custom ? "Resume step " + (st.step + 1) : last ? "Start again" : "Next →";
    }

    function syncControlsFromState() {
      (cfg.controls || []).forEach(function (c) {
        var val = st.params[c.id];
        if (c.type === "slider" || c.type === "select") {
          var inp = root.querySelector('[data-ctrl="' + c.id + '"]');
          if (inp) { inp.value = val; paintSliderFill(inp); }
          var badge = root.querySelector('[data-val-for="' + c.id + '"]');
          if (badge) badge.textContent = c.format ? c.format(val) : val;
        } else if (c.type === "toggle") {
          var grp = root.querySelector('[data-toggle-ctrl="' + c.id + '"]');
          if (grp) {
            Array.prototype.forEach.call(grp.querySelectorAll(".sim-toggle-pill"), function (b) {
              b.classList.toggle("is-active", b.getAttribute("data-val") === String(val));
            });
          }
        }
      });
      updateCaption();
      updatePlayBtn();
    }

    function setReadouts(items) {
      if (!readoutsEl) return;
      if (!items || !items.length) { readoutsEl.hidden = true; return; }
      readoutsEl.hidden = false;
      if (!st.manual) {
        st.reference = {};
        items.forEach(function (item) { st.reference[item.label] = item.value; });
      }
      readoutsEl.innerHTML = items.map(function (r) {
        var previous = st.reference && st.reference[r.label];
        var compare = st.manual && previous != null && previous !== r.value;
        return '<div class="sim-readout' + (r.tone ? ' sim-readout--' + r.tone : '') + '">' +
          '<span class="sim-readout__label">' + escHtml(r.label) + ':</span>' +
          '<span class="sim-readout__value">' + escHtml(r.value) + '</span>' +
          (compare ? '<small>Guided value ' + escHtml(previous) + '</small>' : '') +
        '</div>';
      }).join("");
      if (readoutsEl.textContent.includes("_")) formatFormulas(readoutsEl);
    }

    function setBench(html) {
      if (!benchEl) return;
      benchEl.parentElement.hidden = !html;
      benchEl.innerHTML = html || "";
    }

    function setChallenge(ch) {
      if (!challengeEl) return;
      var activeCh = ch || cfg.challenge || null;
      if (!activeCh || !activeCh.options || !activeCh.options.length) return;
      var key = activeCh.q;
      if (challengeRenderedKey === key) return;
      challengeRenderedKey = key;
      var locked = isTopicLocked(topicId);
      challengeEl.classList.toggle("is-locked", locked);
      challengeEl.innerHTML =
        '<p class="sim-challenge__q">' + escHtml(activeCh.q) + '</p>' +
        '<div class="sim-challenge__opts">' +
          activeCh.options.map(function (opt, idx) {
            return '<button type="button" class="sim-challenge__opt" data-ch-idx="' + idx + '">' + escHtml(opt.label) + '</button>';
          }).join("") +
        '</div>' +
        '<div class="sim-challenge__fb" data-ch-fb hidden></div>';

      formatFormulas(challengeEl);
      var optsWrap = challengeEl.querySelector(".sim-challenge__opts");
      var fbEl = challengeEl.querySelector("[data-ch-fb]");
      optsWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-ch-idx]");
        if (!btn) return;
        var idx = Number(btn.getAttribute("data-ch-idx"));
        var opt = activeCh.options[idx];
        if (!opt) return;
        Array.prototype.forEach.call(optsWrap.querySelectorAll(".sim-challenge__opt"), function (b) {
          b.classList.remove("is-wrong", "is-correct");
        });
        fbEl.hidden = false;
        if (opt.correct) {
          btn.classList.add("is-correct");
          challengeEl.classList.add("is-locked");
          if (lockPillEl) lockPillEl.hidden = false;
          var popBtn = root.querySelector('[data-sim-pop="check"]');
          if (popBtn) {
            popBtn.classList.remove("sim-foot-btn--quiz");
            popBtn.classList.add("sim-foot-btn--done");
            popBtn.textContent = "Quiz complete";
          }
          markTopicLocked(topicId);
          fbEl.className = "sim-challenge__fb is-ok";
          fbEl.innerHTML = "Correct. " + (opt.explain || activeCh.explain || "");
        } else {
          btn.classList.add("is-wrong");
          fbEl.className = "sim-challenge__fb is-err";
          fbEl.innerHTML = "Try again. " + (opt.explain || "");
        }
        formatFormulas(fbEl);
      });
    }

    function setInsight(text, formula) {
      if (insightTextEl) {
        insightTextEl.innerHTML = text || cfg.insight || "";
        formatFormulas(insightTextEl);
      }
      if (insightFormulaEl) {
        if (formula || cfg.formula) {
          insightFormulaEl.hidden = false;
          insightFormulaEl.textContent = formula || cfg.formula;
          formatFormulas(insightFormulaEl);
        } else {
          insightFormulaEl.hidden = true;
        }
      }
    }

    var rendererFn = renderers[cfg.type];

    function renderFrame(animationOnly) {
      if (destroyed) return;
      var dim = setupCanvas(canvas);
      var P = getPalette();
      hitRegions = [];
      drawBg(dim.ctx, dim.w, dim.h, P);
      if (rendererFn) {
        var out = rendererFn({
          ctx: dim.ctx, w: dim.w, h: dim.h, P: P, state: st, cfg: cfg, math: math,
          drawAxes: drawAxes, roundRect: roundRect, drawArrow: drawArrow,
          drawBadge: drawBadge, drawCard: drawCard, wrapText: wrapText,
          escHtml: escHtml,
          addHit: function (r) { hitRegions.push(r); }
        });
        if (out && animationOnly !== true) {
          if (out.readouts) setReadouts(out.readouts);
          if (out.bench !== undefined) setBench(out.bench);

          setChallenge(out.challenge);
          if (out.insight !== undefined || out.formula !== undefined) {
            setInsight(out.insight, out.formula);
          }
        }
      }
    }

    function tick(now) {
      if (destroyed) return;
      if (!isModal && modalCtrl) { rafId = null; return; }
      if (!lastTime) lastTime = now;
      var dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (st.playing) {
        st.t += dt;
        if (cfg.is3D && !dragging) st.rotY += dt * 0.45;
        renderFrame(true);
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function startLoop() {
      if (!rafId && st.playing) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    Array.prototype.forEach.call(root.querySelectorAll("[data-ctrl]"), function (inp) {
      var id = inp.getAttribute("data-ctrl");
      var ctrlDef = (cfg.controls || []).filter(function (c) { return c.id === id; })[0];
      inp.addEventListener("input", function () {
        var val = ctrlDef && ctrlDef.type === "slider" ? parseFloat(inp.value) : inp.value;
        st.params[id] = val;
        st.manual = true;
        updateCaption();
        paintSliderFill(inp);
        var badge = root.querySelector('[data-val-for="' + id + '"]');
        if (badge) badge.textContent = ctrlDef && ctrlDef.format ? ctrlDef.format(val) : val;
        renderFrame();
      });
    });

    Array.prototype.forEach.call(root.querySelectorAll("[data-toggle-ctrl]"), function (grp) {
      var id = grp.getAttribute("data-toggle-ctrl");
      grp.addEventListener("click", function (e) {
        var btn = e.target.closest(".sim-toggle-pill");
        if (!btn) return;
        st.params[id] = btn.getAttribute("data-val");
        st.manual = true;
        updateCaption();
        syncControlsFromState();
        renderFrame();
      });
    });

    function goToStep(idx) {
      if (!hasSteps) return;
      st.step = Math.max(0, Math.min(cfg.steps.length - 1, idx));
      st.manual = false;
      st.custom = {};
      initParams();
      // Some presets change just one field of the previous example.
      for (var i = 1; i <= st.step; i++) cfg.steps[i].apply(st);
      if (options) options.open = false;
      root.querySelector(".sim-study").open = false;
      setPop("");
      syncControlsFromState();
      renderFrame();
    }

    root.addEventListener("click", function (e) {
      var popBtn = e.target.closest("[data-sim-pop]");
      if (popBtn) {
        var panel = popBtn.getAttribute("data-sim-pop");
        setPop(st.openPop === panel ? "" : panel);
        if (st.openPop) root.querySelector('[data-sim-pop-panel="' + panel + '"]').scrollIntoView({block:"nearest"});
        return;
      }
      var btn = e.target.closest("[data-sim-act]");
      if (!btn) return;
      var act = btn.getAttribute("data-sim-act");
      if (act === "next") {
        goToStep(st.manual ? st.step : (st.step + 1) % cfg.steps.length);
      } else if (act === "back") {
        goToStep(st.step - 1);
      } else if (act === "zoom") {
        var enlarged = stage.classList.toggle("is-enlarged");
        root.querySelector(".sim-tools span").textContent = enlarged ? "Scroll sideways for details" : originalTip;
        zoomBtn.textContent = enlarged ? "Zoom out" : "Zoom in";
        renderFrame();
        stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
      } else if (act === "play") {
        st.playing = !st.playing;
        updatePlayBtn();
        if (st.playing) startLoop();
      } else if (act === "reset") {
        st.playing = st.manual = false;
        stage.classList.remove("is-enlarged");
        root.querySelector(".sim-tools span").textContent = originalTip;
        zoomBtn.textContent = "Zoom in";
        root.querySelectorAll("details").forEach(function (d) { d.open = false; });
        setPop("");
        st.t = 0;
        st.step = 0;
        st.rotX = cfg.rotX != null ? cfg.rotX : 0.35;
        st.rotY = cfg.rotY != null ? cfg.rotY : 0.55;
        st.zoom = 1;
        st.custom = {};
        initParams();
        syncControlsFromState();
        renderFrame();
      } else if (act === "expand") {
        openModal(topicId, cfg, st);
      } else if (act === "close-modal") {
        closeModal();
      }
    });

    function getCanvasPos(ev) {
      var rect = canvas.getBoundingClientRect();
      var cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
      var cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
      var w = Math.max(canvas.minPlotWidth || 820, Math.round(rect.width)), h = Math.max(400, Math.round(rect.height));
      return { x: (cx - rect.left) * w / rect.width, y: (cy - rect.top) * h / rect.height, w: w, h: h };
    }

    function hitTest(pos) {
      for (var i = hitRegions.length - 1; i >= 0; i--) {
        var r = hitRegions[i];
        if (r.r != null) {
          var dx = pos.x - r.cx, dy = pos.y - r.cy;
          if (dx * dx + dy * dy <= r.r * r.r) return r;
        } else if (pos.x >= r.x && pos.x <= r.x + r.w && pos.y >= r.y && pos.y <= r.y + r.h) {
          return r;
        }
      }
      return null;
    }

    function onDown(ev) {
      if (stage.classList.contains("is-enlarged") && ev.pointerType === "touch") return;

      var pos = getCanvasPos(ev);
      var hit = hitTest(pos);
      if (hit && hit.onClick) {
        st.manual = true;
        hit.onClick(st, cfg, math);
        syncControlsFromState();
        renderFrame();
        return;
      }
      if (cfg.is3D) {
        dragging = true;
        lastPointer = pos;
      } else if (cfg.interactiveCanvas && rendererFn && rendererFn.onPointerDown) {
        dragging = true;
        st.manual = true;
        rendererFn.onPointerDown(pos, st, cfg, math);
        syncControlsFromState();
        renderFrame();
      }
    }

    function onMove(ev) {
      var pos = getCanvasPos(ev);
      if (!dragging) {
        if (!cfg.is3D && hitRegions.length) {
          canvas.style.cursor = hitTest(pos) ? "pointer" : (cfg.interactiveCanvas ? "crosshair" : "default");
        }
        return;
      }
      if (cfg.is3D) {
        ev.preventDefault();
        st.rotY += (pos.x - lastPointer.x) * 0.01;
        st.rotX = Math.max(-1.3, Math.min(1.3, st.rotX + (pos.y - lastPointer.y) * 0.01));
        lastPointer = pos;
        renderFrame();
      } else if (cfg.interactiveCanvas && rendererFn && rendererFn.onPointerMove) {
        ev.preventDefault();
        rendererFn.onPointerMove(pos, st, cfg, math);
        syncControlsFromState();
        renderFrame();
      }
    }

    function onUp() { dragging = false; }

    function onWheel(ev) {
      if (!cfg.is3D) return;
      ev.preventDefault();
      st.zoom = Math.max(0.65, Math.min(1.65, st.zoom + (ev.deltaY < 0 ? 0.08 : -0.08)));
      renderFrame();
    }

    function onWinMove(ev) { if (dragging && ev.target !== canvas) onMove(ev); }
    canvas.addEventListener("pointerdown", onDown);
    // In detail view let touch scrolling finish before treating a tap as a selection.
    canvas.addEventListener("click", function (ev) {
      if (!stage.classList.contains("is-enlarged") || ev.pointerType === "mouse") return;
      onDown({clientX: ev.clientX, clientY: ev.clientY});
      onUp();
    });
    canvas.addEventListener("mousemove", onMove);
    window.addEventListener("mousemove", onWinMove);
    window.addEventListener("mouseup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    function onResize() { renderFrame(); }
    window.addEventListener("resize", onResize);

    setPop(st.openPop);
    syncControlsFromState();
    renderFrame();
    if (isModal) requestAnimationFrame(renderFrame);
    if (st.playing) startLoop();

    return {
      state: st,
      resume: function () {
        if (isTopicLocked(topicId)) {
          lockPillEl.hidden = false;
          var quiz = root.querySelector('[data-sim-pop="check"]');
          if (quiz) {
            quiz.textContent = "Quiz complete";
            quiz.classList.replace("sim-foot-btn--quiz", "sim-foot-btn--done");
          }
        }
        syncControlsFromState();
        setPop(st.openPop);
        renderFrame();
        startLoop();
      },
      render: renderFrame,
      destroy: function () {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("mousemove", onWinMove);
        window.removeEventListener("mouseup", onUp);
        window.removeEventListener("touchend", onUp);
        window.removeEventListener("resize", onResize);
      }
    };
  }

  var modalCtrl = null;

  function openModal(topicId, cfg, sharedState) {
    if (modalOverlay) closeModal();
    modalOverlay = document.createElement("div");
    modalOverlay.className = "sim-modal-overlay";
    modalOverlay.setAttribute("role", "dialog");
    modalOverlay.setAttribute("aria-modal", "true");
    modalOverlay.setAttribute("aria-label", cfg.goal || cfg.title);
    modalOverlay.innerHTML = '<div class="sim-modal-card"></div>';
    document.body.appendChild(modalOverlay);
    var card = modalOverlay.querySelector(".sim-modal-card");
    modalCtrl = createController(card, topicId, cfg, sharedState, true);
    card.querySelector('[data-sim-act="close-modal"]').focus();

    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener("keydown", onModalKey);
  }

  function onModalKey(e) { if (e.key === "Escape") closeModal(); }

  function closeModal() {
    if (!modalOverlay) return;
    document.removeEventListener("keydown", onModalKey);
    if (modalCtrl) { modalCtrl.destroy(); modalCtrl = null; }
    if (modalOverlay) { modalOverlay.remove(); modalOverlay = null; }
    if (activeInstance) activeInstance.resume();
  }

  function mount(container, topicId) {
    unmount();
    if (!container) return false;
    var cfg = window.simRegistry[topicId];
    if (!cfg) return false;
    activeInstance = createController(container, topicId, cfg, null, false);

    if (!themeObserver && typeof MutationObserver !== "undefined") {
      themeObserver = new MutationObserver(function () {
        if (activeInstance) activeInstance.render();
        if (modalCtrl) modalCtrl.render();
      });
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }
    return true;
  }

  function unmount() {
    closeModal();
    if (activeInstance) { activeInstance.destroy(); activeInstance = null; }
  }

  /* ============================================================
     5. INTERACTIVE 2D VISUALIZERS (15 ARCHETYPES)
     ============================================================ */

  /* ---- 5.1 Central Tendency & Dispersion (with draggable outlier!) ---- */
  var centralDisp = function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state, m = env.math;
    var baseData = env.cfg.dataset || [10, 12, 13, 14, 14, 15, 15, 16, 17, 18];
    var outlierVal = st.params.outlier != null ? st.params.outlier : baseData[baseData.length - 1];
    var nMult = st.params.sampleSize != null ? Math.round(st.params.sampleSize) : baseData.length;
    var data = baseData.slice(0, baseData.length - 1).concat([outlierVal]);

    var mn = m.mean(data), med = m.median(data), mod = m.mode(data);
    var sd = m.sd(data, true), vr = sd * sd;
    var sem = sd / Math.sqrt(Math.max(2, nMult));
    var cv = mn ? (sd / mn) * 100 : 0;

    if (env.cfg.compareSEM) {
      var sizes = [4, 16, 100];
      if (!sizes.includes(nMult)) sizes.splice(1, 0, nMult);
      sizes.sort(function (a,b) { return a-b; });
      ctx.fillStyle = P.text;
      ctx.font = "700 20px " + P.fontSans;
      ctx.textAlign = "left";
      ctx.fillText("Standard error of the mean (litres)", 24, 40);
      sizes.forEach(function (n, i) {
        var value = sd / Math.sqrt(n);
        var y = 70 + i * (h - 110) / sizes.length;
        var selected = n === nMult;
        ctx.fillStyle = selected ? P.blue : P.textMuted;
        ctx.font = "700 19px " + P.fontSans;
        ctx.fillText("n = " + n, 24, y + 26);
        ctx.fillRect(124, y, (w - 230) * value / (sd / 2), 38);
        ctx.fillText(value.toFixed(2), w - 86, y + 26);
      });
      ctx.fillStyle = P.blue;
      ctx.fillText("Selected sample size: " + nMult + " animals", 24, h - 22);
      return {
        readouts: [
          { label: "Sample size", value: nMult },
          { label: "Standard error", value: sem.toFixed(2) + " L", tone: "accent" },
          { label: "Standard deviation", value: sd.toFixed(2) + " L" },
          { label: "Coefficient of variation", value: cv.toFixed(1) + "%" }
        ],
        insight: "The bars use the same standard deviation. A shorter bar means less uncertainty in the estimated mean. The coefficient of variation expresses the spread relative to the mean.",
        formula: "SEM = SD / √n   |   CV = 100 × SD / mean"
      };
    }

    var pad = { l: 56, r: 28, t: 62, b: 54 };
    var minX = 0, maxX = 45;
    function sx(v) { return pad.l + ((v - minX) / (maxX - minX)) * (w - pad.l - pad.r); }

    env.drawAxes(ctx, pad, w, h, P, env.cfg.xLabel || "Milk Yield (litres / day)", "Observations");

    // +/- 1 SD shaded band
    var sdL = Math.max(pad.l, sx(mn - sd)), sdR = Math.min(w - pad.r, sx(mn + sd));
    ctx.fillStyle = P.blueLight;
    ctx.fillRect(sdL, pad.t, Math.max(2, sdR - sdL), h - pad.b - pad.t);
    ctx.fillStyle = P.blue;
    ctx.font = "700 12px " + P.fontSans;
    ctx.textAlign = "left";
    ctx.fillText("±1 SD Band", Math.min(w - 86, sdR + 6), pad.t + 16);

    // Top summary legend bar (prevents Mean/Median/Mode label collisions!)
    var legItems = [
      { lbl: "Mean: " + mn.toFixed(1), col: P.coral },
      { lbl: "Median: " + med.toFixed(1), col: P.teal },
      { lbl: "Mode: " + mod.toFixed(1), col: P.purple }
    ];
    legItems.forEach(function (it, idx) {
      var lx = pad.l + idx * 145;
      ctx.fillStyle = it.col;
      ctx.fillRect(lx, 14, 12, 12);
      ctx.fillStyle = P.text;
      ctx.font = "700 13px " + P.fontSans;
      ctx.textAlign = "left";
      ctx.fillText(it.lbl, lx + 18, 25);
    });

    // X ticks
    ctx.fillStyle = P.textMuted;
    ctx.font = "600 12px " + P.fontMono;
    ctx.textAlign = "center";
    for (var tk = 0; tk <= maxX; tk += 5) {
      var tx = sx(tk);
      ctx.beginPath(); ctx.moveTo(tx, h - pad.b); ctx.lineTo(tx, h - pad.b + 6);
      ctx.strokeStyle = P.borderStrong; ctx.stroke();
      ctx.fillText(String(tk), tx, h - pad.b + 20);
    }

    // Stack dot plot
    var counts = {};
    for (var i = 0; i < data.length; i++) {
      var val = data[i];
      var key = Math.round(val);
      counts[key] = (counts[key] || 0) + 1;
      var cx = sx(val);
      var cy = h - pad.b - 32 - (counts[key] - 1) * 24;
      var isOutlier = (i === data.length - 1);
      ctx.beginPath();
      ctx.arc(cx, cy, isOutlier ? 11 : 8, 0, Math.PI * 2);
      ctx.fillStyle = isOutlier ? P.coral : P.blue;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = P.surface;
      ctx.stroke();
      if (isOutlier) {
        ctx.fillStyle = P.coral;
        ctx.font = "700 12px " + P.fontSans;
        ctx.textAlign = "center";
        ctx.fillText("Outlier (" + val.toFixed(1) + ")", Math.min(w - 75, Math.max(pad.l + 55, cx)), cy - 18);
      }
    }

    // Vertical markers with clean non-overlapping pill tags
    function drawMarker(val, color, shortLbl, yOff) {
      var x = sx(val);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(x, pad.t + yOff); ctx.lineTo(x, h - pad.b); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = color;
      ctx.font = "700 12px " + P.fontSans;
      ctx.textAlign = "center";
      ctx.fillText(shortLbl, Math.min(w - 40, Math.max(pad.l + 40, x)), pad.t + yOff - 4);
    }
    drawMarker(mod, P.purple, "Mo", 38);
    drawMarker(med, P.teal, "Med", 22);
    drawMarker(mn, P.coral, "Mean", 6);

    if (st.params.sampleSize != null) {
      env.drawBadge(ctx, w - 12, h - 18, "n = " + nMult + "   SEM = " + sem.toFixed(2), P.blue, P.textInvert, "right");
    }
    var shifted = Math.abs(mn - med) > 1.2;
    return {
      readouts: [
        { label: "Mean (x̄)", value: mn.toFixed(2), tone: shifted ? "danger" : "accent" },
        { label: "Median", value: med.toFixed(2), tone: "teal" },
        { label: "SD (s) / Var (s²)", value: sd.toFixed(2) + " / " + vr.toFixed(1), tone: "purple" },
        { label: "CV (%)", value: cv.toFixed(1) + "%", sub: "Lower = more uniform" },
        { label: "SEM at n = " + nMult, value: sem.toFixed(2), sub: "at n = " + nMult, tone: "ok" }
      ],
      insight: shifted
        ? "Notice how dragging the single outlier to <b>" + outlierVal.toFixed(1) + "</b> pulled the <b>Mean (" + mn.toFixed(2) + ")</b> sharply upward and inflated <b>SD (" + sd.toFixed(2) + ")</b>, while the <b>Median (" + med.toFixed(2) + ")</b> stayed rock-solid! That is why Median is preferred for skewed biological data. Also notice SEM = SD / √n shrinks as sample size n increases."
        : "With symmetric data, <b>Mean (" + mn.toFixed(2) + ") ≈ Median (" + med.toFixed(2) + ") ≈ Mode (" + mod.toFixed(1) + ")</b>. Drag the red point right (or move the Outlier slider) to see how an extreme cow/patient distorts the Mean and SD while leaving the Median unchanged!",
      formula: "SD = √[Σ(x − x̄)²/(n−1)]   |   CV% = (SD / x̄) × 100   |   SEM = SD / √n"
    };
  };
  centralDisp.onPointerDown = centralDisp.onPointerMove = function (pos, st, cfg) {
    var padL = 56, padR = 28;
    var frac = Math.max(0, Math.min(1, (pos.x - padL) / Math.max(100, pos.w - padL - padR)));
    var ctrl = (cfg.controls || []).filter(function (c) { return c.id === "outlier"; })[0];
    var lo = ctrl ? ctrl.min : 6, hi = ctrl ? ctrl.max : 42;
    var val = Math.round(frac * 45 * 2) / 2;
    st.params.outlier = Math.max(lo, Math.min(hi, val));
  };
  registerRenderer("central_dispersion", centralDisp);

  /* ---- 5.2 Skewness & Kurtosis Morphing Visualizer ---- */
  registerRenderer("skew_kurtosis", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var skew = st.params.skew != null ? st.params.skew : 0;
    var kurt = st.params.kurt != null ? st.params.kurt : 3;
    var pad = { l: 52, r: 28, t: 54, b: 52 };
    env.drawAxes(ctx, pad, w, h, P, "Trait Value (e.g., Lactation Yield / Somatic Cell Count)", "Frequency Density");

    var pts = [], maxY = 0;
    var power = kurt > 3 ? 2 - (kurt - 3) * 0.28 : 2 + (3 - kurt) * 0.9;
    var meanSum = 0, wSum = 0, modeX = 0;
    var dx = 8 / 160;
    for (var i = 0; i <= 160; i++) {
      var x = -4 + dx * i;
      var base = Math.exp(-0.5 * Math.pow(Math.abs(x), Math.max(0.8, power)));
      var cdf = env.math.normalCDF(skew * x * 1.35);
      var y = 2 * base * cdf;
      pts.push({ x: x, y: y });
      meanSum += x * y;
      wSum += y;
    }
    var area = (wSum * dx) || 1;
    for (var ii = 0; ii < pts.length; ii++) {
      pts[ii].y /= area;
      if (pts[ii].y > maxY) { maxY = pts[ii].y; modeX = pts[ii].x; }
    }
    var yTop = Math.max(maxY, 0.4);
    var meanX = meanSum / (wSum || 1);
    var cum = 0, medX = 0;
    for (var j = 0; j < pts.length; j++) {
      cum += pts[j].y * dx;
      if (cum >= 0.5) { medX = pts[j].x; break; }
    }

    function sx(x) { return pad.l + ((x + 4) / 8) * (w - pad.l - pad.r); }
    function sy(y) { return h - pad.b - (y / (yTop * 1.18)) * (h - pad.t - pad.b); }

    // Top legend
    [["Mode", P.purple], ["Median", P.teal], ["Mean", P.coral], ["Normal Ref", P.textFaint]].forEach(function (it, idx) {
      var lx = pad.l + idx * 115;
      ctx.fillStyle = it[1]; ctx.fillRect(lx, 12, 12, 12);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(it[0], lx + 16, 22);
    });

    // Reference Mesokurtic Symmetric dashed curve (Standard Normal PDF)
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = P.textFaint;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (var k = 0; k <= 100; k++) {
      var rx = -4 + (8 * k) / 100;
      var ry = env.math.normalPDF(rx, 0, 1);
      if (k === 0) ctx.moveTo(sx(rx), sy(ry)); else ctx.lineTo(sx(rx), sy(ry));
    }
    ctx.stroke();
    ctx.restore();

    // Filled curve
    ctx.beginPath();
    ctx.moveTo(sx(pts[0].x), h - pad.b);
    pts.forEach(function (pt) { ctx.lineTo(sx(pt.x), sy(pt.y)); });
    ctx.lineTo(sx(pts[pts.length - 1].x), h - pad.b);
    ctx.closePath();
    ctx.fillStyle = P.blueLight;
    ctx.fill();
    ctx.strokeStyle = P.blue;
    ctx.lineWidth = 3;
    ctx.stroke();

    function mark(xv, col, lbl, row) {
      var px = sx(xv);
      ctx.strokeStyle = col; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(px, pad.t + row * 16); ctx.lineTo(px, h - pad.b); ctx.stroke();
      ctx.fillStyle = col; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText(lbl, Math.min(w - 45, Math.max(pad.l + 45, px)), pad.t + row * 16 - 3);
    }
    mark(modeX, P.purple, "Mode", 0);
    mark(medX, P.teal, "Med", 1);
    mark(meanX, P.coral, "Mean", 2);

    var skewLabel = skew > 0.2 ? "Positive (Right-Skewed)" : (skew < -0.2 ? "Negative (Left-Skewed)" : "Symmetric (Normal)");
    var orderStr = skew > 0.2 ? "Mean > Median > Mode" : (skew < -0.2 ? "Mean < Median < Mode" : "Mean = Median = Mode");
    var kurtLabel = kurt > 3.25 ? "Leptokurtic (Peaked)" : (kurt < 2.75 ? "Platykurtic (Flat)" : "Mesokurtic (Normal)");
    return {
      readouts: [
        { label: "Skewness Type", value: skewLabel, tone: Math.abs(skew) > 0.2 ? "warn" : "ok" },
        { label: "Central Tendency Order", value: orderStr, tone: "accent" },
        { label: "Kurtosis (β₂)", value: kurt.toFixed(2) + " · " + kurtLabel.split(" ")[0], tone: "purple" },
        { label: "Excess Kurtosis (γ₂)", value: (kurt - 3).toFixed(2), sub: "γ₂ = β₂ − 3" }
      ],
      insight: "<b>Exam Rule:</b> In a <b>" + skewLabel + "</b> curve, <b>" + orderStr + "</b>. Kurtosis β₂ = μ₄/μ₂² measures peakedness: <b>β₂ = 3</b> is Mesokurtic (Normal), <b>β₂ > 3</b> is Leptokurtic (tall, sharp peak), and <b>β₂ < 3</b> is Platykurtic (flat top).",
      formula: "β₁ = μ₃² / μ₂³   |   β₂ = μ₄ / μ₂²   |   Pearson's Empirical: Mode ≈ 3(Median) − 2(Mean)"
    };
  });

  /* ---- 5.3 Probability Distributions (Binomial, Poisson, Standard Normal) ---- */
  registerRenderer("prob_distributions", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state, m = env.math;
    var mode = st.params.dist || "normal";
    var pad = { l: 56, r: 28, t: 38, b: 54 };

    if (mode === "normal") {
      var mu = st.params.mu != null ? st.params.mu : 100;
      var sigma = st.params.sigma != null ? st.params.sigma : 15;
      var zCut = st.params.z != null ? st.params.z : 1.0;
      var minX = mu - 4 * sigma, maxX = mu + 4 * sigma;
      function sx(x) { return pad.l + ((x - minX) / (maxX - minX)) * (w - pad.l - pad.r); }
      var peak = m.normalPDF(mu, mu, sigma);
      function sy(y) { return h - pad.b - (y / (peak * 1.18)) * (h - pad.t - pad.b); }

      env.drawAxes(ctx, pad, w, h, P, "Trait Value X (Mean μ = " + mu + ", SD σ = " + sigma + ")", "Probability Density");

      [
        { k: 3, col: P.purpleLight },
        { k: 2, col: P.tealLight },
        { k: 1, col: P.blueLight }
      ].forEach(function (b) {
        ctx.beginPath();
        var xA = mu - b.k * sigma, xB = mu + b.k * sigma;
        ctx.moveTo(sx(xA), h - pad.b);
        for (var i = 0; i <= 80; i++) {
          var xv = xA + ((xB - xA) * i) / 80;
          ctx.lineTo(sx(xv), sy(m.normalPDF(xv, mu, sigma)));
        }
        ctx.lineTo(sx(xB), h - pad.b);
        ctx.closePath();
        ctx.fillStyle = b.col;
        ctx.fill();
      });

      var xZ = mu + zCut * sigma;
      ctx.beginPath();
      ctx.moveTo(sx(minX), h - pad.b);
      for (var j = 0; j <= 100; j++) {
        var xv2 = minX + ((xZ - minX) * j) / 100;
        ctx.lineTo(sx(xv2), sy(m.normalPDF(xv2, mu, sigma)));
      }
      ctx.lineTo(sx(xZ), h - pad.b);
      ctx.closePath();
      ctx.fillStyle = P.amberLight;
      ctx.globalAlpha = 0.65;
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.beginPath();
      for (var k = 0; k <= 160; k++) {
        var xv3 = minX + ((maxX - minX) * k) / 160;
        if (k === 0) ctx.moveTo(sx(xv3), sy(m.normalPDF(xv3, mu, sigma)));
        else ctx.lineTo(sx(xv3), sy(m.normalPDF(xv3, mu, sigma)));
      }
      ctx.strokeStyle = P.blue; ctx.lineWidth = 3; ctx.stroke();

      ctx.strokeStyle = P.coral; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx(xZ), pad.t); ctx.lineTo(sx(xZ), h - pad.b); ctx.stroke();
      ctx.fillStyle = P.coral; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText("Z = " + zCut.toFixed(2) + " (X=" + xZ.toFixed(1) + ")", Math.min(w - 85, Math.max(pad.l + 85, sx(xZ))), pad.t + 12);

      ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontMono; ctx.textAlign = "center";
      for (var s = -3; s <= 3; s++) {
        var tx = sx(mu + s * sigma);
        ctx.fillText((s === 0 ? "μ" : (s > 0 ? "+" + s + "σ" : s + "σ")), tx, h - pad.b + 18);
      }

      var cumP = m.normalCDF(zCut);
      var withinZ = Math.max(0, (m.normalCDF(Math.abs(zCut)) - m.normalCDF(-Math.abs(zCut))) * 100);
      return {
        readouts: [
          { label: "P(Z ≤ " + zCut.toFixed(2) + ")", value: (cumP * 100).toFixed(2) + "%", tone: "accent" },
          { label: "Within ±|Z|", value: withinZ.toFixed(2) + "%", tone: "teal" },
          { label: "±1σ / ±2σ / ±3σ", value: "68.27 / 95.45 / 99.73%", tone: "purple" },
          { label: "Z-Score Value", value: "X = " + xZ.toFixed(1), sub: "Z = (X − μ) / σ" }
        ],
        insight: "In a <b>Standard Normal Distribution</b> (μ = 0, σ = 1), exact areas are <b>68.27% (±1σ)</b>, <b>95.45% (±2σ)</b>, and <b>99.73% (±3σ)</b>. Total area under the curve = 1.0, and Mean = Median = Mode.",
        formula: "Z = (X − μ) / σ   |   f(x) = [1 / (σ√2π)] · e^(−½((x−μ)/σ)²)"
      };
    }

    var n = Math.round(st.params.n != null ? st.params.n : 12);
    var p = st.params.p != null ? st.params.p : 0.5;
    var lam = st.params.lambda != null ? st.params.lambda : 3.5;
    var maxK = mode === "binomial" ? n : Math.max(12, Math.ceil(lam + 4 * Math.sqrt(lam)));
    var probs = [], maxP = 0;
    for (var kk = 0; kk <= maxK; kk++) {
      var pr = mode === "binomial" ? m.binomialPMF(n, kk, p) : m.poissonPMF(kk, lam);
      probs.push(pr);
      if (pr > maxP) maxP = pr;
    }

    env.drawAxes(ctx, pad, w, h, P, mode === "binomial" ? "Number of Successes (k out of n = " + n + ")" : "Rare Events Count (k, λ = " + lam.toFixed(1) + ")", "Probability P(X = k)");
    var plotW = w - pad.l - pad.r, plotH = h - pad.t - pad.b;
    var barW = Math.max(8, (plotW / (maxK + 1)) * 0.72);
    for (var b = 0; b <= maxK; b++) {
      var bx = pad.l + ((b + 0.5) / (maxK + 1)) * plotW - barW / 2;
      var bh = (probs[b] / (maxP * 1.15 || 1)) * plotH;
      var by = h - pad.b - bh;
      ctx.fillStyle = mode === "binomial" ? P.blue : P.teal;
      env.roundRect(ctx, bx, by, barW, bh, 4);
      ctx.fill();
      if (maxK <= 16 || b % 2 === 0) {
        ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontMono; ctx.textAlign = "center";
        ctx.fillText(String(b), bx + barW / 2, h - pad.b + 18);
      }
      if (probs[b] > 0.05 && maxK <= 14) {
        ctx.fillStyle = P.text; ctx.font = "700 11px " + P.fontMono;
        ctx.fillText((probs[b] * 100).toFixed(0) + "%", bx + barW / 2, by - 6);
      }
    }

    var meanVal = mode === "binomial" ? n * p : lam;
    var varVal = mode === "binomial" ? n * p * (1 - p) : lam;
    return {
      readouts: [
        { label: "Distribution", value: mode === "binomial" ? "Binomial B(n,p)" : "Poisson P(λ)", tone: "accent" },
        { label: "Mean (μ)", value: meanVal.toFixed(2), tone: "teal" },
        { label: "Variance (σ²)", value: varVal.toFixed(2), tone: "purple" },
        { label: "Mean vs Variance", value: mode === "binomial" ? "Mean > Var" : "Mean = Var = λ", tone: "ok" }
      ],
      insight: mode === "binomial"
        ? "<b>Binomial Distribution</b> models fixed independent trials (e.g., calf sex ratio or 3:1 Mendelian offspring in litters of size n). Notice <b>Mean = np (" + meanVal.toFixed(2) + ")</b> is always greater than <b>Variance = npq (" + varVal.toFixed(2) + ")</b>!"
        : "<b>Poisson Distribution</b> models rare events per unit time/area (e.g., bacterial colonies, spontaneous mutations, sporadic disease outbreaks). Its hallmark exam property: <b>Mean = Variance = λ (" + lam.toFixed(2) + ")</b>!",
      formula: mode === "binomial" ? "P(X=k) = ⁿCₖ · pᵏ · qⁿ⁻ᵏ   |   Mean = np, Var = npq" : "P(X=k) = (e⁻λ · λᵏ) / k!   |   Mean = Variance = λ"
    };
  });

  /* ---- 5.4 Correlation & Linear Regression (Interactive Click-to-Add Scatter) ---- */
  var corrReg = function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state, m = env.math;
    var targetR = st.params.r != null ? st.params.r : 0.85;
    var basePts = [];
    var seeds = [-1.6, -1.3, -1.0, -0.7, -0.4, -0.1, 0.2, 0.5, 0.8, 1.1, 1.4, 1.7];
    var errs = [0.6, -0.8, 0.4, -0.5, 0.9, -0.3, 0.7, -0.9, 0.3, -0.6, 0.5, -0.4];
    var noiseScale = Math.sqrt(Math.max(0, 1 - targetR * targetR));
    for (var i = 0; i < seeds.length; i++) {
      var x = 50 + seeds[i] * 18;
      var y = 50 + (targetR * seeds[i] + noiseScale * errs[i] * 1.15) * 18;
      basePts.push({ x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) });
    }
    var extra = st.custom.extraPts || [];
    var pts = basePts.concat(extra);
    var reg = m.linReg(pts);

    var pad = { l: 56, r: 28, t: 34, b: 52 };
    function sx(x) { return pad.l + (x / 100) * (w - pad.l - pad.r); }
    function sy(y) { return h - pad.b - (y / 100) * (h - pad.t - pad.b); }
    env.drawAxes(ctx, pad, w, h, P, env.cfg.xLabel || "Body Weight X (kg)", env.cfg.yLabel || "Milk Yield / Heart Girth Y");

    // Residuals
    ctx.strokeStyle = P.coral;
    ctx.lineWidth = 1.3;
    ctx.globalAlpha = 0.55;
    pts.forEach(function (pt) {
      var yHat = reg.a + reg.b * pt.x;
      ctx.beginPath(); ctx.moveTo(sx(pt.x), sy(pt.y)); ctx.lineTo(sx(pt.x), sy(yHat)); ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Least-squares regression line
    var y0 = reg.a + reg.b * 5, y1 = reg.a + reg.b * 95;
    ctx.strokeStyle = P.blue; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx(5), sy(Math.max(0, Math.min(100, y0)))); ctx.lineTo(sx(95), sy(Math.max(0, Math.min(100, y1)))); ctx.stroke();

    pts.forEach(function (pt, idx) {
      ctx.beginPath();
      ctx.arc(sx(pt.x), sy(pt.y), idx >= basePts.length ? 8 : 6.5, 0, Math.PI * 2);
      ctx.fillStyle = idx >= basePts.length ? P.coral : P.teal;
      ctx.fill();
      ctx.strokeStyle = P.surface; ctx.lineWidth = 2; ctx.stroke();
    });

    ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "left";
    ctx.fillText("Ŷ = " + reg.a.toFixed(1) + " + " + reg.b.toFixed(2) + "X", pad.l + 12, pad.t + 18);

    return {
      readouts: [
        { label: "Pearson r", value: reg.r.toFixed(3), tone: Math.abs(reg.r) > 0.6 ? "ok" : "warn" },
        { label: "Spearman ρ", value: reg.rho.toFixed(3), tone: "teal" },
        { label: "Slope (b_yx)", value: reg.b.toFixed(3), tone: "accent" },
        { label: "R² (Explained)", value: (reg.r2 * 100).toFixed(1) + "%", tone: "purple" }
      ],
      insight: "<b>Click anywhere on the plot</b> to add an animal observation and watch the red residuals and least-squares line adjust! <b>R² = " + (reg.r2 * 100).toFixed(1) + "%</b> of the variance in Y is explained by X. Remember: <b>r = ±√(b_yx · b_xy)</b> and both regression coefficients always share the same sign as r.",
      formula: "Ŷ = a + bX   |   b = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)²   |   r = ±√(b_yx · b_xy)   |   −1 ≤ r ≤ +1"
    };
  };
  corrReg.onPointerDown = function (pos, st) {
    var padL = 56, padR = 28, padT = 34, padB = 52;
    var x = ((pos.x - padL) / Math.max(100, pos.w - padL - padR)) * 100;
    var y = (1 - (pos.y - padT) / Math.max(100, pos.h - padT - padB)) * 100;
    if (x >= 2 && x <= 98 && y >= 2 && y <= 98) {
      st.custom.extraPts = (st.custom.extraPts || []).concat([{ x: x, y: y }]).slice(-8);
    }
  };
  registerRenderer("corr_regression", corrReg);

  /* ---- 5.5 Hypothesis Testing (Z, t, Chi-Square + Mendelian 3:1/9:3:3:1) ---- */
  registerRenderer("hypothesis_test", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state, m = env.math;
    var test = st.params.test || env.cfg.defaultTest || "t";
    var alpha = parseFloat(st.params.alpha || "0.05");
    var df = Math.round(st.params.df != null ? st.params.df : 12);
    var stat = st.params.stat != null ? st.params.stat : 2.35;
    var pad = { l: 52, r: 28, t: 46, b: 56 };

    var crit, reject, benchHtml = "", insightMsg = "", formulaStr = "";

    if (test === "chisq") {
      var ratioMode = st.params.ratio || env.cfg.defaultRatio || "3:1";
      var dev = st.params.stat != null ? st.params.stat : 1.5;
      var totalN = 160, obs, exp, labels, isHWE = (ratioMode === "hwe");
      if (isHWE) {
        // Real Hardy-Weinberg Equilibrium Chi-Square Test: N=200, df = k - 1 - 1 = 3 - 2 = 1!
        totalN = 200;
        df = 1;
        var shift = Math.round(dev * 6); // Excess homozygotes (e.g., inbreeding/Wahlund)
        // Base HWE at p = 0.6, q = 0.4 -> AA=72, Aa=96, aa=32 (sum=200)
        obs = [72 + shift, Math.max(4, 96 - 2 * shift), 32 + shift];
        // Note: shifting +s, -2s, +s preserves allele frequency p = (2*obs[0]+obs[1])/(2*N) = 0.60 exactly!
        var pEst = (2 * obs[0] + obs[1]) / (2 * totalN);
        var qEst = 1 - pEst;
        exp = [totalN * pEst * pEst, totalN * 2 * pEst * qEst, totalN * qEst * qEst];
        labels = ["AA (p² = " + (pEst * pEst).toFixed(2) + ")", "Aa (2pq = " + (2 * pEst * qEst).toFixed(2) + ")", "aa (q² = " + (qEst * qEst).toFixed(2) + ")"];
      } else if (ratioMode === "3:1") {
        df = 1; exp = [120, 40];
        var d = Math.round(dev * 4);
        obs = [120 - d, 40 + d];
        labels = ["Dominant (3/4)", "Recessive (1/4)"];
      } else {
        df = 3; exp = [90, 30, 30, 10];
        var d2 = Math.round(dev * 3);
        var half1 = Math.floor(d2 / 2), half2 = d2 - half1;
        obs = [90 - d2, 30 + half1, 30 + half2, 10];
        labels = ["A_B_ (9/16)", "A_bb (3/16)", "aaB_ (3/16)", "aabb (1/16)"];
      }
      var chiVal = 0;
      for (var i = 0; i < obs.length; i++) chiVal += Math.pow(obs[i] - exp[i], 2) / exp[i];
      stat = chiVal;
      crit = m.chiCrit(df, alpha);
      reject = stat > crit;

      var maxX = Math.max(16, crit * 1.8, stat * 1.25);
      var maxY = 0;
      for (var k = 1; k <= 120; k++) {
        var yy = m.chiSqPDF((maxX * k) / 120, Math.max(2, df));
        if (yy > maxY) maxY = yy;
      }
      function sx(x) { return pad.l + (x / maxX) * (w - pad.l - pad.r); }
      function sy(y) { return h - pad.b - (y / (maxY * 1.18 || 1)) * (h - pad.t - pad.b); }
      env.drawAxes(ctx, pad, w, h, P, "Chi-Square Statistic χ² (df = " + df + ")", "Density");

      // Numeric X-axis ticks
      ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontMono; ctx.textAlign = "center";
      var stepX = maxX > 20 ? 4 : 2;
      for (var txv = 0; txv <= maxX; txv += stepX) {
        ctx.fillText(String(txv), sx(txv), h - pad.b + 18);
      }

      ctx.beginPath();
      ctx.moveTo(sx(crit), h - pad.b);
      for (var j = 0; j <= 60; j++) {
        var xv = crit + ((maxX - crit) * j) / 60;
        ctx.lineTo(sx(xv), sy(m.chiSqPDF(xv, Math.max(2, df))));
      }
      ctx.lineTo(sx(maxX), h - pad.b);
      ctx.closePath();
      ctx.fillStyle = P.dangerSoft; ctx.fill();

      ctx.beginPath();
      for (var c = 1; c <= 140; c++) {
        var cx = (maxX * c) / 140;
        var cy = m.chiSqPDF(cx, Math.max(2, df));
        if (c === 1) ctx.moveTo(sx(cx), sy(cy)); else ctx.lineTo(sx(cx), sy(cy));
      }
      ctx.strokeStyle = P.blue; ctx.lineWidth = 3; ctx.stroke();

      ctx.strokeStyle = P.danger; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(sx(crit), pad.t); ctx.lineTo(sx(crit), h - pad.b); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = P.danger; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText("Crit χ²=" + crit.toFixed(2), Math.min(w - 60, Math.max(pad.l + 60, sx(crit))), pad.t - 10);

      var calcX = sx(Math.min(maxX * 0.96, stat));
      ctx.strokeStyle = reject ? P.coral : P.ok; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(calcX, pad.t + 14); ctx.lineTo(calcX, h - pad.b); ctx.stroke();
      ctx.fillStyle = reject ? P.coral : P.ok;
      ctx.fillText("Calc χ²=" + stat.toFixed(2), Math.min(w - 65, Math.max(pad.l + 65, calcX)), pad.t + 10);

      benchHtml = '<table class="sim-table"><thead><tr><th>' + (isHWE ? 'Genotype Class (HWE, df = 3 − 2 = 1)' : 'Mendelian Class (' + ratioMode + ')') + '</th><th>Observed (O)</th><th>Expected (E)</th><th>(O − E)² / E</th></tr></thead><tbody>' +
        labels.map(function (lb, idx) {
          var term = Math.pow(obs[idx] - exp[idx], 2) / exp[idx];
          return '<tr><td>' + lb + '</td><td class="sim-num">' + obs[idx] + '</td><td class="sim-num">' + exp[idx].toFixed(1) + '</td><td class="sim-num">' + term.toFixed(3) + '</td></tr>';
        }).join("") +
        '<tr><th>Total (N = ' + totalN + ')</th><th class="sim-num">' + totalN + '</th><th class="sim-num">' + totalN + '</th><th class="sim-num sim-highlight">χ² = ' + stat.toFixed(3) + '</th></tr></tbody></table>';
      insightMsg = isHWE
        ? (reject
            ? "<b>POPULATION NOT IN HWE (REJECT H₀):</b> χ² (" + stat.toFixed(2) + ") > critical χ² (" + crit.toFixed(2) + " at <b>df = 3 − 2 = 1</b>, α=" + alpha + "). Excess homozygotes / heterozygote deficit indicates inbreeding, selection, or population subdivision! <b>Exam Key:</b> For a 2-allele locus, df = k − 1 − m = 3 − 1 − 1 = <b>1</b> (1 df lost for estimating p from the sample)."
            : "<b>POPULATION IS IN HARDY-WEINBERG EQUILIBRIUM:</b> χ² (" + stat.toFixed(2) + ") ≤ critical χ² (" + crit.toFixed(2) + " at <b>df = 1</b>). Observed AA, Aa, aa counts closely match Np², 2Npq, Nq²! Remember: <b>df = k − 2 = 1</b> (not 2!).")
        : (reject
            ? "<b>REJECT H₀:</b> Calculated χ² (" + stat.toFixed(2) + ") exceeds critical χ² (" + crit.toFixed(2) + " at df=" + df + ", α=" + alpha + "). The observed offspring deviate significantly from the Mendelian " + ratioMode + " ratio (check for linkage, lethal genes, or epistasis!)."
            : "<b>FAIL TO REJECT H₀:</b> Calculated χ² (" + stat.toFixed(2) + ") ≤ critical χ² (" + crit.toFixed(2) + "). Observed counts fit the expected Mendelian " + ratioMode + " segregation ratio!");
      formulaStr = isHWE
        ? "χ² = Σ[(O − E)² / E]   |   p = (2n_AA + n_Aa) / 2N   |   HWE df = k − 1 − 1 = 1 (for 2 alleles)"
        : "χ² = Σ [ (O − E)² / E ]   |   df = k − 1 (Goodness-of-Fit)  or  (r − 1)(c − 1) (Contingency)";
    } else {
      crit = test === "z" ? (alpha <= 0.01 ? 2.576 : 1.960) : m.tCrit(df, alpha);
      reject = Math.abs(stat) > crit;
      var maxZ = 4.2;
      function sx2(x) { return pad.l + ((x + maxZ) / (2 * maxZ)) * (w - pad.l - pad.r); }
      var pdf = function (x) { return test === "z" ? m.normalPDF(x, 0, 1) : m.tPDF(x, df); };
      var peak2 = pdf(0);
      function sy2(y) { return h - pad.b - (y / (peak2 * 1.18)) * (h - pad.t - pad.b); }
      env.drawAxes(ctx, pad, w, h, P, (test === "z" ? "Standard Normal Z" : "Student's t (df = " + df + ")"), "Density");

      // Numeric X-axis ticks (-4 to +4)
      ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontMono; ctx.textAlign = "center";
      for (var tz = -4; tz <= 4; tz++) {
        ctx.fillText(tz > 0 ? "+" + tz : String(tz), sx2(tz), h - pad.b + 18);
      }

      [[-maxZ, -crit], [crit, maxZ]].forEach(function (rng) {
        ctx.beginPath();
        ctx.moveTo(sx2(rng[0]), h - pad.b);
        for (var j = 0; j <= 40; j++) {
          var xv = rng[0] + ((rng[1] - rng[0]) * j) / 40;
          ctx.lineTo(sx2(xv), sy2(pdf(xv)));
        }
        ctx.lineTo(sx2(rng[1]), h - pad.b);
        ctx.closePath();
        ctx.fillStyle = P.dangerSoft; ctx.fill();
      });

      ctx.beginPath();
      for (var c2 = 0; c2 <= 160; c2++) {
        var xv2 = -maxZ + (2 * maxZ * c2) / 160;
        if (c2 === 0) ctx.moveTo(sx2(xv2), sy2(pdf(xv2))); else ctx.lineTo(sx2(xv2), sy2(pdf(xv2)));
      }
      ctx.strokeStyle = P.blue; ctx.lineWidth = 3; ctx.stroke();

      [-crit, crit].forEach(function (cv) {
        ctx.strokeStyle = P.danger; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(sx2(cv), pad.t); ctx.lineTo(sx2(cv), h - pad.b); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = P.danger; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
        ctx.fillText((cv > 0 ? "+" : "") + cv.toFixed(2), sx2(cv), pad.t - 8);
      });

      var clX = sx2(Math.max(-maxZ + 0.15, Math.min(maxZ - 0.15, stat)));
      ctx.strokeStyle = reject ? P.coral : P.ok; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(clX, pad.t + 16); ctx.lineTo(clX, h - pad.b); ctx.stroke();
      ctx.fillStyle = reject ? P.coral : P.ok; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText((test === "z" ? "Z=" : "t=") + stat.toFixed(2), Math.min(w - 50, Math.max(pad.l + 50, clX)), pad.t + 12);

      insightMsg = reject
        ? "<b>REJECT H₀ (Statistically Significant, p < " + alpha + "):</b> |" + stat.toFixed(2) + "| falls inside the shaded rejection region beyond ±" + crit.toFixed(3) + ". Strong evidence of a real biological/treatment difference."
        : "<b>FAIL TO REJECT H₀ (Non-Significant, p ≥ " + alpha + "):</b> |" + stat.toFixed(2) + "| lies within the acceptance zone (±" + crit.toFixed(3) + "). Observed difference could be due to sampling chance alone.";
      formulaStr = test === "z"
        ? "Z = (x̄ − μ) / (σ/√n)   |   Large sample (n ≥ 30)   |   Crit: ±1.96 (α=0.05), ±2.58 (α=0.01)"
        : "t = (x̄₁ − x̄₂) / SE_diff   |   Small sample (n < 30), df = n₁ + n₂ − 2 (or n − 1 for paired)";
    }

    return {
      readouts: [
        { label: "Test Statistic", value: stat.toFixed(3), tone: reject ? "danger" : "ok" },
        { label: "Critical Value (α=" + alpha + ")", value: test === "chisq" ? crit.toFixed(3) : "±" + crit.toFixed(3), tone: "accent" },
        { label: "Degrees of Freedom", value: test === "z" ? "∞ (Large n)" : String(df), tone: "purple" },
        { label: "Decision on H₀", value: reject ? "REJECT H₀" : "FAIL TO REJECT", tone: reject ? "danger" : "ok" }
      ],
      bench: benchHtml,
      insight: insightMsg,
      formula: formulaStr
    };
  });

  /* ---- 5.6 Experimental Designs (CRD vs RBD) & ANOVA ---- */
  registerRenderer("exp_design", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state, m = env.math;
    var design = st.params.design || "rbd";
    var trtEff = st.params.trtEffect != null ? st.params.trtEffect : 3.5;
    var blockVar = st.params.blockNoise != null ? st.params.blockNoise : 4.5;

    var trts = ["Diet A", "Diet B", "Diet C", "Diet D"];
    var trtCols = [P.blue, P.teal, P.purple, P.amberFill];
    var trtOffsets = [-trtEff, -trtEff * 0.3, trtEff * 0.3, trtEff];
    var blkOffsets = [-blockVar, -blockVar * 0.33, blockVar * 0.33, blockVar];
    var noise = [
      [0.4, -0.5, 0.3, -0.2],
      [-0.3, 0.6, -0.4, 0.1],
      [0.2, -0.2, 0.5, -0.5],
      [-0.3, 0.1, -0.4, 0.6]
    ];
    var crdOrder = [2, 0, 3, 1, 1, 3, 0, 2, 0, 2, 1, 3, 3, 1, 2, 0];
    var rbdOrder = [[0, 2, 1, 3], [3, 0, 2, 1], [1, 3, 0, 2], [2, 1, 3, 0]];

    var grandMean = 16.0, grid = [];
    for (var b = 0; b < 4; b++) {
      grid[b] = [];
      for (var t = 0; t < 4; t++) {
        grid[b][t] = grandMean + trtOffsets[t] + blkOffsets[b] + noise[b][t];
      }
    }
    var ssTrt = 0, ssBlk = 0, ssTot = 0;
    for (var t2 = 0; t2 < 4; t2++) {
      var tm = 0; for (var b2 = 0; b2 < 4; b2++) tm += grid[b2][t2] / 4;
      ssTrt += 4 * Math.pow(tm - grandMean, 2);
    }
    for (var b3 = 0; b3 < 4; b3++) {
      var bm = 0; for (var t3 = 0; t3 < 4; t3++) bm += grid[b3][t3] / 4;
      ssBlk += 4 * Math.pow(bm - grandMean, 2);
    }
    for (var b4 = 0; b4 < 4; b4++) for (var t4 = 0; t4 < 4; t4++) ssTot += Math.pow(grid[b4][t4] - grandMean, 2);

    var ssErrCRD = Math.max(0.1, ssTot - ssTrt);
    var ssErrRBD = Math.max(0.1, ssTot - ssTrt - ssBlk);
    var dfTrt = 3, dfBlk = 3;
    var dfErr = design === "rbd" ? 9 : 12;
    var ssErr = design === "rbd" ? ssErrRBD : ssErrCRD;
    var msTrt = ssTrt / dfTrt, msBlk = ssBlk / dfBlk, msErr = ssErr / dfErr;
    var fCalc = msTrt / msErr;
    var fCrit = m.fCrit(dfTrt, dfErr, 0.05);
    var sig = fCalc > fCrit;

    var padX = 24, padY = 44;
    var rightReserve = design === "rbd" ? 76 : 10;
    var gridW = w - padX * 2 - rightReserve, gridH = h - padY - 22;
    var cellW = gridW / 4, cellH = gridH / 4;

    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText(design === "rbd" ? "RBD: Local Control (4 Blocks × 4 Diets)" : "CRD: Complete Randomization (No Blocking)", padX, 24);

    for (var row = 0; row < 4; row++) {
      if (design === "rbd") {
        ctx.fillStyle = P.textMuted; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
        ctx.fillText("Block " + (row + 1), padX + gridW + 10, padY + row * cellH + cellH / 2 + 4);
      }
      for (var col = 0; col < 4; col++) {
        var trtIdx = design === "rbd" ? rbdOrder[row][col] : crdOrder[row * 4 + col];
        var x = padX + col * cellW + 4, y = padY + row * cellH + 4;
        var cw = cellW - 8, ch = cellH - 8;
        ctx.fillStyle = trtCols[trtIdx];
        ctx.globalAlpha = 0.22;
        env.roundRect(ctx, x, y, cw, ch, 8); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = trtCols[trtIdx]; ctx.lineWidth = 2; ctx.stroke();

        ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(trts[trtIdx], x + cw / 2, y + ch / 2 - 4);
        ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontMono;
        ctx.fillText(grid[row][trtIdx].toFixed(1) + " L", x + cw / 2, y + ch / 2 + 14);
      }
    }

    var bench = '<table class="sim-table"><thead><tr><th>Source of Variation</th><th>df</th><th>Sum of Squares (SS)</th><th>Mean Square (MS)</th><th>F-Ratio</th></tr></thead><tbody>' +
      '<tr><td>Treatments (Diets A–D)</td><td class="sim-num">' + dfTrt + '</td><td class="sim-num">' + ssTrt.toFixed(2) + '</td><td class="sim-num">' + msTrt.toFixed(2) + '</td><td class="sim-num sim-highlight">' + fCalc.toFixed(2) + (sig ? ' *' : ' NS') + '</td></tr>' +
      (design === "rbd" ? '<tr><td>Blocks (Parity/Shed)</td><td class="sim-num">' + dfBlk + '</td><td class="sim-num">' + ssBlk.toFixed(2) + '</td><td class="sim-num">' + msBlk.toFixed(2) + '</td><td class="sim-num">' + (msBlk / msErr).toFixed(2) + '</td></tr>' : '') +
      '<tr><td>Experimental Error</td><td class="sim-num">' + dfErr + '</td><td class="sim-num">' + ssErr.toFixed(2) + '</td><td class="sim-num">' + msErr.toFixed(2) + '</td><td class="sim-num">—</td></tr>' +
      '<tr><th>Total</th><th class="sim-num">15</th><th class="sim-num">' + ssTot.toFixed(2) + '</th><th class="sim-num">—</th><th class="sim-num">F₀.₀₅ = ' + fCrit.toFixed(2) + '</th></tr></tbody></table>';

    return {
      readouts: [
        { label: "Error MS", value: msErr.toFixed(2), tone: design === "rbd" ? "ok" : "warn" },
        { label: "F-Calculated", value: fCalc.toFixed(2), tone: sig ? "ok" : "danger" },
        { label: "F-Critical (5%)", value: fCrit.toFixed(2), tone: "accent" },
        { label: "ANOVA Result", value: sig ? "Significant (*)" : "Non-Significant", tone: sig ? "ok" : "warn" }
      ],
      bench: bench,
      insight: design === "rbd"
        ? "<b>RBD Local Control in Action!</b> By blocking pens by parity/shed, RBD pulls <b>SS_Blocks (" + ssBlk.toFixed(1) + ")</b> OUT of Experimental Error, slashing Error MS from <b>" + (ssErrCRD / 12).toFixed(2) + "</b> down to <b>" + msErr.toFixed(2) + "</b> and boosting your F-ratio power!"
        : "<b>CRD Limitation:</b> CRD uses only Randomization & Replication (no Local Control). When animals vary by parity/shed (Block Noise = " + blockVar.toFixed(1) + "), that variation inflates Error MS (" + msErr.toFixed(2) + ") and can mask a real diet effect. Switch to <b>RBD</b> to see the F-ratio jump!",
      formula: "F = MS_Treatment / MS_Error   |   CRD Error df = N − t   |   RBD Error df = (t − 1)(r − 1)"
    };
  });

  /* ---- 5.7 Herd Sampling Simulator & Veterinary DBMS/Excel Lab ---- */
  registerRenderer("sampling_excel", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = env.cfg.submode || st.params.mode || "sampling";

    if (mode === "excel") {
      var fnName = st.params.formula || "AVERAGE";
      var vals = [14.2, 16.8, 15.5, 18.1, 13.9, 17.4];
      var mn = env.math.mean(vals), sd = env.math.sd(vals, true);
      var outVal = fnName === "AVERAGE" ? mn.toFixed(2) + " L" :
        (fnName === "STDEV.S" ? sd.toFixed(2) + " L" :
        (fnName === "TTEST" ? "p = 0.007 (**)" : "p = 0.259 (NS)"));
      var syntax = fnName === "AVERAGE" ? "=AVERAGE(B2:B7)" :
        (fnName === "STDEV.S" ? "=STDEV.S(B2:B7)" :
        (fnName === "TTEST" ? "=T.TEST(B2:B7, C2:C7, 2, 2)" : "=CHISQ.TEST(B2:B3, C2:C3)"));

      var padX = 24, padY = 38;
      var cols = ["Cow ID (A)", "Yield L (B)", "Control L (C)", "Breed (D)"];
      var rows = [
        ["IVRI-101", "14.2", "12.5", "Sahiwal"],
        ["IVRI-102", "16.8", "13.1", "Sahiwal"],
        ["IVRI-103", "15.5", "14.0", "Vrindavani"],
        ["IVRI-104", "18.1", "13.8", "Vrindavani"],
        ["IVRI-105", "13.9", "12.9", "Tharparkar"],
        ["IVRI-106", "17.4", "14.2", "Vrindavani"]
      ];
      var cw = (w - padX * 2) / 4, rh = 34;

      ctx.fillStyle = P.surface2;
      env.roundRect(ctx, padX, 12, w - padX * 2, 32, 6); ctx.fill();
      ctx.strokeStyle = P.borderStrong; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = P.blue; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "left";
      ctx.fillText("fx  " + syntax + "  →  " + outVal, padX + 12, 33);

      var y0 = padY + 18;
      for (var c = 0; c < 4; c++) {
        ctx.fillStyle = P.blueLight;
        ctx.fillRect(padX + c * cw, y0, cw, rh);
        ctx.strokeStyle = P.borderStrong; ctx.strokeRect(padX + c * cw, y0, cw, rh);
        ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(cols[c], padX + c * cw + cw / 2, y0 + 22);
      }
      for (var r = 0; r < rows.length; r++) {
        for (var c2 = 0; c2 < 4; c2++) {
          var isSel = fnName === "CHISQ.TEST"
            ? (r < 2 && (c2 === 1 || c2 === 2))
            : (c2 === 1 || (c2 === 2 && fnName === "TTEST"));
          ctx.fillStyle = isSel ? P.tealLight : P.surface;
          ctx.fillRect(padX + c2 * cw, y0 + (r + 1) * rh, cw, rh);
          ctx.strokeStyle = P.border; ctx.strokeRect(padX + c2 * cw, y0 + (r + 1) * rh, cw, rh);
          ctx.fillStyle = P.text; ctx.font = (c2 === 1 || c2 === 2 ? "600 13px " + P.fontMono : "500 13px " + P.fontSans);
          ctx.fillText(rows[r][c2], padX + c2 * cw + cw / 2, y0 + (r + 1) * rh + 22);
        }
      }

      return {
        readouts: [
          { label: "Active Formula", value: syntax, tone: "accent" },
          { label: "Computed Result", value: outVal, tone: "ok" },
          { label: "Primary Key (DBMS)", value: "Cow_ID", tone: "purple" },
          { label: "Sample Size (n)", value: "6 cows", tone: "teal" }
        ],
        insight: "In veterinary herd management, <b>DBMS tables</b> store each animal with a unique <b>Primary Key (Cow_ID)</b> to avoid duplicate records. In <b>MS-Excel</b>, <code>" + syntax + "</code> computes live statistics without manual rounding errors.",
        formula: "SQL: SELECT Breed, AVG(Yield) FROM Herd GROUP BY Breed;   |   Excel: " + syntax
      };
    }

    var method = st.params.method || "srs";
    var colsN = 8, rowsN = 5, selected = {};
    if (method === "srs") [2, 7, 11, 16, 21, 27, 33, 38].forEach(function (i) { selected[i] = true; });
    else if (method === "stratified") [1, 17, 10, 26, 4, 29, 14, 39].forEach(function (i) { selected[i] = true; });
    else if (method === "systematic") { for (var s = 2; s < 40; s += 5) selected[s] = true; }
    else { for (var r2 = 0; r2 < rowsN; r2++) { selected[r2 * colsN + 2] = true; selected[r2 * colsN + 3] = true; } }

    var pad = { l: 24, r: 24, t: 48, b: 30 };
    var cw2 = (w - pad.l - pad.r) / colsN, ch2 = (h - pad.t - pad.b) / rowsN;
    var strataCols = [P.blue, P.teal, P.purple, P.amberFill];
    var strataNames = ["Shed 1: Sahiwal", "Shed 2: Gir", "Shed 3: Murrah", "Shed 4: Crossbred"];

    for (var stIdx = 0; stIdx < 4; stIdx++) {
      var sx0 = pad.l + stIdx * 2 * cw2;
      ctx.fillStyle = strataCols[stIdx]; ctx.globalAlpha = 0.1;
      env.roundRect(ctx, sx0 + 2, pad.t - 26, cw2 * 2 - 4, h - pad.t - pad.b + 30, 8); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = strataCols[stIdx]; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
      ctx.fillText(strataNames[stIdx], sx0 + cw2, pad.t - 10);
    }

    var selCount = 0;
    for (var idx = 0; idx < 40; idx++) {
      var rr = Math.floor(idx / colsN), cc = idx % colsN;
      var cx = pad.l + cc * cw2 + cw2 / 2, cy = pad.t + rr * ch2 + ch2 / 2;
      var isSel2 = !!selected[idx];
      if (isSel2) selCount++;
      ctx.beginPath(); ctx.arc(cx, cy, isSel2 ? 14 : 10, 0, Math.PI * 2);
      ctx.fillStyle = isSel2 ? P.coral : P.surface2; ctx.fill();
      ctx.strokeStyle = isSel2 ? P.coral : P.borderStrong; ctx.lineWidth = isSel2 ? 2.5 : 1.5; ctx.stroke();
      ctx.fillStyle = isSel2 ? P.textInvert : P.textMuted;
      ctx.font = "700 11px " + P.fontMono; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(idx + 1), cx, cy);
    }
    ctx.textBaseline = "alphabetic";

    var descMap = {
      srs: "<b>Simple Random Sampling (SRS):</b> Every animal in the N = 40 herd has an equal chance (1/N) of selection. Best for homogeneous herds.",
      stratified: "<b>Stratified Random Sampling:</b> Herd is divided into homogeneous breed strata (Sahiwal, Gir, Murrah, Crossbred) and sampled proportionally — guarantees representation of every breed and minimizes sampling error!",
      systematic: "<b>Systematic Sampling:</b> Pick a random start (Animal #3) and select every k-th animal (k = N/n = 5: #3, #8, #13, #18…). Fast in field vaccination/serosurveys.",
      cluster: "<b>Cluster Sampling:</b> Randomly select an entire shed/village (Shed 2) and test all animals inside it. Cuts field travel cost in large veterinary surveys."
    };

    return {
      readouts: [
        { label: "Sampling Method", value: method.toUpperCase(), tone: "accent" },
        { label: "Population (N)", value: "40 animals", tone: "teal" },
        { label: "Sample Size (n)", value: selCount + " sampled", tone: "purple" },
        { label: "Sampling Interval (k)", value: method === "systematic" ? "k = N/n = 5" : "N/A" }
      ],
      insight: descMap[method],
      formula: "SRS: P = n/N   |   Systematic: k = N / n   |   Stratified: nᵢ = n · (Nᵢ / N)"
    };
  });

  /* ---- 5.8 Mendelian, Modified Mendelian & Epistasis Cross Simulator ---- */
  registerRenderer("mendelian_epistasis", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var cross = st.params.cross || env.cfg.defaultCross || "mono";

    var presets = {
      mono: {
        name: "Monohybrid Cross (Pp × Pp — Polled vs Horned)",
        ratio: "3 : 1",
        bars: [{ lbl: "Polled", sub: "P_", n: 3, col: P.blue }, { lbl: "Horned", sub: "pp", n: 1, col: P.coral }],
        grid: [["", "P", "p"], ["P", "PP (Polled)", "Pp (Polled)"], ["p", "Pp (Polled)", "pp (Horned)"]],
        insight: "<b>Mendel's Law of Segregation:</b> Heterozygote × Heterozygote (Pp × Pp) gives phenotypic ratio <b>3 Polled : 1 Horned</b> and genotypic ratio <b>1 PP : 2 Pp : 1 pp</b>."
      },
      test: {
        name: "Monohybrid Test Cross (Pp × pp)",
        ratio: "1 : 1",
        bars: [{ lbl: "Polled", sub: "Pp", n: 1, col: P.blue }, { lbl: "Horned", sub: "pp", n: 1, col: P.coral }],
        grid: [["", "p", "p"], ["P", "Pp (Polled)", "Pp (Polled)"], ["p", "pp (Horned)", "pp (Horned)"]],
        insight: "<b>Test Cross:</b> Crossing a phenotypically dominant animal with a homozygous recessive (pp) reveals whether it is homozygous (100% dominant) or heterozygous (<b>1:1 ratio</b>)."
      },
      incomplete: {
        name: "Incomplete Dominance — Andalusian Fowl (Bb × Bb)",
        ratio: "1 : 2 : 1",
        bars: [{ lbl: "Black", sub: "BB", n: 1, col: P.text }, { lbl: "Andalusian Blue", sub: "Bb", n: 2, col: P.blue }, { lbl: "Splash White", sub: "bb", n: 1, col: P.textFaint }],
        grid: [["", "B", "b"], ["B", "BB (Black)", "Bb (Andalusian Blue)"], ["b", "Bb (Andalusian Blue)", "bb (Splash White)"]],
        insight: "<b>Incomplete Dominance:</b> Heterozygote (Bb) shows an intermediate phenotype (Andalusian Blue). Phenotypic and genotypic ratios are identical: <b>1 : 2 : 1</b>."
      },
      codom: {
        name: "Codominance — Shorthorn Cattle Coat (CᴿCᵂ × CᴿCᵂ)",
        ratio: "1 : 2 : 1",
        bars: [{ lbl: "Red", sub: "CᴿCᴿ", n: 1, col: P.coral }, { lbl: "Roan", sub: "CᴿCᵂ", n: 2, col: P.purple }, { lbl: "White", sub: "CᵂCᵂ", n: 1, col: P.textFaint }],
        grid: [["", "Cᴿ", "Cᵂ"], ["Cᴿ", "CᴿCᴿ (Red)", "CᴿCᵂ (Roan — Both expressed)"], ["Cᵂ", "CᴿCᵂ (Roan — Both expressed)", "CᵂCᵂ (White)"]],
        insight: "<b>Codominance:</b> Both alleles express equally and independently in heterozygotes (Roan Shorthorn cattle have distinct red AND white hairs; also seen in ABO/cattle blood groups). Phenotypic = Genotypic ratio = <b>1 : 2 : 1</b>."
      },
      lethal: {
        name: "Dominant with Recessive Lethal Effect — Dexter Cattle / Creeper Fowl (Dd × Dd)",
        ratio: "2 : 1 (Living)",
        bars: [{ lbl: "Dexter (Living)", sub: "Dd (2/3)", n: 2, col: P.amberFill }, { lbl: "Normal Kerry (Living)", sub: "dd (1/3)", n: 1, col: P.sage }],
        grid: [["", "D", "d"], ["D", "DD (Bulldog — LETHAL in utero)", "Dd (Dexter — Short-legged)"], ["d", "Dd (Dexter — Short-legged)", "dd (Normal Kerry)"]],
        insight: "<b>Lethal Gene Ratio (2:1 Living):</b> Homozygous <b>DD</b> (or <b>CpCp</b> in Creeper fowl) dies in utero (Bulldog calf). Because 1/4 die before birth, the living progeny segregate as <b>2 Dexter (66.7%) : 1 Normal Kerry (33.3%)</b>!"
      },
      dihybrid: {
        name: "Dihybrid Independent Assortment (PpBb × PpBb)",
        ratio: "9 : 3 : 3 : 1",
        bars: [{ lbl: "Polled Black", sub: "P_B_", n: 9, col: P.blue }, { lbl: "Polled Red", sub: "P_bb", n: 3, col: P.coral }, { lbl: "Horned Black", sub: "ppB_", n: 3, col: P.teal }, { lbl: "Horned Red", sub: "ppbb", n: 1, col: P.amberFill }],
        grid: [["", "PB", "Pb", "pB", "pb"], ["PB", "PPBB", "PPBb", "PpBB", "PpBb"], ["Pb", "PPBb", "PPbb", "PpBb", "Ppbb"], ["pB", "PpBB", "PpBb", "ppBB", "ppBb"], ["pb", "PpBb", "Ppbb", "ppBb", "ppbb"]],
        insight: "<b>Law of Independent Assortment:</b> Two unlinked genes assort independently to yield the canonical <b>9 : 3 : 3 : 1</b> phenotypic ratio (4 phenotypes, 9 genotypes)."
      },
      epi_rec: {
        name: "Recessive Epistasis — Labrador Coat (BbEe × BbEe)",
        ratio: "9 : 3 : 4",
        bars: [{ lbl: "Black", sub: "B_E_", n: 9, col: P.text }, { lbl: "Chocolate", sub: "bbE_", n: 3, col: P.amber }, { lbl: "Yellow", sub: "B_ee + bbee", n: 4, col: P.amberFill }],
        grid: [["Genotype", "Count / 16", "Coat Phenotype", "Mechanism"], ["B_E_", "9", "Black", "E allows eumelanin; B = black"], ["bbE_", "3", "Chocolate", "E allows eumelanin; bb = brown"], ["B_ee / bbee", "3 + 1 = 4", "Yellow", "ee masks B/b locus (epistatic)!"]],
        insight: "<b>Recessive Epistasis (9:3:4):</b> Homozygous recessive <b>ee</b> prevents eumelanin deposition in hair regardless of B/b, merging the 3 B_ee and 1 bbee classes into <b>4 Yellow</b> Labradors!"
      },
      epi_dom: {
        name: "Dominant Epistasis (12 : 3 : 1 — Coat Inhibitor)",
        ratio: "12 : 3 : 1",
        bars: [{ lbl: "White (Masked)", sub: "I_C_ + I_cc", n: 12, col: P.textFaint }, { lbl: "Colored Dom", sub: "iiC_", n: 3, col: P.blue }, { lbl: "Colored Rec", sub: "iicc", n: 1, col: P.coral }],
        grid: [["Genotype", "Count / 16", "Phenotype"], ["I_C_ & I_cc", "9 + 3 = 12", "White (Dominant I masks C/c)"], ["iiC_", "3", "Pigmented Type 1"], ["iicc", "1", "Pigmented Type 2"]],
        insight: "<b>Dominant Epistasis (12:3:1):</b> A single dominant allele (<b>I_</b>) masks expression of the second gene, collapsing 9 + 3 into <b>12</b>."
      },
      epi_comp: {
        name: "Complementary Genes (9 : 7 — White Leghorn × Silkie)",
        ratio: "9 : 7",
        bars: [{ lbl: "Colored", sub: "C_P_", n: 9, col: P.purple }, { lbl: "White", sub: "C_pp/ccP_/ccpp", n: 7, col: P.textFaint }],
        grid: [["Genotype", "Count / 16", "Phenotype"], ["C_P_", "9", "Colored (Both dominant enzymes present)"], ["C_pp / ccP_ / ccpp", "3 + 3 + 1 = 7", "White (Pathway blocked)"]],
        insight: "<b>Complementary Genes (9:7):</b> Both dominant genes (C_ AND P_) are required in a biochemical pathway to produce pigment. Missing either gives white (3+3+1 = <b>7</b>)."
      },
      epi_dup: {
        name: "Duplicate Dominant Epistasis (15 : 1 — Feathered Shanks)",
        ratio: "15 : 1",
        bars: [{ lbl: "Feathered", sub: "F1_ or F2_", n: 15, col: P.teal }, { lbl: "Clean Shanks", sub: "f1f1 f2f2", n: 1, col: P.coral }],
        grid: [["Genotype", "Count / 16", "Phenotype"], ["F1_F2_, F1_f2f2, f1f1F2_", "9 + 3 + 3 = 15", "Feathered shanks (Either dominant suffices)"], ["f1f1 f2f2", "1", "Clean / Unfeathered shanks"]],
        insight: "<b>Duplicate Genes (15:1):</b> Either dominant gene alone produces the dominant trait; only the double recessive (1/16) shows the alternative phenotype."
      },
      comb: {
        name: "Comb Shape in Poultry (RrPp × RrPp)",
        ratio: "9 : 3 : 3 : 1",
        bars: [{ lbl: "Walnut", sub: "R_P_", n: 9, col: P.coral }, { lbl: "Rose", sub: "R_pp", n: 3, col: P.blue }, { lbl: "Pea", sub: "rrP_", n: 3, col: P.teal }, { lbl: "Single", sub: "rrpp", n: 1, col: P.purple }],
        grid: [["Genotype", "Count / 16", "Comb Phenotype", "Breed Example"], ["R_P_", "9", "Walnut", "Malay"], ["R_pp", "3", "Rose", "Wyandotte"], ["rrP_", "3", "Pea", "Brahma"], ["rrpp", "1", "Single", "White Leghorn"]],
        insight: "<b>Novel Phenotype Interaction (9:3:3:1):</b> Rose (R_pp) × Pea (rrP_) produces 100% <b>Walnut (RrPp)</b> in F1, and <b>9 Walnut : 3 Rose : 3 Pea : 1 Single</b> in F2!"
      }
    };

    var pr = presets[cross] || presets.mono;
    var total = pr.bars.reduce(function (s, b) { return s + b.n; }, 0);
    var pad = { l: 52, r: 28, t: 44, b: 68 };
    env.drawAxes(ctx, pad, w, h, P, pr.name, "Proportion (%)");

    var plotW = w - pad.l - pad.r, plotH = h - pad.t - pad.b;
    var bw = Math.min(104, (plotW / pr.bars.length) * 0.58);
    pr.bars.forEach(function (b, i) {
      var frac = b.n / total;
      var cx = pad.l + ((i + 0.5) / pr.bars.length) * plotW;
      var bh = frac * plotH * 0.88;
      ctx.fillStyle = b.col;
      env.roundRect(ctx, cx - bw / 2, h - pad.b - bh, bw, bh, 8); ctx.fill();
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText(b.n + "/" + total + " (" + (frac * 100).toFixed(0) + "%)", cx, h - pad.b - bh - 10);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans;
      ctx.fillText(b.lbl, cx, h - pad.b + 16);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono;
      ctx.fillText(b.sub, cx, h - pad.b + 31);
    });

    var bench = '<table class="sim-table"><thead><tr>' + pr.grid[0].map(function (hd) { return '<th>' + hd + '</th>'; }).join("") + '</tr></thead><tbody>' +
      pr.grid.slice(1).map(function (row) {
        return '<tr>' + row.map(function (cell, ci) { return '<td' + (ci === 0 ? ' style="font-weight:700;"' : '') + '>' + cell + '</td>'; }).join("") + '</tr>';
      }).join("") + '</tbody></table>';

    return {
      readouts: [
        { label: "Phenotypic Ratio", value: pr.ratio, tone: "accent" },
        { label: "Phenotype Classes", value: String(pr.bars.length), tone: "teal" },
        { label: "Total Parts", value: String(total), tone: "purple" }
      ],
      bench: bench,
      insight: pr.insight,
      formula: "F2 Phenotypic Ratio = " + pr.ratio + "   |   Verify deviation with Chi-Square χ² = Σ(O−E)²/E"
    };
  });

  /* ---- 5.9 Hardy-Weinberg Equilibrium & Forces Changing Gene Frequency ---- */
  registerRenderer("hardy_weinberg", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var p0 = st.params.p0 != null ? st.params.p0 : 0.6;
    var sel = st.params.s != null ? st.params.s : 0.0;
    var selMode = st.params.selMode || "rec"; // rec (against aa), dom (against A_), het (heterozygote advantage)
    var mig = st.params.m != null ? st.params.m : 0.0;
    var mut = st.params.mu != null ? st.params.mu : 0.0;
    var ne = Math.round(st.params.ne != null ? st.params.ne : 500);
    var gens = 40;

    var pHist = [p0], p = p0;
    for (var g = 1; g <= gens; g++) {
      // 1. Forward mutation A -> a
      p = p * (1 - mut);
      // 2. Migration from donor herd with p_m = 0.15
      p = p * (1 - mig) + mig * 0.15;
      // 3. Selection
      var q = 1 - p, wAA = 1, wAa = 1, waa = 1;
      if (selMode === "rec") { waa = 1 - sel; }
      else if (selMode === "dom") { wAA = 1 - sel; wAa = 1 - sel; }
      else if (selMode === "het") { wAA = 1 - sel * 0.6; waa = 1 - sel; }
      var wBar = p * p * wAA + 2 * p * q * wAa + q * q * waa;
      if (wBar > 0.001) p = (p * p * wAA + p * q * wAa) / wBar;
      p = Math.max(0, Math.min(1, p));
      pHist.push(p);
    }

    var driftLines = [];
    if (ne < 250) {
      for (var rep = 0; rep < 3; rep++) {
        var dp = p0, arr = [dp], seed = 137 * (rep + 1) + ne;
        for (var g2 = 1; g2 <= gens; g2++) {
          seed = (seed * 16807) % 2147483647;
          var u = (seed / 2147483647) - 0.5;
          var sdDrift = Math.sqrt((dp * (1 - dp)) / (2 * ne));
          dp = Math.max(0, Math.min(1, dp + u * sdDrift * Math.sqrt(12)));
          arr.push(dp);
        }
        driftLines.push(arr);
      }
    }

    var pad = { l: 56, r: 28, t: 40, b: 54 };
    env.drawAxes(ctx, pad, w, h, P, "Generations (0 to " + gens + ")", "Frequency (0.0 to 1.0)");
    function sx(g) { return pad.l + (g / gens) * (w - pad.l - pad.r); }
    function sy(v) { return h - pad.b - v * (h - pad.t - pad.b); }

    ctx.strokeStyle = P.border; ctx.lineWidth = 1;
    [0.25, 0.5, 0.75, 1.0].forEach(function (lv) {
      ctx.beginPath(); ctx.moveTo(pad.l, sy(lv)); ctx.lineTo(w - pad.r, sy(lv)); ctx.stroke();
      ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontMono; ctx.textAlign = "right";
      ctx.fillText(lv.toFixed(2), pad.l - 8, sy(lv) + 4);
    });
    ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontMono; ctx.textAlign = "center";
    [0, 10, 20, 30, 40].forEach(function (gt) {
      ctx.fillText(String(gt), sx(gt), h - pad.b + 18);
    });

    driftLines.forEach(function (dl) {
      ctx.beginPath();
      dl.forEach(function (v, idx) { if (idx === 0) ctx.moveTo(sx(idx), sy(v)); else ctx.lineTo(sx(idx), sy(v)); });
      ctx.strokeStyle = P.amberFill; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.7; ctx.stroke();
      ctx.globalAlpha = 1;
    });

    function plotSeries(fn, col, dash) {
      ctx.save();
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      pHist.forEach(function (pv, idx) {
        var yv = fn(pv);
        if (idx === 0) ctx.moveTo(sx(idx), sy(yv)); else ctx.lineTo(sx(idx), sy(yv));
      });
      ctx.strokeStyle = col; ctx.lineWidth = dash ? 2 : 3; ctx.stroke();
      ctx.restore();
    }
    plotSeries(function (pv) { return pv; }, P.blue);
    plotSeries(function (pv) { return pv * pv; }, P.teal, [6, 4]);
    plotSeries(function (pv) { return 2 * pv * (1 - pv); }, P.purple, [4, 4]);
    plotSeries(function (pv) { return (1 - pv) * (1 - pv); }, P.coral, [2, 3]);

    var leg = [["p (A)", P.blue], ["p² (AA)", P.teal], ["2pq (Aa)", P.purple], ["q² (aa)", P.coral]];
    var legStep = Math.min(130, (w - pad.l - pad.r) / 4);
    leg.forEach(function (item, idx) {
      var lx = pad.l + idx * legStep;
      ctx.fillStyle = item[1]; ctx.fillRect(lx, 12, 12, 12);
      ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(item[0], lx + 16, 22);
    });

    var pEnd = pHist[gens], qEnd = 1 - pEnd;
    var inEq = sel === 0 && mig === 0 && mut === 0 && ne >= 250;
    return {
      readouts: [
        { label: "Final p / q (Gen 40)", value: pEnd.toFixed(3) + " / " + qEnd.toFixed(3), tone: "accent" },
        { label: "AA (p²)", value: (pEnd * pEnd * 100).toFixed(1) + "%", tone: "teal" },
        { label: "Aa (2pq)", value: (2 * pEnd * qEnd * 100).toFixed(1) + "%", tone: "purple" },
        { label: "aa (q²)", value: (qEnd * qEnd * 100).toFixed(1) + "%", tone: "danger" }
      ],
      insight: inEq
        ? "<b>Hardy-Weinberg Equilibrium Held!</b> With zero selection, migration, or mutation in a large random-mating population (Nₑ = " + ne + "), allele frequencies (p = " + p0.toFixed(2) + ", q = " + (1 - p0).toFixed(2) + ") and genotype frequencies (p², 2pq, q²) remain strictly constant across all generations. Note: Heterozygotes (2pq) peak at <b>50% when p = q = 0.5</b>!"
        : "<b>Equilibrium Disrupted!</b> " + (sel > 0 ? (selMode === "het" ? "<b>Heterozygote Advantage (Overdominance):</b> Both alleles are maintained at a stable balanced polymorphism! " : "Selection (s=" + sel.toFixed(2) + ") shifts allele frequency; against recessive aa, elimination slows when q is small because 'a' hides in Aa carriers! ") : "") + (mut > 0 ? "Mutation (μ=" + mut.toFixed(3) + ") slowly introduces recessive alleles. " : "") + (ne < 250 ? "Small Nₑ (" + ne + ") triggers <b>Random Genetic Drift</b> (amber trajectories)!" : ""),
      formula: "p + q = 1   |   p² + 2pq + q² = 1   |   Δq_sel = −s·p·q² / (1 − s·q²)   |   σ²_drift = pq / (2Nₑ)"
    };
  });

  /* ---- 5.10 Quantitative Genetics, Variance Partitioning & G×E ---- */
  registerRenderer("quant_variance", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = st.params.mode || env.cfg.defaultMode || "variance";
    var pad = { l: 56, r: 28, t: 38, b: 54 };

    if (mode === "polygenic") {
      var loci = Math.round(st.params.loci != null ? st.params.loci : 3);
      var envBlur = st.params.envBlur != null ? st.params.envBlur : 0.35;
      var alleles = 2 * loci;
      var probs = [], maxP = 0;
      for (var k = 0; k <= alleles; k++) {
        var pr = env.math.binomialPMF(alleles, k, 0.5);
        probs.push(pr);
        if (pr > maxP) maxP = pr;
      }
      env.drawAxes(ctx, pad, w, h, P, "Additive Allele Dose (" + loci + " Polygenic Loci → " + (alleles + 1) + " Classes)", "Frequency");
      var plotW = w - pad.l - pad.r, plotH = h - pad.t - pad.b;
      var bw = Math.max(10, (plotW / (alleles + 1)) * 0.72);
      for (var i = 0; i <= alleles; i++) {
        var bx = pad.l + ((i + 0.5) / (alleles + 1)) * plotW - bw / 2;
        var bh = (probs[i] / (maxP * 1.18)) * plotH;
        ctx.fillStyle = P.blueLight; ctx.strokeStyle = P.blue; ctx.lineWidth = 2;
        env.roundRect(ctx, bx, h - pad.b - bh, bw, bh, 4); ctx.fill(); ctx.stroke();
      }
      if (envBlur > 0.05) {
        var mu = alleles / 2, sig = Math.sqrt(alleles * 0.25 + envBlur * envBlur * 2.5);
        var peak = env.math.normalPDF(mu, mu, sig);
        ctx.beginPath();
        for (var j = 0; j <= 140; j++) {
          var xv = (alleles * j) / 140;
          var px = pad.l + ((xv + 0.5) / (alleles + 1)) * plotW;
          var py = h - pad.b - (env.math.normalPDF(xv, mu, sig) / (peak * 1.12)) * plotH;
          if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = P.coral; ctx.lineWidth = 3; ctx.stroke();
      }
      return {
        readouts: [
          { label: "Polygenic Loci (n)", value: String(loci), tone: "accent" },
          { label: "Phenotype Classes (2n+1)", value: String(alleles + 1), tone: "teal" },
          { label: "Extreme Ratio (1/4ⁿ)", value: "1 / " + Math.pow(4, loci), tone: "purple" }
        ],
        insight: "As the number of additive genes increases from <b>1 locus (3 classes)</b> to <b>5 loci (11 classes)</b> and environmental variation blurs boundaries, discrete Mendelian bars merge into a smooth <b>continuous bell curve</b> (milk yield, body weight, fleece weight)!",
        formula: "Classes = 2n + 1   |   P = G + E   |   Quantitative traits follow continuous Normal distribution"
      };
    }

    if (mode === "gxe") {
      var gxe = st.params.gxe != null ? st.params.gxe : 1.0;
      env.drawAxes(ctx, pad, w, h, P, "Environment (Temperate Intensive  →  Tropical Field)", "Lactation Milk Yield (kg)");
      var x1 = pad.l + (w - pad.l - pad.r) * 0.22;
      var x2 = pad.l + (w - pad.l - pad.r) * 0.78;
      var hfTemp = 6800, hfTrop = Math.round(6200 - gxe * 4000);
      var sahTemp = 2600, sahTrop = Math.round(2100 + gxe * 900);
      function sy(v) { return h - pad.b - ((v - 1000) / 6500) * (h - pad.t - pad.b); }

      ctx.strokeStyle = P.blue; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(x1, sy(hfTemp)); ctx.lineTo(x2, sy(hfTrop)); ctx.stroke();
      ctx.strokeStyle = P.coral; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(x1, sy(sahTemp)); ctx.lineTo(x2, sy(sahTrop)); ctx.stroke();

      [[x1, hfTemp, P.blue, "Holstein: " + hfTemp + " kg"], [x2, hfTrop, P.blue, "Holstein: " + hfTrop + " kg"],
       [x1, sahTemp, P.coral, "Sahiwal: " + sahTemp + " kg"], [x2, sahTrop, P.coral, "Sahiwal: " + sahTrop + " kg"]].forEach(function (pt) {
        ctx.beginPath(); ctx.arc(pt[0], sy(pt[1]), 7, 0, Math.PI * 2);
        ctx.fillStyle = pt[2]; ctx.fill();
        ctx.fillStyle = pt[2]; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "center";
        ctx.fillText(pt[3], pt[0], sy(pt[1]) - 12);
      });

      var rankFlip = hfTrop < sahTrop;
      return {
        readouts: [
          { label: "Temperate Winner", value: "Holstein Friesian", tone: "accent" },
          { label: "Tropical Winner", value: rankFlip ? "Sahiwal (Rank Flip!)" : "Holstein (No Flip)", tone: rankFlip ? "danger" : "ok" },
          { label: "G × E Type", value: rankFlip ? "Re-ranking (Crossover)" : (gxe > 0.25 ? "Scale Interaction" : "No G × E (Parallel)"), tone: "purple" }
        ],
        insight: rankFlip
          ? "<b>Crossover G × E Interaction!</b> The lines cross: Holstein dominates in temperate farms (6800 kg), but heat stress and tropical diseases crash its yield below heat-tolerant <b>Sahiwal</b> in tropical India — proving why sires must be tested in the target environment!"
          : "<b>Parallel Lines = Zero G × E:</b> Both breeds shift by the same amount across environments, so ranking stays identical. Slide G × E Strength right to see rank reversal!",
        formula: "P = μ + G + E + (G × E)   |   V_P = V_G + V_E + V_GE + 2·Cov(G, E)"
      };
    }

    var va = st.params.va != null ? st.params.va : 30;
    var vd = st.params.vd != null ? st.params.vd : 12;
    var vi = st.params.vi != null ? st.params.vi : 6;
    var vep = st.params.vep != null ? st.params.vep : 14;
    var vet = st.params.vet != null ? st.params.vet : 38;
    var vp = va + vd + vi + vep + vet || 1;
    var vg = va + vd + vi;
    var h2 = va / vp, H2 = vg / vp, rep = (vg + vep) / vp;

    var barX = 40, barW = w - 80, barY = 54, barH = 52;
    ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
    ctx.fillText("Total Phenotypic Variance (V_P = " + vp.toFixed(0) + ") Partitioned", barX, 32);

    var segs = [
      { lbl: "V_A", val: va, col: P.blue },
      { lbl: "V_D", val: vd, col: P.purple },
      { lbl: "V_I", val: vi, col: P.teal },
      { lbl: "V_Ep", val: vep, col: P.amberFill },
      { lbl: "V_Et", val: vet, col: P.textFaint }
    ];
    var curX = barX;
    segs.forEach(function (s) {
      var sw = (s.val / vp) * barW;
      if (sw > 1) {
        ctx.fillStyle = s.col;
        ctx.fillRect(curX, barY, sw, barH);
        if (sw > 38) {
          ctx.fillStyle = P.textInvert; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
          ctx.fillText(s.lbl + " " + Math.round((s.val / vp) * 100) + "%", curX + sw / 2, barY + 31);
        }
        curX += sw;
      }
    });

    var metrics = [
      { name: "Narrow-Sense Heritability (h² = V_A / V_P)", val: h2, col: P.blue },
      { name: "Broad-Sense Heritability (H² = V_G / V_P)", val: H2, col: P.purple },
      { name: "Repeatability (r = (V_G + V_Ep) / V_P — Upper Limit of h²)", val: rep, col: P.teal }
    ];
    metrics.forEach(function (mt, idx) {
      var my = 148 + idx * 58;
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontSans; ctx.textAlign = "left";
      ctx.fillText(mt.name, barX, my);
      ctx.fillStyle = P.bgAlt;
      env.roundRect(ctx, barX, my + 8, barW, 24, 6); ctx.fill();
      ctx.fillStyle = mt.col;
      env.roundRect(ctx, barX, my + 8, Math.max(8, mt.val * barW), 24, 6); ctx.fill();
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "right";
      ctx.fillText(mt.val.toFixed(3) + " (" + (mt.val * 100).toFixed(1) + "%)", barX + barW, my);
    });

    return {
      readouts: [
        { label: "Narrow h² (V_A/V_P)", value: h2.toFixed(2), tone: "accent" },
        { label: "Broad H² (V_G/V_P)", value: H2.toFixed(2), tone: "purple" },
        { label: "Repeatability (r)", value: rep.toFixed(2), tone: "teal" },
        { label: "Rule Verified", value: "h² ≤ H² ≤ r", tone: "ok" }
      ],
      insight: "<b>VCI Board Favourite:</b> Because <b>V_G = V_A + V_D + V_I</b> and Repeatability includes permanent environment (<b>V_Ep</b>), Repeatability <b>r (" + rep.toFixed(2) + ")</b> is ALWAYS the upper limit of Heritability <b>h² (" + h2.toFixed(2) + ")</b>! Only <b>V_A (Additive variance)</b> is transmitted reliably from parent to offspring.",
      formula: "V_P = V_A + V_D + V_I + V_Ep + V_Et   |   h² = V_A / V_P   |   r = (V_G + V_Ep) / V_P"
    };
  });

  /* ---- 5.11 Selection Response (ΔG = h²·S = i·r_IA·σ_A / L) ---- */
  registerRenderer("selection_response", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state, m = env.math;
    var pSel = (st.params.pSel != null ? st.params.pSel : 20) / 100;
    var h2 = st.params.h2 != null ? st.params.h2 : 0.25;
    var sigmaP = st.params.sigmaP != null ? st.params.sigmaP : 500;
    var genL = st.params.L != null ? st.params.L : 5.0;

    var mu = 3000;
    var zCut = m.invNormal(1 - pSel);
    var xCut = mu + zCut * sigmaP;
    var iVal = m.selectionIntensity(pSel);
    var S = iVal * sigmaP;
    var dG = h2 * S;
    var dGyr = dG / Math.max(0.5, genL);

    var pad = { l: 56, r: 28, t: 46, b: 54 };
    var minX = mu - 3.5 * sigmaP, maxX = mu + 3.5 * sigmaP;
    function sx(x) { return pad.l + ((x - minX) / (maxX - minX)) * (w - pad.l - pad.r); }
    var peak = m.normalPDF(mu, mu, sigmaP);
    function sy(y) { return h - pad.b - (y / (peak * 1.18)) * (h - pad.t - pad.b); }

    env.drawAxes(ctx, pad, w, h, P, "Trait Performance (Mean μ = " + mu + " kg, Selected Top " + Math.round(pSel * 100) + "%)", "Density");

    ctx.beginPath();
    ctx.moveTo(sx(xCut), h - pad.b);
    for (var j = 0; j <= 80; j++) {
      var xv = xCut + ((maxX - xCut) * j) / 80;
      ctx.lineTo(sx(xv), sy(m.normalPDF(xv, mu, sigmaP)));
    }
    ctx.lineTo(sx(maxX), h - pad.b);
    ctx.closePath();
    ctx.fillStyle = P.okSoft; ctx.fill();

    ctx.beginPath();
    for (var k = 0; k <= 150; k++) {
      var xv2 = minX + ((maxX - minX) * k) / 150;
      if (k === 0) ctx.moveTo(sx(xv2), sy(m.normalPDF(xv2, mu, sigmaP)));
      else ctx.lineTo(sx(xv2), sy(m.normalPDF(xv2, mu, sigmaP)));
    }
    ctx.strokeStyle = P.blue; ctx.lineWidth = 3; ctx.stroke();

    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    for (var k2 = 0; k2 <= 150; k2++) {
      var xv3 = minX + ((maxX - minX) * k2) / 150;
      if (k2 === 0) ctx.moveTo(sx(xv3), sy(m.normalPDF(xv3, mu + dG, sigmaP)));
      else ctx.lineTo(sx(xv3), sy(m.normalPDF(xv3, mu + dG, sigmaP)));
    }
    ctx.strokeStyle = P.teal; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = P.ok; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(sx(xCut), pad.t + 6); ctx.lineTo(sx(xCut), h - pad.b); ctx.stroke();
    ctx.fillStyle = P.ok; ctx.font = "700 12px " + P.fontSans; ctx.textAlign = "center";
    ctx.fillText("Cutoff (" + Math.round(pSel * 100) + "%)", Math.min(w - 55, Math.max(pad.l + 55, sx(xCut))), pad.t);

    var xMeanSel = mu + S;
    ctx.strokeStyle = P.coral; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(sx(mu), pad.t + 28); ctx.lineTo(sx(xMeanSel), pad.t + 28); ctx.stroke();
    ctx.fillStyle = P.coral; ctx.font = "700 12px " + P.fontMono;
    ctx.fillText("S = +" + S.toFixed(0), (sx(mu) + sx(xMeanSel)) / 2, pad.t + 22);

    env.drawBadge(ctx, pad.l + 6, 18, genL + " years per generation   ·   +" + dGyr.toFixed(1) + " kg/year", P.teal, P.textInvert, "left");
    var traitHint = h2 < 0.15 ? "Low h² (Fertility/Fitness): Individual selection is weak — use Family/Progeny testing!"
      : (h2 < 0.35 ? "Medium h² (Milk Yield ~0.25): Combine Individual + Progeny/BLUP evaluation."
      : "High h² (Fat% / Carcass / Growth ~0.50): Mass/Individual selection gives rapid genetic gain!");

    return {
      readouts: [
        { label: "Intensity (i)", value: iVal.toFixed(3), tone: "accent", sub: "Top " + Math.round(pSel * 100) + "% selected" },
        { label: "Diff. (S = i·σ_P)", value: "+" + S.toFixed(1) + " kg", tone: "purple" },
        { label: "ΔG / Generation", value: "+" + dG.toFixed(1) + " kg", tone: "teal" },
        { label: "ΔG / Year (ΔG/L)", value: "+" + dGyr.toFixed(1) + " kg/yr", tone: "ok", sub: "at L = " + genL.toFixed(1) + " yrs" }
      ],
      insight: "<b>" + traitHint + "</b> Selecting a smaller top % raises intensity <b>i (" + iVal.toFixed(2) + ")</b>, while cutting generation interval <b>L (" + genL.toFixed(1) + " yr)</b> via Genomic Selection/MOET multiplies annual gain <b>ΔG/year</b>!",
      formula: "ΔG = h² · S = i · h² · σ_P   |   ΔG/year = (i · r_IA · σ_A) / L"
    };
  });

  /* ---- 5.12 Multi-Trait Selection Comparator (Tandem vs ICL vs Selection Index) ---- */
  registerRenderer("multi_trait_selection", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var method = st.params.method || "index";
    var pad = { l: 58, r: 28, t: 38, b: 54 };
    env.drawAxes(ctx, pad, w, h, P, "Trait 1: Milk Yield (Std. Units)", "Trait 2: Fat % / Fertility (Std. Units)");

    var herd = [];
    for (var i = 0; i < 80; i++) {
      var a1 = Math.sin(i * 12.9898) * 43758.5453; var u1 = a1 - Math.floor(a1);
      var a2 = Math.sin(i * 78.233 + 1.5) * 43758.5453; var u2 = a2 - Math.floor(a2);
      var x = 10 + u1 * 80, y = 10 + u2 * 80;
      herd.push({ x: x, y: y, score: 0.6 * x + 0.4 * y });
    }

    function sx(v) { return pad.l + (v / 100) * (w - pad.l - pad.r); }
    function sy(v) { return h - pad.b - (v / 100) * (h - pad.t - pad.b); }

    var selSet = [];
    if (method === "tandem") {
      var sortedT = herd.slice().sort(function (a, b) { return b.x - a.x; });
      var cutX = sortedT[19].x;
      ctx.fillStyle = P.okSoft;
      ctx.fillRect(sx(cutX), pad.t, w - pad.r - sx(cutX), h - pad.b - pad.t);
      ctx.strokeStyle = P.ok; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx(cutX), pad.t); ctx.lineTo(sx(cutX), h - pad.b); ctx.stroke();
      herd.forEach(function (a) { a.sel = a.x >= cutX; if (a.sel) selSet.push(a); });
    } else if (method === "icl") {
      var sortedICL = herd.map(function (a) { return Math.min(a.x, a.y); }).sort(function (a, b) { return b - a; });
      var cutICL = sortedICL[19];
      var cxCut = cutICL, cyCut = cutICL;
      ctx.fillStyle = P.okSoft;
      ctx.fillRect(sx(cxCut), pad.t, w - pad.r - sx(cxCut), sy(cyCut) - pad.t);
      ctx.strokeStyle = P.ok; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx(cxCut), pad.t); ctx.lineTo(sx(cxCut), sy(cyCut)); ctx.lineTo(w - pad.r, sy(cyCut)); ctx.stroke();
      herd.forEach(function (a) { a.sel = (a.x >= cxCut && a.y >= cyCut); if (a.sel) selSet.push(a); });
    } else {
      var sortedI = herd.slice().sort(function (a, b) { return b.score - a.score; });
      var cutI = sortedI[19].score;
      var xTop = Math.max(0, (cutI - 40) / 0.6);
      var rawYRight = (cutI - 60) / 0.4;
      ctx.beginPath();
      ctx.moveTo(sx(xTop), sy(100));
      if (rawYRight >= 0) {
        ctx.lineTo(sx(100), sy(rawYRight));
      } else {
        var xBot = Math.min(100, cutI / 0.6);
        ctx.lineTo(sx(xBot), sy(0));
        ctx.lineTo(sx(100), sy(0));
      }
      ctx.lineTo(sx(100), pad.t);
      ctx.closePath();
      ctx.fillStyle = P.okSoft; ctx.fill();
      ctx.strokeStyle = P.ok; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sx(xTop), sy(100));
      if (rawYRight >= 0) ctx.lineTo(sx(100), sy(rawYRight));
      else ctx.lineTo(sx(Math.min(100, cutI / 0.6)), sy(0));
      ctx.stroke();
      herd.forEach(function (a) { a.sel = a.score >= cutI; if (a.sel) selSet.push(a); });
    }

    herd.forEach(function (a) {
      ctx.beginPath();
      ctx.arc(sx(a.x), sy(a.y), a.sel ? 7 : 5, 0, Math.PI * 2);
      ctx.fillStyle = a.sel ? P.blue : P.textFaint; ctx.fill();
      if (a.sel) { ctx.strokeStyle = P.surface; ctx.lineWidth = 1.5; ctx.stroke(); }
    });

    var popH = env.math.mean(herd.map(function (a) { return a.score; }));
    var selH = selSet.length ? env.math.mean(selSet.map(function (a) { return a.score; })) : popH;
    var gainH = selH - popH;

    return {
      readouts: [
        { label: "Method", value: method === "index" ? "Selection Index" : (method === "icl" ? "Indep. Culling" : "Tandem"), tone: "accent" },
        { label: "Animals Selected", value: selSet.length + " / 80", tone: "teal" },
        { label: "Net Merit Gain (ΔH)", value: "+" + gainH.toFixed(1) + " pts", tone: method === "index" ? "ok" : "warn" },
        { label: "Efficiency Rank", value: method === "index" ? "#1 Most Efficient" : (method === "icl" ? "#2 Intermediate" : "#3 Least Efficient"), tone: method === "index" ? "ok" : "purple" }
      ],
      insight: method === "index"
        ? "<b>Selection Index (Hazel & Lush) is ALWAYS Most Efficient!</b> The diagonal index line allows an elite cow in Milk Yield to compensate for slightly average Fat %, capturing the highest aggregate economic gain (<b>ΔH = +" + gainH.toFixed(1) + "</b>)!"
        : (method === "icl"
          ? "<b>Independent Culling Levels (L-shaped cutoff):</b> Any animal failing EITHER cutoff is culled immediately — even a champion milk producer with 0.1% lower fat! Useful when traits are expressed at different ages, but less efficient than Selection Index."
          : "<b>Tandem Selection (Vertical cutoff):</b> Selects for only ONE trait at a time, ignoring Trait 2 completely. Least efficient method — especially if traits are negatively correlated!"),
      formula: "I = b₁X₁ + b₂X₂ + … + bₙXₙ   |   Efficiency: Selection Index > Independent Culling > Tandem"
    };
  });

  /* ---- 5.13 Wright's Inbreeding Coefficient (F_X) & Exact Relationship (R_SD) ---- */
  registerRenderer("pedigree_inbreeding", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mating = st.params.mating || "fullsib";
    var fAnc = st.params.fA != null ? st.params.fA : 0;

    var presets = {
      selfing: { name: "Self-Fertilization", paths: "1 path (n₁=0, n₂=0)", n1: 0, n2: 0, nPaths: 1,
        calcR: function () { return 1.0; },
        nodes: [{ id: "Parent (A)", x: 0.5, y: 0.22, ca: true }, { id: "Offspring X", x: 0.5, y: 0.78, target: true }],
        edges: [["Parent (A)", "Offspring X", -34], ["Parent (A)", "Offspring X", 34]] },
      parent_off: { name: "Parent × Offspring (Sire × Daughter)", paths: "1 path (n₁=0, n₂=1)", n1: 0, n2: 1, nPaths: 1,
        calcR: function (fA) { return 0.5 * Math.sqrt(1 + fA); },
        nodes: [{ id: "Sire (A)", x: 0.34, y: 0.20, ca: true }, { id: "Dam", x: 0.72, y: 0.20 }, { id: "Daughter", x: 0.62, y: 0.52 }, { id: "Offspring X", x: 0.48, y: 0.84, target: true }],
        edges: [["Sire (A)", "Daughter", 0], ["Dam", "Daughter", 0], ["Sire (A)", "Offspring X", 0], ["Daughter", "Offspring X", 0]] },
      fullsib: { name: "Full-Sib Mating (Brother × Sister)", paths: "2 paths via Sire A & Dam B (each n₁=1, n₂=1)", n1: 1, n2: 1, nPaths: 2,
        calcR: function (fA) { return 0.5 * (1 + fA); },
        nodes: [{ id: "Sire (A)", x: 0.32, y: 0.16, ca: true }, { id: "Dam (B)", x: 0.68, y: 0.16, ca: true }, { id: "Brother (S)", x: 0.32, y: 0.52 }, { id: "Sister (D)", x: 0.68, y: 0.52 }, { id: "Offspring X", x: 0.5, y: 0.85, target: true }],
        edges: [["Sire (A)", "Brother (S)", 0], ["Sire (A)", "Sister (D)", 0], ["Dam (B)", "Brother (S)", 0], ["Dam (B)", "Sister (D)", 0], ["Brother (S)", "Offspring X", 0], ["Sister (D)", "Offspring X", 0]] },
      halfsib: { name: "Half-Sib Mating (Common Sire A)", paths: "1 path via Common Sire A (n₁=1, n₂=1)", n1: 1, n2: 1, nPaths: 1,
        calcR: function (fA) { return 0.25 * (1 + fA); },
        nodes: [{ id: "Common Sire (A)", x: 0.5, y: 0.16, ca: true }, { id: "Dam 1", x: 0.16, y: 0.16 }, { id: "Dam 2", x: 0.84, y: 0.16 }, { id: "Half-Bro", x: 0.32, y: 0.52 }, { id: "Half-Sis", x: 0.68, y: 0.52 }, { id: "Offspring X", x: 0.5, y: 0.85, target: true }],
        edges: [["Common Sire (A)", "Half-Bro", 0], ["Common Sire (A)", "Half-Sis", 0], ["Dam 1", "Half-Bro", 0], ["Dam 2", "Half-Sis", 0], ["Half-Bro", "Offspring X", 0], ["Half-Sis", "Offspring X", 0]] },
      cousin: { name: "First-Cousin Mating", paths: "2 paths (each n₁=2, n₂=2)", n1: 2, n2: 2, nPaths: 2,
        calcR: function (fA) { return 0.125 * (1 + fA); },
        nodes: [{ id: "GP1 (A)", x: 0.35, y: 0.14, ca: true }, { id: "GP2 (B)", x: 0.65, y: 0.14, ca: true }, { id: "Parent 1", x: 0.30, y: 0.40 }, { id: "Parent 2", x: 0.70, y: 0.40 }, { id: "Cousin 1", x: 0.30, y: 0.64 }, { id: "Cousin 2", x: 0.70, y: 0.64 }, { id: "Offspring X", x: 0.5, y: 0.88, target: true }],
        edges: [["GP1 (A)", "Parent 1", 0], ["GP1 (A)", "Parent 2", 0], ["GP2 (B)", "Parent 1", 0], ["GP2 (B)", "Parent 2", 0], ["Parent 1", "Cousin 1", 0], ["Parent 2", "Cousin 2", 0], ["Cousin 1", "Offspring X", 0], ["Cousin 2", "Offspring X", 0]] }
    };

    var pr = presets[mating] || presets.fullsib;
    var fX = pr.nPaths * Math.pow(0.5, pr.n1 + pr.n2 + 1) * (1 + fAnc);
    var rSD = Math.min(1.0, pr.calcR(fAnc));
    var nodeMap = {};
    pr.nodes.forEach(function (nd) { nodeMap[nd.id] = { x: nd.x * w, y: nd.y * h, ca: nd.ca, target: nd.target, id: nd.id }; });

    pr.edges.forEach(function (ed) {
      var a = nodeMap[ed[0]], b = nodeMap[ed[1]];
      ctx.strokeStyle = (a.ca || b.target) ? P.blue : P.borderStrong;
      ctx.lineWidth = (a.ca || b.target) ? 3 : 2;
      ctx.beginPath();
      if (ed[2]) {
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo((a.x + b.x) / 2 + ed[2] * 2, (a.y + b.y) / 2, b.x, b.y);
      } else {
        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
    });

    // Draw crisp pill nodes sized to text (zero text overflow!)
    ctx.font = "700 12px " + P.fontSans;
    pr.nodes.forEach(function (nd) {
      var p = nodeMap[nd.id];
      var tw = ctx.measureText(nd.id).width;
      var pw = Math.max(66, tw + 24), ph = 32;
      ctx.fillStyle = p.target ? P.coral : (p.ca ? P.blue : P.surface2);
      env.roundRect(ctx, p.x - pw / 2, p.y - ph / 2, pw, ph, 16);
      ctx.fill();
      ctx.strokeStyle = p.target ? P.coral : (p.ca ? P.blueDark : P.borderStrong);
      ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = (p.target || p.ca) ? P.textInvert : P.text;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(nd.id, p.x, p.y);
    });
    ctx.textBaseline = "alphabetic";

    return {
      readouts: [
        { label: "Inbreeding (F_X)", value: (fX * 100).toFixed(2) + "% (" + fX.toFixed(4) + ")", tone: fX >= 0.25 ? "danger" : "warn" },
        { label: "Relationship (R_SD)", value: (rSD * 100).toFixed(1) + "%", tone: "accent" },
        { label: "Wright's Path Count", value: pr.paths, tone: "purple" },
        { label: "Heterozygosity Loss", value: "−" + (fX * 100).toFixed(1) + "%", tone: "danger" }
      ],
      insight: "<b>" + pr.name + ":</b> " + pr.paths + ". Using Wright's formula, <b>F_X = " + (fX * 100).toFixed(2) + "%</b> and <b>R_SD = " + (rSD * 100).toFixed(1) + "%</b>. Inbreeding increases homozygosity and exposes deleterious recessives, causing <b>Inbreeding Depression</b> — most severe in <b>low-h² fitness &amp; fertility traits</b>!",
      formula: "F_X = Σ [ (½)^(n₁ + n₂ + 1) · (1 + F_A) ]   |   R_SD = Σ[(½)^(n₁+n₂)(1+F_A)] / √[(1+F_S)(1+F_D)]"
    };
  });

  /* ---- 5.14 Outbreeding, Grading-Up & Heterosis (H%) Lab ---- */
  registerRenderer("crossbreeding_heterosis", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var mode = st.params.mode || env.cfg.defaultMode || "grading";
    var pad = { l: 56, r: 28, t: 40, b: 54 };

    if (mode === "grading") {
      var gens = Math.round(st.params.gens != null ? st.params.gens : 7);
      env.drawAxes(ctx, pad, w, h, P, "Backcross Generation (Non-descript × Purebred Sire)", "Exotic / Purebred Inheritance (%)");
      var plotW = w - pad.l - pad.r, plotH = h - pad.t - pad.b;
      var bw = Math.min(64, (plotW / gens) * 0.65);

      for (var g = 1; g <= gens; g++) {
        var exotic = (1 - Math.pow(0.5, g)) * 100;
        var cx = pad.l + ((g - 0.5) / gens) * plotW;
        var bh = (exotic / 100) * plotH;
        ctx.fillStyle = P.bgAlt;
        ctx.fillRect(cx - bw / 2, pad.t, bw, plotH - bh);
        ctx.fillStyle = P.blue;
        env.roundRect(ctx, cx - bw / 2, h - pad.b - bh, bw, bh, 4); ctx.fill();
        ctx.fillStyle = P.text; ctx.font = "700 12px " + P.fontMono; ctx.textAlign = "center";
        ctx.fillText(exotic.toFixed(1) + "%", cx, h - pad.b - bh - 8);
        ctx.fillStyle = P.textMuted; ctx.font = "700 12px " + P.fontSans;
        ctx.fillText("G" + g, cx, h - pad.b + 20);
      }

      var curExotic = (1 - Math.pow(0.5, gens)) * 100;
      return {
        readouts: [
          { label: "Generation", value: "G" + gens, tone: "accent" },
          { label: "Purebred Inheritance", value: curExotic.toFixed(2) + "%", tone: "ok" },
          { label: "Nondescript Remaining", value: (100 - curExotic).toFixed(2) + "%", tone: "warn" },
          { label: "Purebred Status", value: gens >= 7 ? "Achieved (≥99.2%)" : "In Progress", tone: gens >= 7 ? "ok" : "purple" }
        ],
        insight: "<b>Grading-Up Progression:</b> Continuous backcrossing of non-descript females to purebred sires (e.g., Murrah buffalo or Sahiwal bulls) replaces half the remaining non-descript genes every generation: <b>50% → 75% → 87.5% → 93.75% → 96.88% → 98.44% → 99.22%</b>. After <b>7–8 generations</b>, animals are phenotypically purebred!",
        formula: "Purebred % in Gen n = [ 1 − (½)ⁿ ] × 100"
      };
    }

    var pA = st.params.pA != null ? st.params.pA : 2200;
    var pB = st.params.pB != null ? st.params.pB : 4200;
    var f1 = st.params.f1 != null ? st.params.f1 : 3680;
    var pMid = (pA + pB) / 2;
    var hPct = ((f1 - pMid) / pMid) * 100;

    env.drawBadge(ctx, w / 2, 17, "Parent average " + pMid + " kg    ·    Cross " + f1 + " kg    ·    Heterosis " + hPct.toFixed(2) + "%", P.teal, P.textInvert, "center");
    var systems = [
      { lbl: "2-Breed F1", ret: 100, col: P.blue },
      { lbl: "3-Breed Term.", ret: 100, col: P.teal },
      { lbl: "Crisscross", ret: 66.7, col: P.purple },
      { lbl: "3-Breed Rot.", ret: 85.7, col: P.sage },
      { lbl: "2-Br Synth.", ret: 50.0, col: P.amberFill }
    ];
    env.drawAxes(ctx, pad, w, h, P, "Crossbreeding System", "Retained Individual Heterosis (%)");
    var pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
    var sw = Math.min(82, (pw / systems.length) * 0.62);
    systems.forEach(function (sys, i) {
      var cx = pad.l + ((i + 0.5) / systems.length) * pw;
      var bh = (sys.ret / 110) * ph;
      ctx.fillStyle = sys.col;
      env.roundRect(ctx, cx - sw / 2, h - pad.b - bh, sw, bh, 6); ctx.fill();
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText(sys.ret.toFixed(1) + "%", cx, h - pad.b - bh - 8);
      ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontSans;
      ctx.fillText(sys.lbl, cx, h - pad.b + 20);
    });

    var isSynth = env.cfg && env.cfg.tag && env.cfg.tag.indexOf("BREED SYNTHESIS") >= 0;
    return {
      readouts: [
        { label: "Mid-Parent (P̄)", value: pMid.toFixed(0) + " kg", tone: "accent" },
        { label: isSynth ? "Synthetic Mean" : "F1 Mean (F̄₁)", value: f1.toFixed(0) + " kg", tone: "teal" },
        { label: "Heterosis (H%)", value: (hPct >= 0 ? "+" : "") + hPct.toFixed(2) + "%", tone: hPct > 0 ? "ok" : "danger" },
        { label: "Crisscross / 3-Rot", value: "66.7% / 85.7%", tone: "purple" }
      ],
      insight: "<b>Heterosis (Hybrid Vigour):</b> " + (isSynth ? "Synthesized crossbred" : "F1") + " (" + f1 + " kg) compared with the parental average (" + pMid + " kg) gives <b>" + hPct.toFixed(1) + "%</b>. Retained heterosis at equilibrium: <b>2-breed Crisscrossing = 66.7%</b>, <b>3-breed Rotational = 85.7%</b>, and <b>n-breed Synthetic = (n−1)/n</b>!",
      formula: "H% = [ (F̄₁ − P̄) / P̄ ] × 100   |   Rotational Retained H = (2ⁿ − 2) / (2ⁿ − 1)"
    };
  });

  /* ---- 5.15 Sire Evaluation (Contemporary Comparison & BLUP) & Genomic Selection ---- */
  registerRenderer("sire_blup_onbs", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var method = st.params.method || "blup";
    var nDau = Math.round(st.params.nDau != null ? st.params.nDau : 40);
    var h2 = 0.25;
    var k = (4 - h2) / h2;
    var wFactor = nDau / (nDau + k);

    var sires = [
      { name: "Bull A (Elite Herd)", dauAvg: 4350, herdAvg: 4200, col: P.amberFill },
      { name: "Bull B (Avg Herd)", dauAvg: 3450, herdAvg: 3000, col: P.blue },
      { name: "Bull C (Poor Herd)", dauAvg: 2900, herdAvg: 2200, col: P.teal }
    ];
    var breedAvg = 3133;
    sires.forEach(function (s) {
      s.dev = s.dauAvg - s.herdAvg;
      s.cc = breedAvg + 2 * wFactor * s.dev;
      s.score = method === "raw" ? s.dauAvg : s.cc;
    });
    var ranked = sires.slice().sort(function (a, b) { return b.score - a.score; });

    var pad = { l: 64, r: 28, t: 44, b: 56 };
    env.drawAxes(ctx, pad, w, h, P, method === "raw" ? "Raw Daughter Average (Biased by Herd Environment!)" : "BLUP / Contemporary Comparison Breeding Value (Herd-Adjusted)", "Merit (kg)");
    var pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;

    // Y-axis ticks
    ctx.strokeStyle = P.border; ctx.lineWidth = 1;
    [2000, 3000, 4000, 5000].forEach(function (yv) {
      var py = h - pad.b - ((yv - 1500) / 3500) * ph;
      ctx.beginPath(); ctx.moveTo(pad.l, py); ctx.lineTo(w - pad.r, py); ctx.stroke();
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontMono; ctx.textAlign = "right";
      ctx.fillText(String(yv), pad.l - 6, py + 4);
    });

    var bw = Math.min(96, (pw / 3) * 0.56);
    sires.forEach(function (s, idx) {
      var cx = pad.l + ((idx + 0.5) / 3) * pw;
      var bh = ((s.score - 1500) / 3500) * ph;
      ctx.fillStyle = s.col;
      env.roundRect(ctx, cx - bw / 2, h - pad.b - Math.max(20, bh), bw, Math.max(20, bh), 8); ctx.fill();
      ctx.fillStyle = P.text; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText(Math.round(s.score) + " kg", cx, h - pad.b - Math.max(20, bh) - 10);
      ctx.fillStyle = P.textMuted; ctx.font = "600 12px " + P.fontSans;
      ctx.fillText(s.name, cx, h - pad.b + 20);
    });

    var acc = Math.sqrt((nDau * h2) / (4 + (nDau - 1) * h2));
    var bench = '<table class="sim-table"><thead><tr><th>Sire</th><th>Daughter Avg</th><th>Herd Avg (H)</th><th>Dev (D − H)</th><th>EBV (Sire BV)</th><th>PTA (½ EBV Dev)</th></tr></thead><tbody>' +
      sires.map(function (s) {
        var pta = wFactor * s.dev;
        return '<tr><td><b>' + s.name + '</b></td><td class="sim-num">' + s.dauAvg + '</td><td class="sim-num">' + s.herdAvg + '</td><td class="sim-num">+' + s.dev + '</td><td class="sim-num sim-highlight">' + Math.round(s.cc) + ' kg</td><td class="sim-num">+' + Math.round(pta) + ' kg</td></tr>';
      }).join("") + '</tbody></table>';

    return {
      readouts: [
        { label: "#1 Ranked Sire", value: ranked[0].name.split(" ")[0] + " " + ranked[0].name.split(" ")[1], tone: "ok" },
        { label: "Reg. Weight (n/(n+k))", value: wFactor.toFixed(2), tone: "accent", sub: "k = (4−h²)/h² = 15" },
        { label: "Progeny Accuracy (r_IA)", value: (acc * 100).toFixed(1) + "%", tone: "purple", sub: "n = " + nDau + " daughters" }
      ],
      bench: bench,
      insight: method === "raw"
        ? "<b>Trap of Raw Daughter Average!</b> Bull A looks #1 (4350 kg) ONLY because his daughters live in an elite herd (4200 kg, +150 kg above contemporaries), while <b>Bull C (+700 kg above herd!)</b> looks worst! Switch to <b>BLUP / Contemporary Comparison</b> to remove herd bias."
        : "<b>BLUP / Contemporary Comparison Reveals the True Champion!</b> After adjusting for Herd-Year-Season fixed effects, <b>Bull C (+700 kg superiority)</b> jumps from #3 to <b>#1</b>! Notice <b>PTA (Predicted Transmitting Ability) = ½ EBV deviation</b> because a sire transmits only half his genes to each calf.",
      formula: "EBV = μ + [2n/(n+k)](D̄ − H̄)   |   PTA = [n/(n+k)](D̄ − H̄)   |   k = (4 − h²)/h²   |   BLUP: y = Xb + Zu + e"
    };
  });

  /* ---- 5.16 EPA & MPPA Calculator (Practical 3 — Lush's Formula) ---- */
  registerRenderer("epa_mppa", function (env) {
    var ctx = env.ctx, w = env.w, h = env.h, P = env.P, st = env.state;
    var r = st.params.r != null ? st.params.r : 0.45;
    var nA = Math.round(st.params.nA != null ? st.params.nA : 1);
    var nB = Math.round(st.params.nB != null ? st.params.nB : 4);
    var hAvg = 3000, pA = 4100, pB = 3850;

    function calc(pMean, nRec) {
      var wt = (nRec * r) / (1 + (nRec - 1) * r);
      var epa = wt * (pMean - hAvg);
      return { wt: wt, epa: epa, mppa: hAvg + epa };
    }
    var cA = calc(pA, nA), cB = calc(pB, nB);

    var pad = { l: 64, r: 28, t: 44, b: 56 };
    env.drawAxes(ctx, pad, w, h, P, "Cow Comparison (Herd Average H̄ = 3000 kg)", "Milk Yield / MPPA (kg)");
    var pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
    var bars = [
      { lbl: "Cow A Raw", val: pA, col: P.bgAlt, txt: P.textMuted },
      { lbl: "Cow A MPPA (n=" + nA + ")", val: cA.mppa, col: P.blue, txt: P.blue },
      { lbl: "Cow B Raw", val: pB, col: P.bgAlt, txt: P.textMuted },
      { lbl: "Cow B MPPA (n=" + nB + ")", val: cB.mppa, col: P.teal, txt: P.teal }
    ];
    var bw = Math.min(86, (pw / 4) * 0.62);
    bars.forEach(function (b, idx) {
      var cx = pad.l + ((idx + 0.5) / 4) * pw;
      var bh = ((b.val - 2500) / 2000) * ph;
      ctx.fillStyle = b.col;
      env.roundRect(ctx, cx - bw / 2, h - pad.b - Math.max(16, bh), bw, Math.max(16, bh), 6); ctx.fill();
      ctx.fillStyle = b.txt; ctx.font = "700 13px " + P.fontMono; ctx.textAlign = "center";
      ctx.fillText(Math.round(b.val) + " kg", cx, h - pad.b - Math.max(16, bh) - 8);
      ctx.fillStyle = P.textMuted; ctx.font = "600 11px " + P.fontSans;
      ctx.fillText(b.lbl, cx, h - pad.b + 20);
    });

    var winner = cB.mppa > cA.mppa ? "Cow B (More Records!)" : "Cow A";
    var bench = '<table class="sim-table"><thead><tr><th>Cow</th><th>Records (n)</th><th>Avg Yield (P̄)</th><th>Weight nr/[1+(n−1)r]</th><th>EPA (kg)</th><th>MPPA (kg)</th></tr></thead><tbody>' +
      '<tr><td><b>Cow A</b></td><td class="sim-num">' + nA + '</td><td class="sim-num">' + pA + '</td><td class="sim-num">' + cA.wt.toFixed(3) + '</td><td class="sim-num">+' + cA.epa.toFixed(1) + '</td><td class="sim-num sim-highlight">' + cA.mppa.toFixed(1) + '</td></tr>' +
      '<tr><td><b>Cow B</b></td><td class="sim-num">' + nB + '</td><td class="sim-num">' + pB + '</td><td class="sim-num">' + cB.wt.toFixed(3) + '</td><td class="sim-num">+' + cB.epa.toFixed(1) + '</td><td class="sim-num sim-highlight">' + cB.mppa.toFixed(1) + '</td></tr></tbody></table>';

    return {
      readouts: [
        { label: "Cow A MPPA", value: cA.mppa.toFixed(1) + " kg", tone: "accent" },
        { label: "Cow B MPPA", value: cB.mppa.toFixed(1) + " kg", tone: "teal" },
        { label: "Repeatability (r)", value: r.toFixed(2), tone: "purple" },
        { label: "Higher MPPA Cow", value: winner, tone: "ok" }
      ],
      bench: bench,
      insight: "<b>Why MPPA Matters for Culling Decisions:</b> Cow A has a higher raw average (4100 kg) on only <b>" + nA + " lactation(s)</b>, so her record is regressed heavily toward the herd mean (weight = " + cA.wt.toFixed(2) + "). Cow B's <b>" + nB + " repeated records</b> earn a much higher reliability weight (" + cB.wt.toFixed(2) + ") — often ranking Cow B higher in true producing ability!",
      formula: "EPA = [nr / (1 + (n−1)r)] · (P̄ − H̄)   |   MPPA = H̄ + EPA"
    };
  });

  return {
    registerRenderer: registerRenderer,
    registerTopic: registerTopic,
    registerTopics: registerTopics,
    mount: mount,
    unmount: unmount,
    math: math,
    getPalette: getPalette
  };
})();
