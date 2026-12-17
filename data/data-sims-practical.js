/* ============================================================
   data-sims-practical.js — Practical Units 1, 2 & 3 Lab Benches
   All 25 Practicals upgraded to Interactive Numerical & Visual Benches
   ============================================================ */
(function () {
  "use strict";
  if (!window.simEngine) return;

  window.simEngine.registerTopics({
    /* ---- PRACTICAL UNIT 1 (11 Labs: p1-t01 .. p1-t11) ---- */
    "p1-t01": {
      type: "u1_classification_binning",
      tag: "PRACTICAL 1 · DATA TABULATION BENCH",
      title: "Virtual Bench: Frequency Table, Midpoints (X) & Sturges' Binning",
      memoryHook: "Practical Exam Checklist: Always compute <b>Range → Sturges k → Class Width → Midpoints (X) → Cumulative Freq (cf)</b>!",
      animated: false,
      controls: [
        { id: "bins", type: "slider", label: "Class Intervals (k)", min: 3, max: 7, step: 1, value: 5, format: function (v) { return v + " classes"; } },
        { id: "clsType", type: "toggle", label: "Method", value: "exclusive", options: [
          { value: "exclusive", label: "Exclusive" }, { value: "inclusive", label: "Inclusive" }
        ]}
      ]
    },
    "p1-t02": {
      type: "u1_charts_ogive",
      tag: "PRACTICAL 1 · GRAPHICAL LAB",
      title: "Virtual Bench: Bar Diagram, Histogram, Frequency Polygon & Ogive Median",
      memoryHook: "Draw <b>Histogram</b> on continuous boundaries (touching bars → Mode); intersect <b>Less-Than + More-Than Ogives</b> → Median!",
      animated: false,
      controls: [
        { id: "chart", type: "toggle", label: "Plot Type", value: "ogive", options: [
          { value: "bar", label: "Bar" }, { value: "hist", label: "Histogram" },
          { value: "polygon", label: "Polygon" }, { value: "ogive", label: "Ogive (Median)" }, { value: "pie", label: "Pie (360°)" }
        ]}
      ]
    },
    "p1-t03": {
      type: "central_dispersion",
      tag: "PRACTICAL 1 · CENTRAL TENDENCY CALC",
      title: "Virtual Calculator: Mean, Median & Mode (With Live Outlier Test)",
      memoryHook: "Verify Pearson's Empirical Check on every numerical: <b>Mode ≈ 3(Median) − 2(Mean)</b>!",
      interactiveCanvas: true,
      controls: [
        { id: "outlier", type: "slider", label: "Test Extreme Value", min: 8, max: 42, step: 0.5, value: 22, format: function (v) { return v + " L"; } },
        { id: "sampleSize", type: "slider", label: "Sample Size (n)", min: 6, max: 60, step: 2, value: 12, format: function (v) { return "n = " + v; } }
      ]
    },
    "p1-t04": {
      type: "u1_dispersion_squares",
      tag: "PRACTICAL 1 · DISPERSION & CV% CALC",
      title: "Virtual Calculator: Range, QD, MD, Variance (s²) & SD Visual Squares",
      memoryHook: "Practical Trap: Always divide sample variance by <b>(n − 1)</b> (Bessel's Correction) for unbiased sample SD!",
      animated: false,
      controls: [
        { id: "outlier", type: "slider", label: "Extreme Cow Value", min: 18, max: 40, step: 1, value: 26, format: function (v) { return v + " L"; } }
      ]
    },
    "p1-t05": {
      type: "prob_distributions",
      tag: "PRACTICAL 1 · PROBABILITY & NORMAL BENCH",
      title: "Virtual Calculator: Standard Normal Z-Score & Area Under Curve",
      memoryHook: "Convert any biological measurement to Standard Normal via <b>Z = (X − μ) / σ</b> before looking up the Z-table!",
      animated: false,
      controls: [
        { id: "dist", type: "toggle", label: "Problem Type", value: "normal", options: [
          { value: "normal", label: "Normal Curve Z" }, { value: "binomial", label: "Binomial" }, { value: "poisson", label: "Poisson" }
        ]},
        { id: "z", type: "slider", label: "Z-Score Lookup", min: -3.0, max: 3.0, step: 0.05, value: 1.64, format: function (v) { return "Z = " + Number(v).toFixed(2); } }
      ]
    },
    "p1-t06": {
      type: "corr_regression",
      tag: "PRACTICAL 1 · CORRELATION & REGRESSION BENCH",
      title: "Virtual Bench: Interactive Scatter, Pearson r, Spearman ρ & Y = a + bX",
      memoryHook: "Check your work in practicals: <b>r and slope b ALWAYS share the same sign</b>, and <b>r² = % variance explained</b>!",
      interactiveCanvas: true,
      controls: [
        { id: "r", type: "slider", label: "Experimental Correlation (r)", min: -0.95, max: 0.98, step: 0.02, value: 0.88, format: function (v) { return "r = " + Number(v).toFixed(2); } }
      ]
    },
    "p1-t07": {
      type: "hypothesis_test",
      tag: "PRACTICAL 1 · Z-TEST BENCH",
      title: "Virtual Bench: Large Sample Z-Test Significance Calculator (n ≥ 30)",
      memoryHook: "Reject H₀ at 5% if <b>|Z| > 1.96</b>, and at 1% if <b>|Z| > 2.58</b>!",
      animated: false,
      defaultTest: "z",
      controls: [
        { id: "stat", type: "slider", label: "Calculated Z-Value", min: -3.6, max: 3.6, step: 0.05, value: 2.15, format: function (v) { return "Z = " + Number(v).toFixed(2); } },
        { id: "alpha", type: "toggle", label: "Significance Level", value: "0.05", options: [{ value: "0.05", label: "α = 0.05" }, { value: "0.01", label: "α = 0.01" }] }
      ]
    },
    "p1-t08": {
      type: "u1_ttest_chisq_2x2",
      defaultMode: "paired_t",
      tag: "PRACTICAL 1 · STUDENT'S t-TEST BENCH",
      title: "Virtual Bench: Paired (df=n−1) vs Unpaired (df=n₁+n₂−2) t-Test Lab",
      memoryHook: "Watch SE shrink when switching Unpaired → Paired on the same 10 cows!",
      animated: false,
      controls: [
        { id: "design", type: "toggle", label: "t-Test Design", value: "paired", options: [
          { value: "unpaired", label: "Unpaired (df=18)" }, { value: "paired", label: "Paired (df=9)" }
        ]},
        { id: "diff", type: "slider", label: "Mean Difference (d̄)", min: 0.5, max: 5.0, step: 0.5, value: 2.5, format: function (v) { return "+" + Number(v).toFixed(1) + " L"; } },
        { id: "sd", type: "slider", label: "Animal Spread (SD)", min: 1.5, max: 6.5, step: 0.5, value: 4.5, format: function (v) { return "SD = " + Number(v).toFixed(1); } }
      ]
    },
    "p1-t09": {
      type: "u1_ttest_chisq_2x2",
      defaultMode: "chisq_2x2",
      tag: "PRACTICAL 1 · CHI-SQUARE 2×2 BENCH",
      title: "Virtual Bench: 2×2 Contingency Table & Yates' Correction Calculator",
      memoryHook: "Live O vs E table updates automatically — check `E = (Row × Col) / N` and Yates' `(−0.5)`!",
      animated: false,
      controls: [
        { id: "vaccSick", type: "slider", label: "Group 1 Positive", min: 2, max: 30, step: 2, value: 8, format: function (v) { return v + " / 50"; } },
        { id: "unvaccSick", type: "slider", label: "Group 2 Positive", min: 2, max: 42, step: 2, value: 28, format: function (v) { return v + " / 50"; } },
        { id: "yates", type: "toggle", label: "Yates' Correction", value: "off", options: [{ value: "off", label: "Standard" }, { value: "on", label: "Yates' (−0.5)" }] }
      ]
    },
    "p1-t10": {
      type: "exp_design",
      tag: "PRACTICAL 1 · ANOVA CRD/RBD BENCH",
      title: "Virtual ANOVA Table Calculator: CRD vs RBD Feeding Trial",
      memoryHook: "Live ANOVA table computes df, SS, MS & F-ratio — toggle CRD ↔ RBD to watch Block SS drop Error MS!",
      animated: false,
      controls: [
        { id: "design", type: "toggle", label: "Design", value: "rbd", options: [{ value: "crd", label: "CRD (One-Way)" }, { value: "rbd", label: "RBD (Two-Way)" }] },
        { id: "trtEffect", type: "slider", label: "Diet Effect", min: 0.5, max: 6.0, step: 0.5, value: 3.5, format: function (v) { return Number(v).toFixed(1) + " L"; } },
        { id: "blockNoise", type: "slider", label: "Block Gradient", min: 0.5, max: 7.0, step: 0.5, value: 4.5, format: function (v) { return Number(v).toFixed(1) + " L"; } }
      ]
    },
    "p1-t11": {
      type: "u1_nonparam_dbms",
      defaultMode: "excel_live",
      tag: "PRACTICAL 1 · MS-EXCEL LIVE BENCH",
      title: "Virtual MS-Excel Workbench (Click Blue Cells to Recalculate Formulas!)",
      memoryHook: "Click any blue cell in Column B to live-update `=AVERAGE`, `=STDEV.S`, and real `=T.TEST`!",
      animated: false,
      controls: [
        { id: "formula", type: "toggle", label: "Excel Formula", value: "AVERAGE", options: [
          { value: "AVERAGE", label: "=AVERAGE" }, { value: "STDEV.S", label: "=STDEV.S" },
          { value: "TTEST", label: "=T.TEST" }, { value: "CV", label: "=CV%" }
        ]}
      ]
    },

    /* ---- PRACTICAL UNIT 2 (8 Labs: p2-t01 .. p2-t08) ---- */
    "p2-t01": {
      type: "mendelian_epistasis",
      tag: "PRACTICAL 2 · MENDELIAN CROSSES LAB",
      title: "Virtual Punnett Bench: Monohybrid (3:1), Test Cross (1:1) & Dihybrid (9:3:3:1)",
      memoryHook: "Verify gamete types (`2ⁿ`, where n = heterozygous loci) and fill every Punnett square cell cleanly!",
      animated: false,
      controls: [
        { id: "cross", type: "toggle", label: "Cross Exercise", value: "dihybrid", options: [
          { value: "mono", label: "Monohybrid 3:1" }, { value: "test", label: "Test Cross 1:1" }, { value: "dihybrid", label: "Dihybrid 9:3:3:1" }
        ]}
      ]
    },
    "p2-t02": {
      type: "mendelian_epistasis",
      tag: "PRACTICAL 2 · MODIFIED RATIOS & EPISTASIS",
      title: "Virtual Bench: Incomplete Dominance, Lethals & Epistasis Ratios",
      memoryHook: "Spot the ratio instantly in practical problems: <b>2:1</b> = Lethal · <b>9:3:4</b> = Rec. Epistasis · <b>9:7</b> = Complementary!",
      animated: false,
      controls: [
        { id: "cross", type: "select", label: "Modified Ratio Problem", value: "epi_rec", options: [
          { value: "incomplete", label: "Andalusian Fowl (1:2:1)" },
          { value: "codom", label: "Shorthorn Roan (1:2:1)" },
          { value: "lethal", label: "Dexter Bulldog Lethal (2:1)" },
          { value: "epi_rec", label: "Recessive Epistasis 9:3:4 (Labrador)" },
          { value: "epi_dom", label: "Dominant Epistasis 12:3:1" },
          { value: "epi_comp", label: "Complementary 9:7" },
          { value: "epi_dup", label: "Duplicate 15:1" },
          { value: "comb", label: "Poultry Comb Shape 9:3:3:1" }
        ]}
      ]
    },
    "p2-t03": {
      type: "u2_linkage_map",
      tag: "PRACTICAL 2 · 3-POINT LINKAGE BENCH",
      title: "Virtual Calculator: 3-Point Testcross Map Distance (cM), COC & Interference",
      memoryHook: "Practical 3-Step Rule: Largest = Parental · Smallest = DCO (gives middle gene!) · Distance = `(SCO + DCO)/N × 100`!",
      animated: false,
      controls: [
        { id: "dAB", type: "slider", label: "Distance A—B (cM)", min: 4, max: 32, step: 2, value: 12, format: function (v) { return v + " cM"; } },
        { id: "dBC", type: "slider", label: "Distance B—C (cM)", min: 4, max: 32, step: 2, value: 18, format: function (v) { return v + " cM"; } },
        { id: "coc", type: "slider", label: "Coincidence (COC)", min: 0.1, max: 1.0, step: 0.1, value: 0.7, format: function (v) { return "COC = " + Number(v).toFixed(1); } }
      ]
    },
    "p2-t04": {
      type: "u2_aberrations_karyotype",
      defaultMode: "karyotype",
      tag: "PRACTICAL 2 · CYTOGENETICS & KARYOTYPING",
      title: "Virtual Cytogenetics Bench: Blood Culture Protocol & G/R/C/Q Banding",
      memoryHook: "Viva Trio: <b>PHA</b> (mitogen) → <b>Colchicine</b> (metaphase arrest) → <b>0.075M KCl</b> (hypotonic spread)!",
      animated: false,
      controls: [
        { id: "banding", type: "toggle", label: "Banding Filter", value: "G", options: [
          { value: "G", label: "G-Band" }, { value: "R", label: "R-Band" }, { value: "C", label: "C-Band" }, { value: "Q", label: "Q-Band" }
        ]}
      ]
    },
    "p2-t05": {
      type: "u2_gene_pool_hwe",
      tag: "PRACTICAL 2 · GENE FREQUENCY CALC",
      title: "Virtual Counter: Click Herd Cows to Compute Gene (p, q) & Genotypic Frequencies",
      memoryHook: "Click any cow on the left to test `p = (2D + H) / 2N` live against the HWE Parabola!",
      animated: false,
      controls: []
    },
    "p2-t06": {
      type: "hypothesis_test",
      tag: "PRACTICAL 2 · HWE CHI-SQUARE TEST",
      title: "Virtual Bench: Testing Hardy-Weinberg Equilibrium (AA, Aa, aa; df = 1!)",
      memoryHook: "Biggest Practical Exam Trap: HWE Chi-Square has <b>df = k − 1 − 1 = 1</b> (NOT 2 — 1 df is lost estimating p from data!)",
      animated: false,
      defaultTest: "chisq",
      defaultRatio: "hwe",
      controls: [
        { id: "ratio", type: "toggle", label: "Test Model", value: "hwe", options: [{ value: "hwe", label: "HWE (AA/Aa/aa, df=1)" }, { value: "3:1", label: "Mendelian 3:1 (df=1)" }] },
        { id: "stat", type: "slider", label: "Heterozygote Deficit / HWE Departure", min: 0, max: 4.5, step: 0.25, value: 1.5, format: function (v) { return "Dev ×" + Number(v).toFixed(2); } },
        { id: "alpha", type: "toggle", label: "α Level", value: "0.05", options: [{ value: "0.05", label: "α = 0.05 (3.841)" }, { value: "0.01", label: "α = 0.01 (6.635)" }] }
      ]
    },
    "p2-t07": {
      type: "hardy_weinberg",
      tag: "PRACTICAL 2 · FORCES CALCULATOR",
      title: "Virtual Bench: Quantifying Selection (s), Migration (m), Mutation (μ) & Drift",
      memoryHook: "Test one force at a time: Δq_sel = −spq²/(1−sq²) · Δq_mig = m(q_m − q₀) · σ²_drift = pq/(2Nₑ)!",
      animated: false,
      controls: [
        { id: "p0", type: "slider", label: "Initial p", min: 0.1, max: 0.9, step: 0.05, value: 0.55, format: function (v) { return Number(v).toFixed(2); } },
        { id: "selMode", type: "toggle", label: "Selection Type", value: "rec", options: [
          { value: "rec", label: "Against aa" }, { value: "dom", label: "Against A_" }, { value: "het", label: "Het. Advantage" }
        ]},
        { id: "s", type: "slider", label: "Selection (s)", min: 0, max: 0.8, step: 0.05, value: 0.25, format: function (v) { return "s = " + Number(v).toFixed(2); } },
        { id: "m", type: "slider", label: "Migration (m)", min: 0, max: 0.25, step: 0.01, value: 0.05, format: function (v) { return "m = " + Number(v).toFixed(2); } },
        { id: "mu", type: "slider", label: "Mutation (μ)", min: 0, max: 0.05, step: 0.005, value: 0.0, format: function (v) { return "μ = " + Number(v).toFixed(3); } },
        { id: "ne", type: "slider", label: "Effective Size (Nₑ)", min: 20, max: 500, step: 20, value: 60, format: function (v) { return "Nₑ = " + v; } }
      ]
    },
    "p2-t08": {
      type: "u2_quant_bv_h2_r",
      defaultMode: "bv_scale",
      tag: "PRACTICAL 2 · M, α & BREEDING VALUE BENCH",
      title: "Virtual Calculator: Pop Mean (M), Gene Substitution (α) & Breeding Values (AA/Aa/aa)",
      memoryHook: "Check your practical exam calculations live: `M = a(p−q) + 2pqd`, `α = a + d(q−p)`, `BV(AA) = 2qα`!",
      animated: false,
      controls: [
        { id: "p", type: "slider", label: "Allele Frequency (p)", min: 0.10, max: 0.90, step: 0.05, value: 0.60, format: function (v) { return "p = " + Number(v).toFixed(2); } },
        { id: "d", type: "slider", label: "Dominance Deviation (d)", min: 0, max: 12, step: 1, value: 6, format: function (v) { return "d = +" + v; } }
      ]
    },

    /* ---- PRACTICAL UNIT 3 (6 Labs: p3-t01 .. p3-t06) ---- */
    "p3-t01": {
      type: "selection_response",
      tag: "PRACTICAL 3 · S, i & L CALCULATOR",
      title: "Virtual Bench: Selection Differential (S), Intensity (i) & Generation Interval (L)",
      memoryHook: "Verify `S = i × σ_P` (and remember: selecting Top 20% gives `i = 1.40`, Top 5% gives `i = 2.06`!)",
      animated: false,
      controls: [
        { id: "pSel", type: "slider", label: "Top % Selected", min: 5, max: 80, step: 5, value: 20, format: function (v) { return "Top " + v + "%"; } },
        { id: "sigmaP", type: "slider", label: "Phenotypic SD (σ_P kg)", min: 200, max: 900, step: 50, value: 500, format: function (v) { return v + " kg"; } },
        { id: "L", type: "slider", label: "Generation Interval (L yrs)", min: 1.5, max: 7.5, step: 0.5, value: 5.0, format: function (v) { return Number(v).toFixed(1) + " yrs"; } }
      ]
    },
    "p3-t02": {
      type: "selection_response",
      tag: "PRACTICAL 3 · ΔG & CORRELATED RESPONSE",
      title: "Virtual Bench: Expected Genetic Gain (ΔG / gen and ΔG / year)",
      memoryHook: "Always check whether the exam asks for <b>ΔG per generation (h²·S)</b> or <b>ΔG per year (h²·S / L)</b>!",
      animated: false,
      controls: [
        { id: "pSel", type: "slider", label: "Top % Selected", min: 5, max: 70, step: 5, value: 15, format: function (v) { return "Top " + v + "%"; } },
        { id: "h2", type: "slider", label: "Heritability (h²)", min: 0.05, max: 0.65, step: 0.05, value: 0.30, format: function (v) { return "h² = " + Number(v).toFixed(2); } },
        { id: "L", type: "slider", label: "Generation Interval (L)", min: 1.5, max: 7.0, step: 0.5, value: 4.5, format: function (v) { return Number(v).toFixed(1) + " yrs"; } }
      ]
    },
    "p3-t03": {
      type: "epa_mppa",
      tag: "PRACTICAL 3 · EPA & MPPA BENCH",
      title: "Virtual Calculator: Estimated (EPA) & Most Probable Producing Ability (MPPA)",
      memoryHook: "More lactations (n) boost reliability weight <b>nr / [1 + (n−1)r]</b> — a cow with 4 consistent lactations often beats a 1-lactation fluke!",
      animated: false,
      controls: [
        { id: "r", type: "slider", label: "Repeatability (r)", min: 0.15, max: 0.75, step: 0.05, value: 0.45, format: function (v) { return "r = " + Number(v).toFixed(2); } },
        { id: "nA", type: "slider", label: "Cow A Lactations (n_A)", min: 1, max: 6, step: 1, value: 1, format: function (v) { return v + " rec"; } },
        { id: "nB", type: "slider", label: "Cow B Lactations (n_B)", min: 1, max: 8, step: 1, value: 4, format: function (v) { return v + " rec"; } }
      ]
    },
    "p3-t04": {
      type: "u3_wright_tracer",
      tag: "PRACTICAL 3 · PEDIGREE F & R BENCH",
      title: "Virtual Wright's Path-Tracing Solver: Step-by-Step F_X & R_SD Calculator",
      memoryHook: "Click the pedigree nodes or right-hand solver cards to verify `n₁`, `n₂`, and `Σ(½)^(n₁+n₂+1)(1+F_A)`!",
      animated: false,
      controls: [
        { id: "mating", type: "select", label: "Pedigree Chart", value: "fullsib", options: [
          { value: "selfing", label: "Selfing (F=0.50)" },
          { value: "parent_off", label: "Parent × Offspring (F=0.25)" },
          { value: "fullsib", label: "Full-Sib (F=0.25)" },
          { value: "halfsib", label: "Half-Sib (F=0.125)" },
          { value: "cousin", label: "First-Cousin (F=0.0625)" }
        ]},
        { id: "fA", type: "slider", label: "Common Ancestor F_A", min: 0, max: 0.25, step: 0.05, value: 0, format: function (v) { return (v * 100).toFixed(0) + "%"; } }
      ]
    },
    "p3-t05": {
      type: "crossbreeding_heterosis",
      defaultMode: "heterosis",
      tag: "PRACTICAL 3 · HETEROSIS % BENCH",
      title: "Virtual Calculator: Heterosis (H%) & Rotational Cross Retention",
      memoryHook: "Remember: <b>H% = [(F̄₁ − P̄) / P̄] × 100</b>, where `P̄ = (P_A + P_B) / 2` is the Mid-Parent Mean!",
      animated: false,
      controls: [
        { id: "pA", type: "slider", label: "Parent Breed A Mean", min: 1500, max: 3500, step: 100, value: 2200, format: function (v) { return v + " kg"; } },
        { id: "pB", type: "slider", label: "Parent Breed B Mean", min: 3000, max: 5800, step: 100, value: 4200, format: function (v) { return v + " kg"; } },
        { id: "f1", type: "slider", label: "Crossbred F1 Mean", min: 2500, max: 5200, step: 50, value: 3680, format: function (v) { return v + " kg"; } }
      ]
    },
    "p3-t06": {
      type: "multi_trait_selection",
      tag: "PRACTICAL 3 · SIRE & SELECTION INDEX BENCH",
      title: "Virtual Bench: Comparing Selection Index (Diagonal) vs ICL & Tandem",
      memoryHook: "Verify why Hazel & Lush's diagonal <b>Selection Index</b> achieves the highest aggregate economic gain ΔH!",
      animated: false,
      controls: [
        { id: "method", type: "toggle", label: "Index Method", value: "index", options: [
          { value: "tandem", label: "Tandem" },
          { value: "icl", label: "Independent Culling" },
          { value: "index", label: "Selection Index (Optimal)" }
        ]}
      ]
    }
  });
})();
