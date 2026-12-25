/* ============================================================
   data-sims-unit1.js — Unit 1 (Biostatistics & Computer App)
   100% Dedicated 2-Minute Visual Memory Labs: u1-t01 .. u1-t22
   ============================================================ */
(function () {
  "use strict";
  if (!window.simEngine) return;

  var stdCentralCtrls = [
    { id: "outlier", type: "slider", label: "Extreme Animal / Outlier Value", min: 6, max: 42, step: 0.5, value: 18, format: function (v) { return Number(v).toFixed(1) + " L"; } },
    { id: "sampleSize", type: "slider", label: "Sample Size (n) for SEM", min: 4, max: 100, step: 2, value: 10, format: function (v) { return "n = " + v; } }
  ];

  window.simEngine.registerTopics({
    "u1-t01": {
      type: "u1_classification_binning",
      tag: "UNIT 1 · BIOSTATISTICS INTRO",
      title: "Why Veterinary Science Needs Biostatistics: Turning Raw Calf Weights into Patterns",
      memoryHook: "Raw biological records look chaotic until <b>Classification, Central Tendency & Dispersion</b> reveal the hidden herd curve!",
      animated: false,
      controls: [
        { id: "bins", type: "slider", label: "Number of Class Intervals (k)", min: 3, max: 7, step: 1, value: 5, format: function (v) { return v + " classes"; } },
        { id: "clsType", type: "toggle", label: "Class Method", value: "exclusive", options: [
          { value: "exclusive", label: "Exclusive (Continuous)" }, { value: "inclusive", label: "Inclusive (Discrete)" }
        ]}
      ],
      challenge: {
        q: "Who is widely recognized as the 'Father of Modern Statistics' (pioneer of ANOVA, F-test & Experimental Design)?",
        options: [
          { label: "Sir Ronald A. Fisher", correct: true, explain: "R. A. Fisher pioneered ANOVA, F-distribution, randomization & experimental designs!" },
          { label: "Gregor Mendel", correct: false, explain: "Mendel is the Father of Genetics." },
          { label: "Karl Pearson", correct: false, explain: "Pearson pioneered Correlation (r) and Chi-Square (χ²)." }
        ]
      }
    },
    "u1-t02": {
      type: "u1_classification_binning",
      tag: "UNIT 1 · CLASSIFICATION & TABULATION",
      title: "Exclusive vs Inclusive Frequency Table & Sturges' Rule Binning Lab",
      memoryHook: "<b>Exclusive (20–24, 24–28)</b> = Continuous traits · <b>Inclusive (20–23, 24–27)</b> = Discrete counts · Ideal classes <b>k = 1 + 3.322 log₁₀N</b>!",
      animated: false,
      controls: [
        { id: "bins", type: "slider", label: "Class Intervals (k)", min: 3, max: 7, step: 1, value: 5, format: function (v) { return v + " classes"; } },
        { id: "clsType", type: "toggle", label: "Class Interval Style", value: "exclusive", options: [
          { value: "exclusive", label: "Exclusive (Upper Excl.)" }, { value: "inclusive", label: "Inclusive (Both Incl.)" }
        ]}
      ],
      steps: [
        { label: "Exclusive (Continuous)", note: "Upper boundary (e.g., 24 kg) drops into the NEXT class — standard for continuous milk yield & weights!", apply: function (st) { st.params.clsType = "exclusive"; st.params.bins = 5; } },
        { label: "Inclusive (Discrete)", note: "Both lower & upper limits are included (e.g., 20–23, 24–27) — used for discrete whole-number counts!", apply: function (st) { st.params.clsType = "inclusive"; st.params.bins = 5; } },
        { label: "Sturges' Sweet Spot", note: "Too few bins (3) hides shape; too many (7) looks jagged — Sturges' Rule (k ≈ 5–6) hits the sweet spot!", apply: function (st) { st.params.clsType = "exclusive"; st.params.bins = 6; } }
      ],
      challenge: {
        q: "In an Exclusive class interval '20–25, 25–30', into which class is a calf weighing EXACTLY 25.0 kg placed?",
        options: [
          { label: "20–25 class", correct: false, explain: "In Exclusive classes, the upper limit is EXCLUDED!" },
          { label: "25–30 class", correct: true, explain: "Upper limit 25 is excluded from 20–25 and included as the lower limit of 25–30!" },
          { label: "Counted in both classes", correct: false, explain: "Every observation belongs to strictly ONE mutually exclusive class." }
        ]
      }
    },
    "u1-t03": {
      type: "u1_parameter_vs_statistic",
      tag: "UNIT 1 · PARAMETER vs STATISTIC",
      title: "Repeated-Sampling Machine: Fixed Greek Parameter (μ) vs Wobbling Latin Statistic (x̄)",
      memoryHook: "<b>P = P (Population = Parameter = Greek μ, σ, FIXED!)</b> · <b>S = S (Sample = Statistic = Latin x̄, s, WOBBLES!)</b>",
      hint: "Click the coral 'Draw New Random Sample' button right on the canvas 5 times to watch x̄ wobble around fixed μ!",
      animated: false,
      controls: [],
      challenge: {
        q: "Which of the following is a Population PARAMETER (fixed Greek constant) rather than a Sample Statistic?",
        options: [
          { label: "Sample Mean (x̄)", correct: false, explain: "x̄ is a Latin sample statistic that changes from sample to sample!" },
          { label: "Population Mean (μ) and Population SD (σ)", correct: true, explain: "Parameters (μ, σ, σ², ρ) describe the entire population and stay fixed!" },
          { label: "Sample Standard Deviation (s)", correct: false, explain: "s is computed from a sample (with n−1 denominator)." }
        ]
      }
    },
    "u1-t04": {
      type: "u1_charts_ogive",
      tag: "UNIT 1 · GRAPHICAL REPRESENTATION",
      title: "Veterinary Chart Comparator & Interactive Ogive Median Finder",
      memoryHook: "<b>Bar</b> = Gaps (Discrete) · <b>Histogram</b> = Touching Bars (finds <b>Mode</b>!) · <b>Intersecting Ogives</b> = drops straight onto <b>MEDIAN!</b>",
      animated: false,
      controls: [
        { id: "chart", type: "toggle", label: "Diagram / Graph Type", value: "ogive", options: [
          { value: "bar", label: "Bar (Gaps)" }, { value: "hist", label: "Histogram (Touching)" },
          { value: "polygon", label: "Freq. Polygon" }, { value: "ogive", label: "Ogives (Median!)" }, { value: "pie", label: "Pie (360°)" }
        ]}
      ],
      steps: [
        { label: "Bar vs Histogram", note: "Bar charts have GAPS for discrete breeds; Histograms have TOUCHING bars for continuous intervals and locate Mode!", apply: function (st) { st.params.chart = "hist"; } },
        { label: "Frequency Polygon", note: "Joins the midpoints of histogram bar tops — ideal for comparing two herds on one graph!", apply: function (st) { st.params.chart = "polygon"; } },
        { label: "Ogive Pinpoints Median!", note: "Where Less-Than Ogive crosses More-Than Ogive (at N/2 = 25), drop a vertical line → exact MEDIAN (23.06 L)!", apply: function (st) { st.params.chart = "ogive"; } }
      ],
      challenge: {
        q: "Which graph is used to determine the MEDIAN of a grouped continuous distribution graphically?",
        options: [
          { label: "Histogram", correct: false, explain: "Histogram locates the MODE graphically (highest bar), not the Median!" },
          { label: "Ogive (Cumulative Frequency Curve)", correct: true, explain: "The intersection of Less-Than and More-Than Ogives (at N/2) drops directly onto the Median!" },
          { label: "Pie Chart", correct: false, explain: "Pie charts show categorical % shares out of 360°." }
        ]
      }
    },
    "u1-t05": {
      type: "central_dispersion",
      tag: "UNIT 1 · CENTRAL TENDENCY",
      title: "Mean vs Median vs Mode: Live Outlier Resistance Lab",
      memoryHook: "Drag the red cow right: <b>Mean chases the outlier</b>, while <b>Median stays rock-solid</b> (best for skewed biological data!)",
      hint: "Drag the red dot directly on the canvas or step through the 3 beats above!",
      interactiveCanvas: true,
      controls: stdCentralCtrls,
      steps: [
        { label: "Symmetric Herd", note: "Balanced herd: Mean ≈ Median ≈ Mode all sit right on top of each other!", apply: function (st) { st.params.outlier = 18; } },
        { label: "Mild Skew", note: "One high-yielding cow pulls Mean rightward past Median!", apply: function (st) { st.params.outlier = 28; } },
        { label: "Extreme Outlier (40 L)", note: "Mean jumps sharply to 17.6 while Median stays totally untouched at 14.5!", apply: function (st) { st.params.outlier = 40; } }
      ],
      challenge: {
        q: "Which measure of central tendency is LEAST affected by extreme outliers or skewed parasite egg counts?",
        options: [
          { label: "Arithmetic Mean", correct: false, explain: "Mean uses every value's magnitude, so one huge outlier drags it sharply!" },
          { label: "Median", correct: true, explain: "Median depends only on middle rank position — completely immune to extreme values!" },
          { label: "Geometric Mean", correct: false, explain: "While less sensitive than arithmetic mean, Median is the classic outlier-proof positional average." }
        ]
      }
    },
    "u1-t06": {
      type: "u1_dispersion_squares",
      tag: "UNIT 1 · DISPERSION",
      title: "Visual Squared-Deviation Lab: Why Outliers Explode Variance (s²) & SD",
      memoryHook: "Each colored square IS <b>(x − x̄)²</b> — watch one outlier's giant coral square explode Variance while <b>Quartile Deviation (IQR/2)</b> stays calm!",
      animated: false,
      controls: [
        { id: "outlier", type: "slider", label: "Extreme Cow Yield (L)", min: 18, max: 40, step: 1, value: 24, format: function (v) { return v + " L"; } }
      ],
      steps: [
        { label: "Tight Herd (20 L)", note: "All squares are small — low SD, low Variance, low Range!", apply: function (st) { st.params.outlier = 20; } },
        { label: "Extreme Cow (38 L)", note: "Look at the giant coral square! Squaring deviations magnifies extreme points quadratically while purple QD barely moves!", apply: function (st) { st.params.outlier = 38; } }
      ],
      challenge: {
        q: "In a Normal distribution, what is the standard textbook relationship between Quartile Deviation (QD), Mean Deviation (MD), and Standard Deviation (SD)?",
        options: [
          { label: "QD = (2/3) SD  and  MD = (4/5) SD  (Ratio 10 : 12 : 15)", correct: true, explain: "QD = 0.6745 SD (≈ 2/3) and MD = 0.7979 SD (≈ 4/5), giving the famous 10 : 12 : 15 ratio!" },
          { label: "QD = SD = MD", correct: false, explain: "SD is always largest, followed by MD, then QD." },
          { label: "SD = 2 × Range", correct: false, explain: "Range ≈ 6 × SD in a normal curve, never smaller than SD." }
        ]
      }
    },
    "u1-t07": {
      type: "central_dispersion",
      tag: "UNIT 1 · CV% & SEM",
      title: "Coefficient of Variation (CV%) & Standard Error of Mean (SEM = SD/√n)",
      memoryHook: "<b>CV% = (SD/Mean)×100</b> is UNIT-FREE (compares Elephants vs Mice!) · <b>SEM = SD/√n</b> shrinks 2× every time you quadruple n!",
      hint: "Slide Sample Size n from 4 → 100 and watch SEM shrink by √n while SD stays completely unchanged!",
      interactiveCanvas: false, compareSEM: true,
      controls: [
        { id: "sampleSize", type: "slider", label: "Sample Size (n)", min: 4, max: 100, step: 4, value: 16, format: function (v) { return "n = " + v; } },
        { id: "outlier", type: "slider", label: "Herd Spread / Outlier", min: 12, max: 40, step: 0.5, value: 18, format: function (v) { return Number(v).toFixed(1); } }
      ],
      steps: [
        { label: "Small Sample (n = 4)", note: "With only 4 cows, SEM = SD / 2 — wide uncertainty around our sample mean!", apply: function (st) { st.params.sampleSize = 4; } },
        { label: "Quadruple to n = 16", note: "Quadrupling n cuts SEM exactly in HALF (SD / 4), while individual herd SD never changed!", apply: function (st) { st.params.sampleSize = 16; } },
        { label: "Large Sample (n = 100)", note: "At n = 100, SEM = SD / 10 — razor-sharp precision in estimating true population μ!", apply: function (st) { st.params.sampleSize = 100; } }
      ],
      challenge: {
        q: "To compare variability of Body Weight (kg) in Elephants vs Milk Fat (%) in Cows, which dispersion measure MUST you use?",
        options: [
          { label: "Standard Deviation (SD)", correct: false, explain: "SD carries units (kg vs %) — you cannot compare kg directly to %!" },
          { label: "Coefficient of Variation (CV% = SD/Mean × 100)", correct: true, explain: "CV% is a pure unit-free percentage — the ONLY valid measure for comparing different units or scales!" },
          { label: "Range", correct: false, explain: "Range carries units and is distorted by single extremes." }
        ]
      }
    },
    "u1-t08": {
      type: "skew_kurtosis",
      tag: "UNIT 1 · SKEWNESS & KURTOSIS",
      title: "Interactive Skewness (β₁) & Kurtosis (β₂) Morphing Curve",
      memoryHook: "<b>Right-Skewed tail → Mean > Median > Mode</b> · <b>Kurtosis β₂ = 3</b> (Mesokurtic Normal), <b>>3</b> (Lepto sharp), <b><3</b> (Platy flat)!",
      animated: false,
      controls: [
        { id: "skew", type: "slider", label: "Skewness Direction", min: -2.0, max: 2.0, step: 0.1, value: 1.2, format: function (v) { return Number(v).toFixed(1); } },
        { id: "kurt", type: "slider", label: "Kurtosis (β₂)", min: 1.8, max: 5.0, step: 0.1, value: 3.0, format: function (v) { return "β₂ = " + Number(v).toFixed(1); } }
      ],
      steps: [
        { label: "Normal Mesokurtic", note: "Symmetric Normal curve: Mean = Median = Mode, Skewness β₁ = 0, Kurtosis β₂ = 3.0!", apply: function (st) { st.params.skew = 0; st.params.kurt = 3.0; } },
        { label: "Positive Skew (SCC)", note: "Long right tail (like Somatic Cell Counts) pulls Mean > Median > Mode!", apply: function (st) { st.params.skew = 1.6; st.params.kurt = 3.0; } },
        { label: "Lepto vs Platy Peak", note: "β₂ = 4.6 creates a tall needle-sharp Leptokurtic peak (excess γ₂ = β₂ − 3 > 0)!", apply: function (st) { st.params.skew = 0; st.params.kurt = 4.6; } }
      ],
      challenge: {
        q: "A Normal (Mesokurtic) distribution has Pearson's Kurtosis coefficient β₂ equal to:",
        options: [
          { label: "β₂ = 0", correct: false, explain: "0 is the EXCESS kurtosis (γ₂ = β₂ − 3), not β₂!" },
          { label: "β₂ = 3", correct: true, explain: "Mesokurtic β₂ = 3 (γ₂ = 0); Leptokurtic β₂ > 3; Platykurtic β₂ < 3!" },
          { label: "β₂ = 1", correct: false, explain: "β₂ = 1 is impossible for a unimodal bell curve." }
        ]
      }
    },
    "u1-t09": {
      type: "u1_probability_venn",
      tag: "UNIT 1 · PROBABILITY THEORY",
      title: "Interactive Probability Venn Diagram (OR = Add) & Calving Tree (AND = Multiply)",
      memoryHook: "<b>'OR' = ADD</b> (subtract overlap if not mutually exclusive!) · <b>'AND' (Independent) = MULTIPLY</b> along tree branches!",
      animated: false,
      controls: [
        { id: "mode", type: "toggle", label: "Probability Law", value: "venn", options: [
          { value: "venn", label: "Addition Law (Venn OR)" },
          { value: "tree", label: "Multiplication Law (3-Calving Tree)" }
        ]},
        { id: "pA", type: "slider", label: "P(A) / P(Heifer Calf)", min: 0.10, max: 0.90, step: 0.05, value: 0.50, format: function (v) { return Number(v).toFixed(2); } },
        { id: "overlap", type: "slider", label: "Overlap P(A ∩ B) (Venn Mode)", min: 0.0, max: 0.30, step: 0.02, value: 0.12, format: function (v) { return Number(v).toFixed(2); } }
      ],
      steps: [
        { label: "Mutually Exclusive (0 Overlap)", note: "Slide Overlap to 0.00: circles separate completely so P(A or B) = P(A) + P(B)!", apply: function (st) { st.params.mode = "venn"; st.params.pA = 0.35; st.params.overlap = 0; } },
        { label: "Overlapping Diseases", note: "When a cow can get BOTH Mastitis & Ketosis, subtract P(A∩B) once to prevent double-counting!", apply: function (st) { st.params.mode = "venn"; st.params.pA = 0.35; st.params.overlap = 0.12; } },
        { label: "3 Heifers in a Row!", note: "Switch to Multiplication Tree: P(♀ and ♀ and ♀) = 0.5 × 0.5 × 0.5 = 12.5% (or 72.9% with 90% Sexed Semen!)", apply: function (st) { st.params.mode = "tree"; st.params.pA = 0.50; } }
      ],
      challenge: {
        q: "Assuming P(Heifer) = 0.5 at each independent calving, what is the probability a cow gives birth to 3 heifer calves in a row?",
        options: [
          { label: "0.50 (50%)", correct: false, explain: "That's for 1 calving — multiply for 3 consecutive independent births!" },
          { label: "0.125 (12.5%)", correct: true, explain: "Multiplication Law: 0.5 × 0.5 × 0.5 = 1/8 = 0.125 (12.5%)!" },
          { label: "1.50 (150%)", correct: false, explain: "Probability can NEVER exceed 1.0 (you added instead of multiplying)!" }
        ]
      }
    },
    "u1-t10": {
      type: "prob_distributions",
      tag: "UNIT 1 · BINOMIAL & POISSON",
      title: "Binomial B(n, p) vs Poisson P(λ) Distribution Lab",
      memoryHook: "<b>Binomial:</b> Mean (np) > Variance (npq) · <b>Poisson (Rare Events):</b> <b>Mean = Variance = λ</b>!",
      animated: false,
      controls: [
        { id: "dist", type: "toggle", label: "Distribution", value: "binomial", options: [
          { value: "binomial", label: "Binomial B(n,p)" }, { value: "poisson", label: "Poisson P(λ)" }
        ]},
        { id: "n", type: "slider", label: "Binomial Trials (n)", min: 4, max: 20, step: 1, value: 12, format: function (v) { return "n = " + v; } },
        { id: "p", type: "slider", label: "Binomial p", min: 0.05, max: 0.95, step: 0.05, value: 0.25, format: function (v) { return Number(v).toFixed(2); } },
        { id: "lambda", type: "slider", label: "Poisson Rate (λ)", min: 0.5, max: 10, step: 0.5, value: 3.5, format: function (v) { return "λ = " + Number(v).toFixed(1); } }
      ],
      steps: [
        { label: "Binomial (Mean > Var)", note: "Fixed n trials (e.g., 12 calves, p=0.5): Mean = 6.0 > Variance = 3.0!", apply: function (st) { st.params.dist = "binomial"; st.params.n = 12; st.params.p = 0.5; } },
        { label: "Poisson (Mean = Var = λ)", note: "Rare mutations or mastitis cases/month: Mean and Variance are ALWAYS strictly equal to λ!", apply: function (st) { st.params.dist = "poisson"; st.params.lambda = 3.5; } }
      ],
      challenge: {
        q: "Which discrete probability distribution has the unique mathematical property that Mean = Variance (= λ)?",
        options: [
          { label: "Binomial Distribution", correct: false, explain: "In Binomial, Mean (np) is ALWAYS greater than Variance (npq)!" },
          { label: "Poisson Distribution", correct: true, explain: "Poisson models rare events (large n, tiny p) with Mean = Variance = λ!" },
          { label: "Normal Distribution", correct: false, explain: "Normal is continuous and its Mean μ and Variance σ² are completely independent." }
        ]
      }
    },
    "u1-t11": {
      type: "prob_distributions",
      tag: "UNIT 1 · NORMAL DISTRIBUTION",
      title: "Standard Normal Curve (68.27% / 95.45% / 99.73%) & Z-Score Lookup",
      memoryHook: "Memorize the 3 Bell Curve Anchors: <b>±1σ = 68.27%</b> · <b>±2σ = 95.45%</b> · <b>±3σ = 99.73%</b> · <b>±1.96σ = 95.00%</b>!",
      animated: false,
      controls: [
        { id: "dist", type: "toggle", label: "View", value: "normal", options: [{ value: "normal", label: "Standard Normal Curve" }] },
        { id: "z", type: "slider", label: "Standard Normal Z-Score", min: -3.0, max: 3.0, step: 0.01, value: 1.96, format: function (v) { return "Z = " + Number(v).toFixed(2); } },
        { id: "mu", type: "slider", label: "Population Mean (μ)", min: 50, max: 150, step: 5, value: 100, format: function (v) { return "μ = " + v; } },
        { id: "sigma", type: "slider", label: "Standard Deviation (σ)", min: 5, max: 30, step: 1, value: 15, format: function (v) { return "σ = " + v; } }
      ],
      steps: [
        { label: "±1σ (68.27%)", note: "About 2/3 of any normal herd falls within μ ± 1σ!", apply: function (st) { st.params.z = 1.0; } },
        { label: "±1.96σ (95% CI!)", note: "Exact 95% confidence interval cutoff used in every veterinary research paper!", apply: function (st) { st.params.z = 1.96; } },
        { label: "±3σ (99.73%)", note: "Virtually the entire herd (99.73%) lies between μ − 3σ and μ + 3σ!", apply: function (st) { st.params.z = 3.0; } }
      ],
      challenge: {
        q: "What percentage of animals in a Normal population fall within Mean ± 2 Standard Deviations (μ ± 2σ)?",
        options: [
          { label: "68.27%", correct: false, explain: "68.27% is μ ± 1σ!" },
          { label: "95.45%", correct: true, explain: "±1σ = 68.27%, ±2σ = 95.45%, ±3σ = 99.73% (and ±1.96σ = 95.00%)!" },
          { label: "99.73%", correct: false, explain: "99.73% is μ ± 3σ!" }
        ]
      }
    },
    "u1-t12": {
      type: "corr_regression",
      tag: "UNIT 1 · CORRELATION",
      title: "Pearson (r) & Spearman Rank (ρ) Interactive Scatter Lab",
      memoryHook: "<b>−1 ≤ r ≤ +1</b> is unit-free · <b>r = ±√(b_yx · b_xy)</b> · Click on the scatter plot to add outliers and watch r react!",
      hint: "Slide target r (−1 to +1) or click directly on the plot to add animal observations!",
      interactiveCanvas: true,
      controls: [
        { id: "r", type: "slider", label: "Target Correlation (r)", min: -0.98, max: 0.98, step: 0.02, value: 0.86, format: function (v) { return "r = " + Number(v).toFixed(2); } }
      ],
      challenge: {
        q: "If the two regression coefficients are b_yx = 0.80 and b_xy = 0.45, what is the Pearson correlation coefficient (r)?",
        options: [
          { label: "r = +0.60", correct: true, explain: "r is the geometric mean: +√(0.80 × 0.45) = √0.36 = +0.60 (same sign as b)!" },
          { label: "r = +0.625", correct: false, explain: "Don't take the arithmetic average — r is the GEOMETRIC mean √(b_yx · b_xy)!" },
          { label: "r = +0.36", correct: false, explain: "0.36 is r² (Coefficient of Determination) — take the square root for r!" }
        ]
      }
    },
    "u1-t13": {
      type: "corr_regression",
      tag: "UNIT 1 · LINEAR REGRESSION",
      title: "Least-Squares Regression (Ŷ = a + bX) & Residuals Lab",
      memoryHook: "Regression minimizes the sum of squared <b>red vertical residuals Σ(Y − Ŷ)²</b> — predicts Body Weight from Heart Girth!",
      hint: "Click anywhere to add points and watch slope b, intercept a, R², and red residual errors update live!",
      interactiveCanvas: true,
      xLabel: "Heart Girth X (cm)",
      yLabel: "Predicted Body Weight Y (kg)",
      controls: [
        { id: "r", type: "slider", label: "Strength of Relationship", min: -0.95, max: 0.98, step: 0.01, value: 0.90, format: function (v) { return "r = " + Number(v).toFixed(2); } }
      ],
      challenge: {
        q: "If Pearson r = 0.80 between Heart Girth and Body Weight, what % of variance in Body Weight is explained by Heart Girth?",
        options: [
          { label: "80%", correct: false, explain: "Explained variance is R² (square r!), not r itself!" },
          { label: "64% (R² = 0.80²)", correct: true, explain: "Coefficient of Determination R² = r² = 0.80² = 0.64 (64% variance explained)!" },
          { label: "40%", correct: false, explain: "Square 0.80 → 0.64 = 64%." }
        ]
      }
    },
    "u1-t14": {
      type: "sampling_excel",
      tag: "UNIT 1 · SAMPLING METHODS",
      title: "Herd Sampling Simulator: SRS vs Stratified vs Systematic vs Cluster",
      memoryHook: "<b>Homogeneous herd = SRS</b> · <b>Mixed breeds = Stratified</b> · <b>Chute vaccination = Systematic (every k-th)</b> · <b>Villages = Cluster!</b>",
      animated: false,
      controls: [
        { id: "method", type: "toggle", label: "Sampling Method", value: "stratified", options: [
          { value: "srs", label: "Simple Random" }, { value: "stratified", label: "Stratified" },
          { value: "systematic", label: "Systematic (k=5)" }, { value: "cluster", label: "Cluster (Shed 2)" }
        ]}
      ],
      steps: [
        { label: "Stratified (Every Breed!)", note: "Divides heterogeneous farm into 4 breed sheds and samples each proportionally — lowest sampling error!", apply: function (st) { st.params.method = "stratified"; } },
        { label: "Systematic (Every k-th)", note: "Random start (#3), then pick every k = N/n = 5th animal (#3, #8, #13...) — lightning fast in a chute!", apply: function (st) { st.params.method = "systematic"; } },
        { label: "Cluster (Whole Shed)", note: "Randomly selects 1 whole shed/village and tests all animals inside — slashes field travel cost!", apply: function (st) { st.params.method = "cluster"; } }
      ],
      challenge: {
        q: "A farm contains 4 distinct breeds (Sahiwal, Gir, Murrah, Crossbred) with very different milk yields. Which sampling method gives the MOST accurate estimate?",
        options: [
          { label: "Cluster Sampling", correct: false, explain: "Testing only 1 breed shed would completely miss the other 3 breeds!" },
          { label: "Stratified Random Sampling", correct: true, explain: "Stratifying by breed ensures every heterogeneous group is proportionally represented!" },
          { label: "Convenience Sampling", correct: false, explain: "Non-probability convenience sampling introduces severe selection bias." }
        ]
      }
    },
    "u1-t15": {
      type: "hypothesis_test",
      tag: "UNIT 1 · LARGE SAMPLE Z-TEST",
      title: "Large Sample Z-Test Critical Region & Rejection Lab (n ≥ 30)",
      memoryHook: "Two magic Z cutoffs for life: <b>|Z| > 1.96 → p < 0.05 (*)</b> · <b>|Z| > 2.58 → p < 0.01 (**)</b>!",
      animated: false,
      defaultTest: "z",
      controls: [
        { id: "stat", type: "slider", label: "Calculated Z-Statistic", min: -3.8, max: 3.8, step: 0.05, value: 2.20, format: function (v) { return "Z = " + Number(v).toFixed(2); } },
        { id: "alpha", type: "toggle", label: "Significance Level (α)", value: "0.05", options: [{ value: "0.05", label: "α = 0.05 (±1.96)" }, { value: "0.01", label: "α = 0.01 (±2.58)" }] }
      ],
      challenge: {
        q: "Rejecting a TRUE null hypothesis (false positive alarm) is called a:",
        options: [
          { label: "Type I Error (α — Producer's / Significance Level)", correct: true, explain: "Type I Error = Rejecting a TRUE H₀ (probability = α, usually 5% or 1%)!" },
          { label: "Type II Error (β)", correct: false, explain: "Type II Error (β) is failing to reject a FALSE H₀ (false negative)." },
          { label: "Standard Error", correct: false, explain: "SE measures sampling precision of the mean." }
        ]
      }
    },
    "u1-t16": {
      type: "u1_ttest_chisq_2x2",
      defaultMode: "paired_t",
      tag: "UNIT 1 · STUDENT'S t-TEST",
      title: "Signal-to-Noise Student's t-Test & Paired vs Unpaired Visualizer (n < 30)",
      memoryHook: "<b>t = Signal / Noise</b> — Pairing the <b>SAME cows Before & After</b> deletes cow-to-cow variation and boosts statistical power!",
      animated: false,
      controls: [
        { id: "design", type: "toggle", label: "t-Test Design", value: "paired", options: [
          { value: "unpaired", label: "Unpaired (Two Groups)" }, { value: "paired", label: "Paired (Same Cows Before/After!)" }
        ]},
        { id: "diff", type: "slider", label: "Treatment Effect (Signal L)", min: 0.5, max: 5.0, step: 0.5, value: 2.5, format: function (v) { return "+" + Number(v).toFixed(1) + " L"; } },
        { id: "sd", type: "slider", label: "Cow-to-Cow Spread (Noise SD)", min: 1.5, max: 6.5, step: 0.5, value: 4.5, format: function (v) { return "SD = " + Number(v).toFixed(1); } }
      ],
      steps: [
        { label: "Unpaired Masked by Noise!", note: "Even with a real +2.5 L gain, huge animal-to-animal SD makes Unpaired t non-significant (NS)!", apply: function (st) { st.params.design = "unpaired"; st.params.diff = 2.5; st.params.sd = 4.5; } },
        { label: "Switch to Paired t-Test!", note: "Green pairing lines link each cow to herself — cow-to-cow noise vanishes and t shoots far past critical!", apply: function (st) { st.params.design = "paired"; st.params.diff = 2.5; st.params.sd = 4.5; } }
      ],
      challenge: {
        q: "You measure hemoglobin in the SAME 12 calves before and after iron injection. Which test and degrees of freedom (df) apply?",
        options: [
          { label: "Unpaired t-test with df = 22", correct: false, explain: "These are NOT independent groups — they are repeated measurements on the same 12 calves!" },
          { label: "Paired t-test with df = n − 1 = 11", correct: true, explain: "Same animals Before vs After → Paired t-test with df = 12 − 1 = 11!" },
          { label: "Large-sample Z-test", correct: false, explain: "n = 12 < 30 (small sample) requires Student's t-test." }
        ]
      }
    },
    "u1-t17": {
      type: "u1_ttest_chisq_2x2",
      defaultMode: "chisq_2x2",
      tag: "UNIT 1 · CHI-SQUARE (χ²) TEST",
      title: "Clinical 2×2 Contingency Chi-Square (FMD Vaccine Trial & Yates' Correction)",
      memoryHook: "<b>E = (Row × Col) / N</b> · <b>2×2 df = (r−1)(c−1) = 1</b> (Crit = <b>3.841</b>) · Apply <b>Yates' (−0.5)</b> for small counts at df=1!",
      animated: false,
      controls: [
        { id: "vaccSick", type: "slider", label: "Vaccinated Sick (out of 50)", min: 2, max: 30, step: 2, value: 8, format: function (v) { return v + " sick"; } },
        { id: "unvaccSick", type: "slider", label: "Unvaccinated Sick (out of 50)", min: 2, max: 42, step: 2, value: 28, format: function (v) { return v + " sick"; } },
        { id: "yates", type: "toggle", label: "Yates' Continuity Correction", value: "off", options: [
          { value: "off", label: "Standard χ²" }, { value: "on", label: "Yates' (−0.5)" }
        ]}
      ],
      steps: [
        { label: "Effective Vaccine (χ² > 3.84)", note: "8/50 vaccinated vs 28/50 unvaccinated sick → huge χ² = 17.36 > 3.841 → Vaccine is highly effective!", apply: function (st) { st.params.vaccSick = 8; st.params.unvaccSick = 28; st.params.yates = "off"; } },
        { label: "No Difference (NS)", note: "When both groups have ~18 sick, Observed bars sit right on Expected dashed lines → χ² = 0 (NS)!", apply: function (st) { st.params.vaccSick = 18; st.params.unvaccSick = 18; } },
        { label: "Toggle Yates' Correction", note: "Yates' subtracts 0.5 from |O−E| before squaring — slightly lowers χ² to avoid false positives at df = 1!", apply: function (st) { st.params.vaccSick = 12; st.params.unvaccSick = 22; st.params.yates = "on"; } }
      ],
      challenge: {
        q: "For a 3 × 4 contingency table testing Breed (3 breeds) vs Coat Color (4 colors), what are the degrees of freedom (df) for Chi-Square?",
        options: [
          { label: "df = 12", correct: false, explain: "Don't multiply r × c — subtract 1 from each!" },
          { label: "df = 6", correct: true, explain: "df = (r − 1)(c − 1) = (3 − 1)(4 − 1) = 2 × 3 = 6!" },
          { label: "df = 11", correct: false, explain: "k − 1 is for 1-way Goodness-of-Fit, not a 2-way contingency table." }
        ]
      }
    },
    "u1-t18": {
      type: "exp_design",
      tag: "UNIT 1 · EXPERIMENTAL DESIGNS",
      title: "CRD vs RBD Farm Pen Randomization & Local Control Lab",
      memoryHook: "3 Principles: <b>Randomization + Replication + Local Control</b> — RBD uses Local Control to pull shed/parity noise OUT of Error!",
      animated: false,
      controls: [
        { id: "design", type: "toggle", label: "Experimental Design", value: "rbd", options: [{ value: "crd", label: "CRD (No Blocking)" }, { value: "rbd", label: "RBD (Blocked by Parity)" }] },
        { id: "trtEffect", type: "slider", label: "True Diet Difference (L)", min: 0.5, max: 6.0, step: 0.5, value: 3.0, format: function (v) { return Number(v).toFixed(1) + " L"; } },
        { id: "blockNoise", type: "slider", label: "Parity / Shed Gradient", min: 0.5, max: 7.0, step: 0.5, value: 4.5, format: function (v) { return Number(v).toFixed(1) + " L"; } }
      ],
      steps: [
        { label: "CRD Swamped by Noise", note: "CRD lacks Local Control — parity differences dump into Error MS, masking a real 3 L diet effect!", apply: function (st) { st.params.design = "crd"; st.params.trtEffect = 2.5; st.params.blockNoise = 5.5; } },
        { label: "RBD Local Control Magic!", note: "Blocking pulls SS_Blocks OUT of Error MS — Error MS collapses and F-ratio shoots past critical!", apply: function (st) { st.params.design = "rbd"; st.params.trtEffect = 2.5; st.params.blockNoise = 5.5; } }
      ],
      challenge: {
        q: "Which of Fisher's 3 principles of experimental design is ABSENT in a Completely Randomized Design (CRD)?",
        options: [
          { label: "Randomization", correct: false, explain: "CRD uses complete randomization." },
          { label: "Replication", correct: false, explain: "CRD replicates every treatment." },
          { label: "Local Control (Blocking)", correct: true, explain: "CRD assumes homogeneous units so it uses NO blocking; RBD adds 1-way Local Control & LSD adds 2-way!" }
        ]
      }
    },
    "u1-t19": {
      type: "exp_design",
      tag: "UNIT 1 · ANOVA & F-TEST",
      title: "One-Way (CRD) & Two-Way (RBD) ANOVA F-Ratio Breakdown",
      memoryHook: "<b>F = MS_Treatment / MS_Error</b> (Always ≥ 0, One-Tailed!) — avoids inflating Type I Error when comparing ≥3 diets!",
      animated: false,
      controls: [
        { id: "design", type: "toggle", label: "ANOVA Model", value: "rbd", options: [{ value: "crd", label: "One-Way ANOVA (CRD)" }, { value: "rbd", label: "Two-Way ANOVA (RBD)" }] },
        { id: "trtEffect", type: "slider", label: "Between-Group Signal", min: 0.5, max: 6.0, step: 0.5, value: 3.5, format: function (v) { return Number(v).toFixed(1); } },
        { id: "blockNoise", type: "slider", label: "Block Heterogeneity", min: 0.5, max: 7.0, step: 0.5, value: 4.0, format: function (v) { return Number(v).toFixed(1); } }
      ],
      challenge: {
        q: "In an RBD experiment with t = 4 diets and r = 5 blocks (N = 20 animals), what are the Error Degrees of Freedom?",
        options: [
          { label: "df = 16", correct: false, explain: "N − t = 16 is for CRD (no blocks)!" },
          { label: "df = 12", correct: true, explain: "RBD Error df = (t − 1)(r − 1) = (4 − 1)(5 − 1) = 3 × 4 = 12!" },
          { label: "df = 19", correct: false, explain: "N − 1 = 19 is Total df." }
        ]
      }
    },
    "u1-t20": {
      type: "u1_nonparam_dbms",
      defaultMode: "nonparam",
      tag: "UNIT 1 · NON-PARAMETRIC TESTS",
      title: "Rank-Transformation Lab & 30-Second Parametric ↔ Non-Parametric Cheat Map",
      memoryHook: "Non-parametric tests turn extreme outliers (`5000 EPG`) into tame <b>Ranks (`Rank 5`)</b>! <b>t→Mann-Whitney · Paired→Wilcoxon · ANOVA→Kruskal-Wallis</b>!",
      animated: false,
      controls: [
        { id: "view", type: "toggle", label: "Data Mode", value: "ranks", options: [
          { value: "raw", label: "Raw Skewed Counts (5000 EPG!)" }, { value: "ranks", label: "Converted to Ranks (1–5 ✓)" }
        ]}
      ],
      steps: [
        { label: "Raw Outlier Disaster", note: "One sheep with 5,000 parasite eggs ruins parametric Mean & SD!", apply: function (st) { st.params.view = "raw"; } },
        { label: "Convert to Ranks!", note: "Replacing 5,000 with 'Rank 5' instantly neutralizes skewness — use Mann-Whitney / Wilcoxon / Kruskal-Wallis!", apply: function (st) { st.params.view = "ranks"; } }
      ],
      challenge: {
        q: "Which non-parametric test is the direct distribution-free equivalent of a One-Way ANOVA (comparing 3 or more diet groups)?",
        options: [
          { label: "Mann-Whitney U Test", correct: false, explain: "Mann-Whitney U compares only 2 independent groups (= Unpaired t-test)." },
          { label: "Kruskal-Wallis H Test", correct: true, explain: "Kruskal-Wallis H compares ≥3 independent groups using ranks (= One-Way ANOVA)!" },
          { label: "Wilcoxon Signed-Rank Test", correct: false, explain: "Wilcoxon Signed-Rank is the equivalent of a Paired t-test." }
        ]
      }
    },
    "u1-t21": {
      type: "u1_nonparam_dbms",
      defaultMode: "dbms",
      tag: "UNIT 1 · DBMS & COMPUTERS",
      title: "Interactive Veterinary Relational DBMS (Primary Key ──1:N──▶ Foreign Key)",
      memoryHook: "One unique <b>Primary Key (`Cow_ID`)</b> links Master Table to unlimited Milk & Health rows via <b>Foreign Keys (1:N)</b> — zero duplication!",
      hint: "Click any cow row inside Animal_Master on the canvas to trace her linked Milk & Health records!",
      animated: false,
      controls: [
        { id: "cow", type: "toggle", label: "Query Cow_ID", value: "IVRI-101", options: [
          { value: "IVRI-101", label: "IVRI-101 (Sahiwal)" }, { value: "IVRI-102", label: "IVRI-102 (Vrindavani)" }, { value: "IVRI-103", label: "IVRI-103 (Murrah)" }
        ]}
      ],
      challenge: {
        q: "What are the two mandatory properties of a Primary Key (such as Cow_ID) in a Relational DBMS table?",
        options: [
          { label: "Must be UNIQUE and NOT NULL (never empty)", correct: true, explain: "Every animal needs a distinct, non-blank Primary Key so child records link cleanly!" },
          { label: "Must contain only letters", correct: false, explain: "Primary keys can be numeric or alphanumeric (e.g., 12-digit Bharat Pashudhan ear-tag)." },
          { label: "Can be duplicated across animals", correct: false, explain: "Duplicates break relational integrity!" }
        ]
      }
    },
    "u1-t22": {
      type: "u1_nonparam_dbms",
      defaultMode: "excel_live",
      tag: "UNIT 1 · MS-EXCEL BIOSTATISTICS",
      title: "Live Editable MS-Excel Veterinary Statistics Workbench",
      memoryHook: "Every Excel formula starts with <b>=</b>! Click any blue cow yield cell to edit it and watch <b>=AVERAGE, =STDEV.S & =T.TEST</b> recalculate live!",
      hint: "Click any blue cell in Column B on the canvas to increase yield (+1.5 L) and watch real t-test results update!",
      animated: false,
      controls: [
        { id: "formula", type: "toggle", label: "MS-Excel Formula", value: "TTEST", options: [
          { value: "AVERAGE", label: "=AVERAGE" }, { value: "STDEV.S", label: "=STDEV.S" },
          { value: "TTEST", label: "=T.TEST" }, { value: "CV", label: "=CV%" }
        ]}
      ],
      challenge: {
        q: "In MS-Excel `=T.TEST(array1, array2, tails, type)`, what does `type = 1` specify?",
        options: [
          { label: "Paired t-test", correct: true, explain: "type 1 = Paired · type 2 = Two-sample Equal Variance · type 3 = Unequal Variance (Welch)!" },
          { label: "Two-sample equal variance t-test", correct: false, explain: "That is type = 2." },
          { label: "One-tailed Z-test", correct: false, explain: "Tails is the 3rd argument (1 or 2), not type!" }
        ]
      }
    }
  });
})();
