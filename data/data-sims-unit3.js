/* ============================================================
   data-sims-unit3.js — Unit 3 (Principles of Animal Breeding)
   100% Dedicated 2-Minute Visual Memory Labs: u3-t01 .. u3-t28
   ============================================================ */
(function () {
  "use strict";
  if (!window.simEngine) return;

  var selControls = [
    { id: "pSel", type: "slider", label: "Proportion Selected (Top p%)", min: 5, max: 80, step: 5, value: 20, format: function (v) { return "Top " + v + "%"; } },
    { id: "h2", type: "slider", label: "Heritability (h²)", min: 0.05, max: 0.65, step: 0.05, value: 0.25, format: function (v) { return "h² = " + Number(v).toFixed(2); } },
    { id: "L", type: "slider", label: "Generation Interval (L yrs)", min: 1.0, max: 8.0, step: 0.5, value: 5.0, format: function (v) { return Number(v).toFixed(1) + " yrs"; } }
  ];

  var pedigreeOpts = [
    { value: "selfing", label: "Selfing (F=50%)" },
    { value: "parent_off", label: "Parent × Offspring (F=25%)" },
    { value: "fullsib", label: "Full-Sib (F=25%)" },
    { value: "halfsib", label: "Half-Sib (F=12.5%)" },
    { value: "cousin", label: "First-Cousin (F=6.25%)" }
  ];

  window.simEngine.registerTopics({
    "u3-t01": {
      type: "u3_history_timeline",
      tag: "UNIT 3 · BREEDING MILESTONES",
      title: "5-Era Evolution of Animal Breeding: Bakewell → Lush → BLUP → Genomics",
      memoryHook: "Two giant leaps: <b>BLUP</b> perfected accuracy (r → 0.85), then <b>Genomic Selection</b> slashed generation interval L (6 → 2 yrs)!",
      hint: "Click any Era circle (1–5) directly on the timeline to watch accuracy and ΔG/yr leap!",
      animated: false,
      controls: [
        { id: "era", type: "toggle", label: "Select Era", value: "1", options: [
          { value: "0", label: "1. Empirical" }, { value: "1", label: "2. Bakewell" },
          { value: "2", label: "3. Lush (1937)" }, { value: "3", label: "4. BLUP" }, { value: "4", label: "5. Genomics" }
        ]}
      ],
      steps: [
        { label: "Bakewell's Progeny Idea", note: "Robert Bakewell (1750s) leased young rams to neighbors to inspect their offspring first — inventing Progeny Testing!", apply: function (st) { st.params.era = 1; } },
        { label: "Lush & BLUP Accuracy", note: "Jay L. Lush founded Modern Animal Breeding (1937); C. R. Henderson's BLUP jumped sire accuracy to 0.85!", apply: function (st) { st.params.era = 3; } },
        { label: "Genomic Speed Leap", note: "Meuwissen (2001) predicts GEBV at birth from DNA chips — cutting L from 6 yrs to 2 yrs and multiplying ΔG/yr ~10×!", apply: function (st) { st.params.era = 4; } }
      ],
      challenge: {
        q: "Which pioneer is called the 'Father of Modern Animal Breeding' (author of Animal Breeding Plans, 1937)?",
        options: [
          { label: "Robert Bakewell", correct: false, explain: "Bakewell (1725–1795) is the Father of Animal Breeding (pre-Mendelian era)." },
          { label: "Jay L. Lush", correct: true, explain: "Jay L. Lush brought heritability, selection index & biometry into animal breeding in 1937!" },
          { label: "C. R. Henderson", correct: false, explain: "Henderson invented BLUP & Mixed Model Equations in the 1970s." }
        ]
      }
    },
    "u3-t02": {
      type: "u3_breed_atlas",
      tag: "UNIT 3 · BREED CLASSIFICATION",
      title: "Interactive Indian Livestock & Poultry Breed Atlas (NBAGR Exam Hooks)",
      memoryHook: "One hook per breed: <b>Bhadawari</b> = 13% fat · <b>Kankrej</b> = Sawai Chal · <b>Garole</b> = FecB twins · <b>Kadaknath</b> = black EDN3 meat!",
      hint: "Switch species below and tap any breed card on the canvas to flash its 3 exam hooks!",
      animated: false,
      controls: [
        { id: "species", type: "toggle", label: "Species Group", value: "cattle", options: [
          { value: "cattle", label: "Cattle (Milch/Dual/Draft)" },
          { value: "buffalo", label: "Buffalo" },
          { value: "smallrum", label: "Sheep & Goat" },
          { value: "poultry", label: "Poultry Classes & Desi" }
        ]}
      ],
      steps: [
        { label: "Cattle Utility Split", note: "Notice Indian cattle split into Milch (Sahiwal/Gir), Dual (Hariana/Tharparkar/Kankrej), and Draft (Hallikar).", apply: function (st) { st.params.species = "cattle"; st.custom.selIdx = 0; } },
        { label: "Buffalo Fat King", note: "Murrah is #1 for milk volume, while copper-colored Bhadawari holds the world record for milk fat (8–13%)!", apply: function (st) { st.params.species = "buffalo"; st.custom.selIdx = 1; } },
        { label: "Poultry Standard & Desi", note: "Mediterranean (White Leghorn) = white ear lobes & white eggs; Kadaknath = black fibromelanosis (EDN3 duplication)!", apply: function (st) { st.params.species = "poultry"; st.custom.selIdx = 5; } }
      ],
      challenge: {
        q: "Which Indian buffalo breed holds the record for the highest butterfat percentage (8%–13%)?",
        options: [
          { label: "Murrah", correct: false, explain: "Murrah is #1 for milk quantity (~2,500 kg) with ~7% fat." },
          { label: "Bhadawari", correct: true, explain: "Copper-colored Bhadawari (UP) produces 8%–13% milk fat!" },
          { label: "Surti", correct: false, explain: "Surti has sickle horns and ~7.5% fat." }
        ]
      }
    },
    "u3-t03": {
      type: "u3_economic_traits",
      tag: "UNIT 3 · ECONOMIC TRAITS",
      title: "Economic Traits & Heritability (h²) Breeding Ladder Across Species",
      memoryHook: "Climb the h² ladder: <b>Fertility (0.05–0.10)</b> → Crossbreed · <b>Milk/Growth (0.25)</b> → BLUP · <b>Fat%/Carcass (0.55)</b> → Mass Selection!",
      hint: "Switch species and tap any trait row on the canvas to see its benchmark & breeding action!",
      animated: false,
      controls: [
        { id: "species", type: "toggle", label: "Species", value: "dairy", options: [
          { value: "dairy", label: "Dairy Cattle/Buffalo" }, { value: "smallrum", label: "Sheep & Goat" },
          { value: "swine", label: "Swine" }, { value: "poultry", label: "Poultry" }
        ]}
      ],
      steps: [
        { label: "Low h² Fertility", note: "Calving interval & litter size have h² ≈ 0.08–0.10 — mass selection barely moves them; use Crossbreeding & management!", apply: function (st) { st.params.species = "dairy"; st.custom.tIdx = 0; } },
        { label: "Medium h² Milk", note: "305-day Milk Yield (h² ≈ 0.25) sits in the middle — Progeny Testing & BLUP are essential!", apply: function (st) { st.params.species = "dairy"; st.custom.tIdx = 2; } },
        { label: "High h² Quality", note: "Milk Fat %, Backfat, Wool Micron & Egg Weight (h² > 0.50) respond rapidly to simple Individual Mass Selection!", apply: function (st) { st.params.species = "poultry"; st.custom.tIdx = 3; } }
      ],
      challenge: {
        q: "Which trait category responds FASTEST to simple Individual (Mass) Selection?",
        options: [
          { label: "Fertility & Calving Interval (h² ≈ 0.08)", correct: false, explain: "Low-h² fitness traits respond poorly to mass selection — use crossbreeding!" },
          { label: "Milk Fat %, Backfat & Egg Weight (h² ≈ 0.50+)", correct: true, explain: "High additive variance (h² ≥ 0.50) means own phenotype accurately reflects breeding value!" },
          { label: "Hatchability & Calf Survival (h² ≈ 0.08)", correct: false, explain: "Survival traits are low-h² and driven largely by environment & heterosis." }
        ]
      }
    },
    "u3-t04": {
      type: "selection_response",
      tag: "UNIT 3 · SELECTION RESPONSE",
      title: "Truncation Selection Lab: ΔG = h²·S = (i · r_IA · σ_A) / L",
      memoryHook: "Shrink the selected top % to push <b>i</b> up, and shrink <b>L</b> to multiply annual genetic gain <b>ΔG/year</b>!",
      animated: false,
      controls: selControls,
      steps: [
        { label: "Mild Selection (50%)", note: "Keeping the top 50% gives low intensity (i = 0.80) and modest shift in the dashed offspring curve.", apply: function (st) { st.params.pSel = 50; st.params.h2 = 0.25; st.params.L = 5.0; } },
        { label: "Dairy Dam Cutoff (20%)", note: "Tightening to top 20% jumps intensity to i = 1.40, pushing S and ΔG strongly rightward.", apply: function (st) { st.params.pSel = 20; st.params.h2 = 0.25; st.params.L = 5.0; } },
        { label: "Elite AI Bull (5%, L=2y)", note: "Top 5% (i = 2.06) + short L = 2 yrs (Genomic Selection) explodes annual genetic gain ΔG/yr!", apply: function (st) { st.params.pSel = 5; st.params.h2 = 0.25; st.params.L = 2.0; } }
      ],
      challenge: {
        q: "If Selection Differential S = 400 kg and Heritability h² = 0.25, what is the expected genetic gain ΔG per generation?",
        options: [
          { label: "+400 kg", correct: false, explain: "Only the heritable fraction (h²) of S passes to the next generation!" },
          { label: "+100 kg", correct: true, explain: "ΔG = h² × S = 0.25 × 400 = +100 kg per generation!" },
          { label: "+50 kg", correct: false, explain: "Check the Breeder's Equation: ΔG = h² · S = 0.25 × 400." }
        ]
      }
    },
    "u3-t05": {
      type: "u3_selection_bases",
      tag: "UNIT 3 · BASES OF SELECTION",
      title: "5-Way Selection Basis Matcher: Individual · Pedigree · Family · Sib · Progeny",
      memoryHook: "High h² = <b>Individual</b> · Calf = <b>Pedigree</b> · Slaughter = <b>Sib</b> · Dairy Bull = <b>Progeny</b> · Low h² flock = <b>Family</b>!",
      hint: "Pick a breeding scenario below or tap any of the 5 basis cards directly on the canvas!",
      animated: false,
      controls: [
        { id: "scenario", type: "select", label: "Veterinary Breeding Scenario", value: "milk_bull", options: [
          { value: "milk_bull", label: "Dairy Bull for Milk Yield (Sex-Limited)" },
          { value: "carcass", label: "Pig/Broiler Carcass Marbling (Slaughter Trait)" },
          { value: "newborn", label: "2-Month-Old Bull Calf (No Own Records)" },
          { value: "growth", label: "Ram Lamb 6-Mo Body Weight (High h²)" },
          { value: "eggs", label: "Poultry Flock Low-h² Survivability" }
        ]}
      ],
      steps: [
        { label: "Sex-Limited Bull", note: "Bulls never lactate — Progeny Testing (daughters' milk) delivers ~90% accuracy despite long L (6 yrs)!", apply: function (st) { st.params.scenario = "milk_bull"; } },
        { label: "Slaughter Trait", note: "You can't breed a slaughtered pig! Sib Testing slaughters brothers/sisters to rank the live breeding animal.", apply: function (st) { st.params.scenario = "carcass"; } },
        { label: "High h² Growth", note: "When h² is high and visible in both sexes, Individual (Mass) selection is fast, cheap, and accurate!", apply: function (st) { st.params.scenario = "growth"; } }
      ],
      challenge: {
        q: "Which basis of selection is mandatory for carcass traits that require slaughtering the animal to measure?",
        options: [
          { label: "Individual (Mass) Selection", correct: false, explain: "A slaughtered animal cannot become a parent!" },
          { label: "Sib Testing", correct: true, explain: "Sib testing evaluates slaughtered full/half-sibs so the live relatives can be bred!" },
          { label: "Pedigree Selection", correct: false, explain: "Parents also had to stay alive to breed, so slaughter carcass data comes from sibs." }
        ]
      }
    },
    "u3-t06": {
      type: "corr_regression",
      tag: "UNIT 3 · INDIRECT SELECTION",
      title: "Correlated Response (CR_Y) via Genetic Correlation (r_G)",
      memoryHook: "Pleiotropy links traits: selecting on Trait X automatically pulls Trait Y — watch out for negative <b>Milk Yield vs Fat %</b>!",
      hint: "Slide genetic correlation r_G from −0.45 (Milk vs Fat%) to +0.80 (Weight vs Growth) or click to add animals!",
      interactiveCanvas: true,
      xLabel: "Selected Trait X (e.g., Milk Yield / Yearling Weight)",
      yLabel: "Correlated Trait Y (e.g., Fat % or Mature Weight)",
      controls: [
        { id: "r", type: "slider", label: "Genetic Correlation (r_G)", min: -0.85, max: 0.95, step: 0.05, value: 0.75, format: function (v) { return "r_G = " + Number(v).toFixed(2); } }
      ],
      steps: [
        { label: "Positive r_G (+0.80)", note: "Selecting for Yearling Weight automatically pulls Mature Weight UP (favorable positive correlated response).", apply: function (st) { st.params.r = 0.80; } },
        { label: "Negative r_G (−0.45)", note: "Classic Dairy Trap: selecting ONLY for high Milk Volume pulls Milk Fat % DOWN!", apply: function (st) { st.params.r = -0.45; } },
        { label: "Zero Correlation (0.00)", note: "Uncorrelated traits show a flat cloud — selecting on X produces ZERO indirect response in Y.", apply: function (st) { st.params.r = 0.00; } }
      ],
      challenge: {
        q: "Indirect selection on Trait X is MORE efficient than direct selection on Trait Y when:",
        options: [
          { label: "r_G · h_X > h_Y  (strong r_G & higher h² in X)", correct: true, explain: "CR_Y / R_Y = (i_X · r_G · h_X) / (i_Y · h_Y) — high r_G and higher h² in X make indirect selection beat direct!" },
          { label: "Trait Y has higher heritability than X", correct: false, explain: "If Y already has higher h², direct selection on Y is usually better." },
          { label: "r_G = 0", correct: false, explain: "When r_G = 0, correlated response CR_Y = 0!" }
        ]
      }
    },
    "u3-t07": {
      type: "multi_trait_selection",
      tag: "UNIT 3 · MULTI-TRAIT SELECTION",
      title: "Tandem vs Independent Culling Levels vs Selection Index Comparator",
      memoryHook: "Picture the cutoff shape: <b>Vertical line (Tandem)</b> < <b>L-corner (ICL)</b> < <b>Diagonal line (Selection Index — #1 ALWAYS!)</b>",
      animated: false,
      controls: [
        { id: "method", type: "toggle", label: "Selection Method", value: "index", options: [
          { value: "tandem", label: "Tandem (1 Trait)" },
          { value: "icl", label: "Independent Culling (L-Cut)" },
          { value: "index", label: "Selection Index (Diagonal)" }
        ]}
      ],
      steps: [
        { label: "Tandem (Vertical)", note: "Ignores Trait 2 completely! Lowest net economic merit gain (ΔH).", apply: function (st) { st.params.method = "tandem"; } },
        { label: "ICL (L-Shaped Cutoff)", note: "Culls any cow failing EITHER cutoff — even a champion milk producer with slightly lower fat!", apply: function (st) { st.params.method = "icl"; } },
        { label: "Selection Index (Diagonal)", note: "Hazel & Lush's diagonal index lets high merit in Trait 1 compensate for Trait 2 — ALWAYS #1 efficiency!", apply: function (st) { st.params.method = "index"; } }
      ],
      challenge: {
        q: "Why does the Selection Index (diagonal cutoff) ALWAYS beat Independent Culling Levels (L-cutoff)?",
        options: [
          { label: "It allows superiority in one trait to compensate for slight weakness in another", correct: true, explain: "The diagonal index line saves elite animals that L-cutoffs unfairly reject!" },
          { label: "It selects only one trait at a time", correct: false, explain: "That describes Tandem selection (the least efficient method)." },
          { label: "It requires zero economic weights", correct: false, explain: "Selection Index specifically uses economic weights (a_i), heritabilities & genetic correlations!" }
        ]
      }
    },
    "u3-t08": {
      type: "u3_mating_matrix",
      tag: "UNIT 3 · MATING SYSTEMS",
      title: "Mating Systems 2×2 Decision Map: Pedigree vs Phenotypic Likeness",
      memoryHook: "<b>Inbreeding/Outbreeding</b> = by <i>Pedigree</i> (all genes); <b>Assortative/Corrective</b> = by <i>Looks/Trait</i> (only selected trait genes)!",
      hint: "Tap any of the 4 quadrants directly on the canvas to watch Homozygosity, Variance & Heterosis shift!",
      animated: false,
      controls: [
        { id: "system", type: "toggle", label: "Mating System", value: "inbreed", options: [
          { value: "inbreed", label: "Inbreeding" }, { value: "outbreed", label: "Outbreeding" },
          { value: "pos_assort", label: "Positive Assort." }, { value: "neg_assort", label: "Negative Assort." }
        ]}
      ],
      steps: [
        { label: "Inbreeding vs Outbreeding", note: "Inbreeding spikes Homozygosity across the ENTIRE genome; Outbreeding flips it to Heterozygosity & Heterosis.", apply: function (st) { st.params.system = "inbreed"; } },
        { label: "Positive Assortative", note: "Mating 'Best × Best' splits the herd into high & low extremes — EXPANDING total phenotypic variance!", apply: function (st) { st.params.system = "pos_assort"; } },
        { label: "Corrective (Neg. Assort.)", note: "Mating 'Unlike × Unlike' fixes conformational faults and NARROWS herd variance toward the ideal!", apply: function (st) { st.params.system = "neg_assort"; } }
      ],
      challenge: {
        q: "A breeder mates a cow with weak udder attachment to a bull famous for strong udders. Which mating system is this?",
        options: [
          { label: "Positive Assortative Mating", correct: false, explain: "Positive assortative mates Like × Like (e.g., tall × tall)." },
          { label: "Negative Assortative (Corrective) Mating", correct: true, explain: "Mating unlike phenotypes corrects faults and narrows herd variance!" },
          { label: "Close Inbreeding", correct: false, explain: "Inbreeding is defined by shared pedigree ancestors, not phenotypic correction." }
        ]
      }
    },
    "u3-t09": {
      type: "u3_wright_tracer",
      tag: "UNIT 3 · WRIGHT'S INBREEDING",
      title: "Interactive Wright's Path-Tracing Playground (F_X & R_SD)",
      memoryHook: "Memorize the 3 Big F values: <b>Full-Sib / Parent×Offspring = 25%</b> · <b>Half-Sib = 12.5%</b> · <b>First-Cousin = 6.25%</b>!",
      hint: "Click pedigree nodes or the 3 solver cards on the right to trace Wright's path step-by-step!",
      animated: false,
      controls: [
        { id: "mating", type: "select", label: "Pedigree Relationship", value: "fullsib", options: pedigreeOpts },
        { id: "fA", type: "slider", label: "Common Ancestor Inbreeding (F_A)", min: 0, max: 0.25, step: 0.05, value: 0, format: function (v) { return (v * 100).toFixed(0) + "%"; } }
      ],
      steps: [
        { label: "Spot Common Ancestor", note: "Step 1: Find every ancestor appearing on BOTH Sire's and Dam's sides (Full-sibs have 2: A and B!).", apply: function (st) { st.params.mating = "fullsib"; st.params.traceStep = 1; } },
        { label: "Trace Blue & Teal Steps", note: "Step 2: Count arrows from Sire→A (n₁=1) and Dam→A (n₂=1). Each path = (½)^(1+1+1) = 12.5%; 2 paths = 25%!", apply: function (st) { st.params.mating = "fullsib"; st.params.traceStep = 2; } },
        { label: "Compare Half-Sib (12.5%)", note: "Half-sibs share only 1 common parent (Sire A) → only 1 path → F_X drops in half to 12.5%!", apply: function (st) { st.params.mating = "halfsib"; st.params.traceStep = 2; } }
      ],
      challenge: {
        q: "Two half-siblings (sharing one non-inbred sire, F_A = 0) are mated. What is the offspring's inbreeding coefficient F_X?",
        options: [
          { label: "25% (0.25)", correct: false, explain: "25% is Full-Sib (2 paths) or Parent×Offspring." },
          { label: "12.5% (0.125)", correct: true, explain: "1 path via common sire with n₁=1, n₂=1 → (½)^(1+1+1) = 1/8 = 12.5%!" },
          { label: "6.25% (0.0625)", correct: false, explain: "6.25% is First-Cousin mating (2 paths of n₁=2, n₂=2)." }
        ]
      }
    },
    "u3-t10": {
      type: "u3_inbreeding_depression",
      tag: "UNIT 3 · INBREEDING DEPRESSION",
      title: "Homozygosity Collapse & Inbreeding Depression Visualizer",
      memoryHook: "As <b>F</b> climbs, heterozygotes collapse into homozygotes — <b>Fertility crashes hard</b> while Carcass barely moves!",
      animated: false,
      controls: [
        { id: "F", type: "slider", label: "Inbreeding Coefficient (F%)", min: 0, max: 50, step: 5, value: 25, format: function (v) { return "F = " + v + "%"; } }
      ],
      steps: [
        { label: "Outbred (F = 0%)", note: "All 10 loci are heterozygous (Aa, Bb...) — recessive defects are safely masked and fertility is 100%!", apply: function (st) { st.params.F = 0; } },
        { label: "Full-Sib (F = 25%)", note: "Heterozygosity drops 25%, exposing recessive defects (`bb`, `dd`) — watch Fertility plunge while Carcass barely drops!", apply: function (st) { st.params.F = 25; } },
        { label: "Extreme (F = 50%)", note: "Severe inbreeding depression in fitness & survival; note ΔM = −2FΣpqd is driven by Dominance (d)!", apply: function (st) { st.params.F = 50; } }
      ],
      challenge: {
        q: "Which trait shows the MOST severe inbreeding depression as F increases?",
        options: [
          { label: "Fertility, Conception Rate & Calf Survival", correct: true, explain: "Low-h² fitness traits have huge dominance variance (d ≠ 0), so inbreeding hits them hardest!" },
          { label: "Carcass Dressing % & Wool Diameter", correct: false, explain: "High-h² additive traits show almost zero inbreeding depression." },
          { label: "Coat Color", correct: false, explain: "Qualitative traits don't show quantitative inbreeding depression." }
        ]
      }
    },
    "u3-t11": {
      type: "crossbreeding_heterosis",
      defaultMode: "grading",
      tag: "UNIT 3 · OUTBREEDING & GRADING-UP",
      title: "Grading-Up Generational Lab (50% → 75% → 87.5% → 99.2% Purebred)",
      memoryHook: "Every backcross to a purebred sire cuts nondescript blood IN HALF: <b>50% → 75% → 87.5% → 93.75% → 99.2% (G7 = Purebred!)</b>",
      animated: false,
      controls: [
        { id: "mode", type: "toggle", label: "Outbreeding Mode", value: "grading", options: [
          { value: "grading", label: "Grading-Up Generations" }, { value: "heterosis", label: "Crossbreeding Systems" }
        ]},
        { id: "gens", type: "slider", label: "Backcross Generations (n)", min: 1, max: 8, step: 1, value: 7, format: function (v) { return "Gen " + v; } }
      ],
      steps: [
        { label: "Gen 1 (50% Halfbred)", note: "First cross of nondescript cow × purebred Murrah/Sahiwal bull replaces 50% of genes immediately!", apply: function (st) { st.params.mode = "grading"; st.params.gens = 1; } },
        { label: "Gen 3 (87.5% High Grade)", note: "By Generation 3, animals carry 87.5% purebred genes and visually resemble the pure breed.", apply: function (st) { st.params.mode = "grading"; st.params.gens = 3; } },
        { label: "Gen 7 (99.22% Purebred!)", note: "After 7–8 generations, nondescript blood drops below 1% — animals qualify as phenotypically purebred!", apply: function (st) { st.params.mode = "grading"; st.params.gens = 7; } }
      ],
      challenge: {
        q: "After 3 consecutive generations of grading-up nondescript buffaloes with purebred Murrah bulls, what % Murrah blood do offspring carry?",
        options: [
          { label: "75.0%", correct: false, explain: "75% is Generation 2: 1 − (½)²." },
          { label: "87.5%", correct: true, explain: "1 − (½)³ = 1 − 1/8 = 7/8 = 87.5% purebred blood!" },
          { label: "93.75%", correct: false, explain: "93.75% is Generation 4: 1 − (½)⁴." }
        ]
      }
    },
    "u3-t12": {
      type: "crossbreeding_heterosis",
      defaultMode: "heterosis",
      tag: "UNIT 3 · HETEROSIS (H%)",
      title: "Crossbreeding & Retained Heterosis (H%) Comparator",
      memoryHook: "Memorize equilibrium Heterosis: <b>F1 = 100%</b> · <b>Crisscross (2-breed) = 66.7%</b> · <b>3-Breed Rot. = 85.7%</b> · <b>2-Breed Synth. = 50%</b>!",
      animated: false,
      controls: [
        { id: "mode", type: "toggle", label: "View", value: "heterosis", options: [
          { value: "heterosis", label: "Heterosis Comparator" }, { value: "grading", label: "Grading-Up" }
        ]},
        { id: "pA", type: "slider", label: "Indigenous Breed Mean (P_A)", min: 1500, max: 3500, step: 100, value: 2200, format: function (v) { return v + " kg"; } },
        { id: "pB", type: "slider", label: "Exotic Breed Mean (P_B)", min: 3000, max: 6000, step: 100, value: 4400, format: function (v) { return v + " kg"; } },
        { id: "f1", type: "slider", label: "F1 Crossbred Mean (F̄₁)", min: 2500, max: 5500, step: 50, value: 3800, format: function (v) { return v + " kg"; } }
      ],
      steps: [
        { label: "Positive Heterosis (+15%)", note: "When F₁ (3800 kg) beats the Mid-Parent average (3300 kg), Heterosis H% = +15.2%!", apply: function (st) { st.params.pA = 2200; st.params.pB = 4400; st.params.f1 = 3800; } },
        { label: "Zero Heterosis (Additive)", note: "If F₁ equals Mid-Parent (3300 kg), H% = 0% — pure additive gene action with zero hybrid vigour.", apply: function (st) { st.params.pA = 2200; st.params.pB = 4400; st.params.f1 = 3300; } },
        { label: "Rotational Retention", note: "Look at the 5 bars: Crisscrossing retains 2/3 (66.7%) and 3-Breed Rotation retains 6/7 (85.7%) forever!", apply: function (st) { st.params.pA = 2200; st.params.pB = 4400; st.params.f1 = 3960; } }
      ],
      challenge: {
        q: "How much individual heterosis is retained at equilibrium in a 2-breed Crisscrossing (rotational) system?",
        options: [
          { label: "50.0%", correct: false, explain: "50% is a 2-breed Synthetic (inter-se mated) population." },
          { label: "66.7% (2/3)", correct: true, explain: "Using (2ⁿ − 2)/(2ⁿ − 1) for n=2: (4−2)/(4−1) = 2/3 = 66.7%!" },
          { label: "85.7% (6/7)", correct: false, explain: "85.7% (6/7) is a 3-breed rotational cross!" }
        ]
      }
    },
    "u3-t13": {
      type: "u3_rs_rrs_flow",
      tag: "UNIT 3 · COMBINING ABILITY (RS/RRS)",
      title: "Recurrent Selection (RS) vs Reciprocal Recurrent Selection (RRS) Flowchart",
      memoryHook: "<b>RS</b> = 1 Population × <i>Fixed Tester</i> (improves 1 pop) · <b>RRS</b> = Line A ↔ Line B test <i>EACH OTHER</i> (improves BOTH!)",
      animated: false,
      controls: [
        { id: "mode", type: "toggle", label: "Selection Scheme", value: "rrs", options: [
          { value: "rs", label: "Recurrent Selection (RS — Hull)" },
          { value: "rrs", label: "Reciprocal Recurrent (RRS — Comstock)" }
        ]}
      ],
      steps: [
        { label: "RS (Fixed Tester)", note: "In Hull's RS (1945), the Inbred Tester stays FIXED; only Source Population A improves for SCA.", apply: function (st) { st.params.mode = "rs"; } },
        { label: "RRS (Mutual Testers!)", note: "In Comstock's RRS (1949), Line A & Line B cross reciprocally and BOTH improve every cycle for GCA + SCA!", apply: function (st) { st.params.mode = "rrs"; } }
      ],
      challenge: {
        q: "Who proposed Reciprocal Recurrent Selection (RRS) in 1949 to simultaneously exploit BOTH GCA and SCA?",
        options: [
          { label: "Hull (1945)", correct: false, explain: "Hull (1945) proposed Recurrent Selection (RS) using a fixed inbred tester." },
          { label: "Comstock, Robinson & Harvey (1949)", correct: true, explain: "RRS uses two segregating lines as mutual testers to improve both GCA (additive) and SCA (overdominance)!" },
          { label: "Hazel & Lush (1942)", correct: false, explain: "Hazel & Lush developed the Multi-Trait Selection Index." }
        ]
      }
    },
    "u3-t14": {
      type: "u3_breeding_pyramids",
      defaultMode: "dairy_4path",
      tag: "UNIT 3 · DAIRY CATTLE & BUFFALO",
      title: "Rendel & Robertson 4-Pathway Dairy Genetic Gain Engine",
      memoryHook: "Why 'The Bull Is 70% of the Herd': <b>Sire→Son (43%) + Sire→Daughter (25%) = 68%</b> of all dairy genetic gain!",
      animated: false,
      controls: [],
      challenge: {
        q: "In Rendel & Robertson's 4-pathway dairy model, which SINGLE pathway contributes the LARGEST share (~43%) of annual genetic gain?",
        options: [
          { label: "Dam → Daughter (DD)", correct: false, explain: "DD is the weakest (~6%) because ~70% of heifers must be kept as herd replacements." },
          { label: "Sire → Son (SS)", correct: true, explain: "Only the top 1–2% elite AI bulls sire future AI bulls — giving massive selection intensity (~43% of ΔG)!" },
          { label: "Sire → Daughter (SD)", correct: false, explain: "SD contributes ~25%, second to Sire→Son (43%)." }
        ]
      }
    },
    "u3-t15": {
      type: "u3_breeding_pyramids",
      defaultMode: "swine_terminal",
      tag: "UNIT 3 · SHEEP, GOAT & SWINE",
      title: "3-Breed Terminal Cross Pyramid (100% Maternal + 100% Individual Heterosis)",
      memoryHook: "<b>(Landrace × Large White)♀</b> gives 100% Maternal Heterosis × <b>Duroc♂</b> Terminal Sire gives 100% Individual Heterosis!",
      animated: false,
      controls: [],
      challenge: {
        q: "In a 3-breed terminal swine cross `(Landrace × Large White)♀ × Duroc♂`, why is an F1 crossbred sow used as the dam?",
        options: [
          { label: "To capture 100% Maternal Heterosis (larger litters & better milk/survival)", correct: true, explain: "Litter size & mothering ability are low-h² traits that gain hugely from 100% Maternal Heterosis!" },
          { label: "To increase inbreeding coefficient F", correct: false, explain: "Crossbreeding eliminates inbreeding and maximizes heterozygosity." },
          { label: "Because Duroc is a maternal milk breed", correct: false, explain: "Duroc is the lean, fast-growing Terminal SIRE breed!" }
        ]
      }
    },
    "u3-t16": {
      type: "u3_breeding_pyramids",
      defaultMode: "poultry_4tier",
      tag: "UNIT 3 · COMMERCIAL POULTRY",
      title: "4-Tier Commercial Poultry Breeding Pyramid (Broilers & Layers)",
      memoryHook: "<b>Pedigree (A,B,C,D) → GP (A×B, C×D) → Parent → Commercial (AB×CD)</b>: 1 GP hen multiplies into ~6,500 broilers!",
      hint: "Click any of the 4 Pyramid Tiers on the canvas to inspect its role & multiplication ratio!",
      animated: false,
      controls: [
        { id: "tier", type: "toggle", label: "Inspect Pyramid Tier", value: "3", options: [
          { value: "0", label: "1. Pedigree Lines" }, { value: "1", label: "2. Grandparents" },
          { value: "2", label: "3. Parent Stock" }, { value: "3", label: "4. Commercial Hybrid" }
        ]}
      ],
      steps: [
        { label: "Pure Lines (Cornish + WPR)", note: "Broilers pair Cornish (breast meat sire line) with White Plymouth Rock (egg-laying dam line)!", apply: function (st) { st.params.tier = 0; } },
        { label: "Grandparent Multiplier", note: "1 Grandparent hen yields ~50 Parent hens → ~6,500 commercial broilers!", apply: function (st) { st.params.tier = 1; } },
        { label: "Commercial 4-Way End", note: "Farmers must NEVER breed from commercial broilers/layers — F₂ loses 50% heterosis and segregates nonuniformly!", apply: function (st) { st.params.tier = 3; } }
      ],
      challenge: {
        q: "Which breed serves as the premier SIRE line (broad muscular breast) for modern commercial broilers?",
        options: [
          { label: "White Leghorn", correct: false, explain: "White Leghorn is the premier commercial LAYER (white eggs)." },
          { label: "Cornish", correct: true, explain: "Cornish (English class, yellow skin, broad breast) is the classic broiler sire line!" },
          { label: "Brahma", correct: false, explain: "Brahma (Asiatic class) is slow-maturing with feathered shanks." }
        ]
      }
    },
    "u3-t17": {
      type: "sire_blup_onbs",
      tag: "UNIT 3 · SIRE EVALUATION & BLUP",
      title: "Raw Daughter Average vs Contemporary Comparison & BLUP Ranking Lab",
      memoryHook: "Raw averages fool you! <b>Bull C (+700 kg above poor herd)</b> jumps from #3 to <b>#1</b> once BLUP strips out herd environment!",
      animated: false,
      controls: [
        { id: "method", type: "toggle", label: "Evaluation Method", value: "raw", options: [
          { value: "raw", label: "Raw Daughter Avg (Biased!)" },
          { value: "blup", label: "Contemporary Comp. / BLUP" }
        ]},
        { id: "nDau", type: "slider", label: "Daughters per Sire (n)", min: 5, max: 120, step: 5, value: 40, format: function (v) { return v + " daughters"; } }
      ],
      steps: [
        { label: "The Raw Avg Trap", note: "Bull A (4350 kg) looks #1 ONLY because his daughters live in a 4200 kg elite farm (+150 kg superiority)!", apply: function (st) { st.params.method = "raw"; st.params.nDau = 40; } },
        { label: "Turn On BLUP / CC!", note: "BOOM! Removing Herd-Year-Season bias shoots Bull C (+700 kg superiority!) from #3 straight to #1!", apply: function (st) { st.params.method = "blup"; st.params.nDau = 40; } },
        { label: "More Daughters = Accuracy", note: "Raise daughters n from 5 → 100 and watch Progeny Accuracy r_IA climb toward 95%!", apply: function (st) { st.params.method = "blup"; st.params.nDau = 100; } }
      ],
      challenge: {
        q: "How is Predicted Transmitting Ability (PTA) related to a bull's Estimated Breeding Value (EBV) deviation?",
        options: [
          { label: "PTA = ½ × EBV deviation (a bull passes half his genes)", correct: true, explain: "A sire transmits a random half-sample of his alleles to each calf, so PTA = ½ EBV!" },
          { label: "PTA = 2 × EBV deviation", correct: false, explain: "EBV is 2× PTA, not the other way around!" },
          { label: "PTA = Raw Daughter Average", correct: false, explain: "Raw average is heavily biased by herd management." }
        ]
      }
    },
    "u3-t18": {
      type: "u3_breeding_pyramids",
      defaultMode: "onbs",
      tag: "UNIT 3 · ONBS (OPEN NUCLEUS)",
      title: "Open Nucleus (ONBS) vs Closed Nucleus Gene-Flow Pyramid",
      memoryHook: "Picture the <b>GREEN UPWARD ARROW</b>: importing elite Base females UP into the Nucleus gives <b>+10–15% ΔG & HALF the inbreeding!</b>",
      animated: false,
      controls: [
        { id: "nucleusType", type: "toggle", label: "Nucleus Architecture", value: "open", options: [
          { value: "closed", label: "Closed Nucleus (One-Way ↓)" },
          { value: "open", label: "Open Nucleus — ONBS (Two-Way ↓↑)" }
        ]}
      ],
      steps: [
        { label: "Closed Nucleus (Sealed)", note: "Only downward flow from Nucleus → Base. Small closed Nucleus suffers fast inbreeding and wastes elite village cows.", apply: function (st) { st.params.nucleusType = "closed"; } },
        { label: "Open the Nucleus (ONBS!)", note: "Top 5–10% elite village/base females flow UP into the Nucleus → +10–15% higher ΔG and −50% lower inbreeding!", apply: function (st) { st.params.nucleusType = "open"; } }
      ],
      challenge: {
        q: "What makes an Open Nucleus Breeding System (ONBS) superior to a Closed Nucleus in developing countries like India?",
        options: [
          { label: "Upward migration of elite Base females boosts ΔG by 10–15% and halves inbreeding", correct: true, explain: "Opening the nucleus widens the genetic pool without needing expensive recording on every village farm!" },
          { label: "It completely stops using bulls from the nucleus", correct: false, explain: "Elite bulls/semen still flow downward from Nucleus to Base." },
          { label: "It doubles the inbreeding rate", correct: false, explain: "ONBS CUTS the inbreeding rate roughly in half!" }
        ]
      }
    },
    "u3-t19": {
      type: "u3_synthetic_policy",
      defaultMode: "synth",
      tag: "UNIT 3 · BREED SYNTHESIS",
      title: "Indian Synthetic Breed Recipe Mixer (Frieswal · Karan Swiss · Vrindavani · Avikalin)",
      memoryHook: "<b>Frieswal</b> = 5/8 HF + 3/8 Sahiwal (CIRC) · <b>Vrindavani</b> = IVRI Bareilly · <b>Karan Swiss/Fries</b> = NDRI Karnal!",
      animated: false,
      controls: [
        { id: "breed", type: "select", label: "Select Indian Synthetic Strain", value: "frieswal", options: [
          { value: "frieswal", label: "Frieswal (5/8 HF + 3/8 Sahiwal — CIRC)" },
          { value: "karanswiss", label: "Karan Swiss (Brown Swiss × Sahiwal — NDRI)" },
          { value: "karanfries", label: "Karan Fries (HF × Tharparkar — NDRI)" },
          { value: "vrindavani", label: "Vrindavani (HF+BS+Jersey × Hariana — IVRI!)" },
          { value: "avikalin", label: "Avikalin Sheep (Rambouillet × Malpura — CSWRI)" },
          { value: "sunandini", label: "Sunandini (BS/Jersey × Local — Kerala)" }
        ]}
      ],
      steps: [
        { label: "Frieswal (5/8 = 62.5%)", note: "ICAR-CIRC & Military Farms stabilized 5/8 HF + 3/8 Sahiwal via inter-se mating!", apply: function (st) { st.params.breed = "frieswal"; } },
        { label: "Vrindavani (IVRI!)", note: "Developed right at ICAR-IVRI, Izatnagar by blending HF, Brown Swiss & Jersey with Hariana!", apply: function (st) { st.params.breed = "vrindavani"; } },
        { label: "Avikalin (Sheep)", note: "ICAR-CSWRI Avikanagar crossed Rambouillet × Malpura for superior carpet wool + mutton.", apply: function (st) { st.params.breed = "avikalin"; } }
      ],
      challenge: {
        q: "Which synthetic cattle strain was developed at ICAR-IVRI, Izatnagar (Bareilly)?",
        options: [
          { label: "Karan Swiss", correct: false, explain: "Karan Swiss & Karan Fries were developed at ICAR-NDRI, Karnal." },
          { label: "Vrindavani", correct: true, explain: "Vrindavani (50–75% exotic HF/BS/Jersey + 25–50% Hariana) is IVRI's signature synthetic strain!" },
          { label: "Sunandini", correct: false, explain: "Sunandini was developed in Kerala (KLDB)." }
        ]
      }
    },
    "u3-t20": {
      type: "u3_synthetic_policy",
      defaultMode: "policy",
      tag: "UNIT 3 · NATIONAL BREEDING POLICY",
      title: "India's 50–62.5% Exotic Ceiling & National Breeding Policy Curve",
      memoryHook: "Crossbreeding peaks at <b>50%–62.5% Exotic</b> — pushing to <b>75%–100%</b> crashes survival under Indian heat & tick stress!",
      animated: false,
      controls: [
        { id: "exoticPct", type: "slider", label: "Exotic Blood Level (%)", min: 0, max: 100, step: 6.25, value: 50, format: function (v) { return Number(v).toFixed(1) + "% Exotic"; } }
      ],
      steps: [
        { label: "0% Nondescript", note: "High heat/tick tolerance (95%), but low milk yield — policy recommends grading-up with Sahiwal/Gir/Murrah!", apply: function (st) { st.params.exoticPct = 0; } },
        { label: "50–62.5% Sweet Spot!", note: "National Policy Target: combines hybrid vigour & milk yield with enough Zebu heat/tick resilience!", apply: function (st) { st.params.exoticPct = 56.25; } },
        { label: "87.5–100% Crash!", note: "Past 75% exotic blood, tropical heat stress, mastitis & tick-borne Theileria crash net performance!", apply: function (st) { st.params.exoticPct = 87.5; } }
      ],
      challenge: {
        q: "What is the recommended exotic inheritance ceiling for crossbred dairy cattle under India's National Breeding Policy?",
        options: [
          { label: "12.5% – 25%", correct: false, explain: "Too low to capture strong dairy milk potential." },
          { label: "50% – 62.5%", correct: true, explain: "50%–62.5% balances high milk yield with tropical heat & disease tolerance!" },
          { label: "87.5% – 100%", correct: false, explain: "Above 75% exotic blood, heat stress, mastitis & infertility rise sharply in Indian field conditions." }
        ]
      }
    },
    "u3-t21": {
      type: "u3_biotech_conservation",
      defaultMode: "angr",
      tag: "UNIT 3 · AnGR CONSERVATION",
      title: "FAO Endangerment Risk Meter & In-Situ vs Ex-Situ Cryobank Bench",
      memoryHook: "FAO Red Lines: <b>Critical ≤ 100 ♀</b> · <b>Endangered ≤ 1,000 ♀</b> · Backup = <b>Liquid N₂ at −196°C (NBAGR Cryobank)</b>!",
      animated: false,
      controls: [
        { id: "females", type: "slider", label: "Breeding Females Census", min: 40, max: 3000, step: 20, value: 450, format: function (v) { return v + " ♀"; } }
      ],
      steps: [
        { label: "Critical (<100 ♀)", note: "Emergency! Breed faces imminent extinction — freeze semen/embryos at −196°C immediately!", apply: function (st) { st.params.females = 80; } },
        { label: "Endangered (<1000 ♀)", note: "Combine In-Situ farmer incentives in the native tract with Ex-Situ Cryobanking at NBAGR Karnal.", apply: function (st) { st.params.females = 450; } },
        { label: "Safe (>2000 ♀)", note: "Sustainable purebred utilization keeps the breed economically self-sustaining!", apply: function (st) { st.params.females = 2400; } }
      ],
      challenge: {
        q: "Which conservation method allows an endangered indigenous breed to keep evolving naturally inside its native village ecosystem?",
        options: [
          { label: "Ex-Situ In-Vitro (Liquid N₂ −196°C)", correct: false, explain: "Cryopreservation freezes genetic variation in time — no ongoing evolution." },
          { label: "In-Situ Conservation", correct: true, explain: "In-situ maintains live breeding populations in their native agro-climatic habitat!" },
          { label: "Ex-Situ In-Vivo (Zoo)", correct: false, explain: "Ex-situ in-vivo keeps live animals OUTSIDE their native environment." }
        ]
      }
    },
    "u3-t22": {
      type: "u3_biotech_conservation",
      defaultMode: "biotech",
      tag: "UNIT 3 · AI, MOET & GENOMIC SELECTION",
      title: "Biotech Multiplier Board: How Each Tool Hacks ΔG/yr = (i·r·σ_A)/L",
      memoryHook: "<b>AI</b> hacks Male i · <b>MOET</b> hacks Female i & L · <b>Genomic Selection</b> slashes L from 6 → 2 yrs AT BIRTH!",
      animated: false,
      controls: [
        { id: "tool", type: "toggle", label: "Reproductive / Genomic Tool", value: "genomic", options: [
          { value: "natural", label: "Natural" }, { value: "ai", label: "AI" },
          { value: "moet", label: "MOET" }, { value: "sexed", label: "Sexed Semen" }, { value: "genomic", label: "Genomic Sel." }
        ]}
      ],
      steps: [
        { label: "AI Spikes Male i", note: "Watch Male Intensity (i_M) jump from 1.0 → 2.4 because 1 bull sires 50,000 calves!", apply: function (st) { st.params.tool = "ai"; } },
        { label: "MOET Spikes Female i", note: "Superovulating elite cows lifts Female Intensity (i_F) from 0.4 → 1.8 and trims L to 3.5 yrs!", apply: function (st) { st.params.tool = "moet"; } },
        { label: "Genomics Slashes L!", note: "SNP chips evaluate newborn bull calves at birth — cutting L from 6 yrs to 2 yrs for ~7× faster annual gain!", apply: function (st) { st.params.tool = "genomic"; } }
      ],
      challenge: {
        q: "What is the PRIMARY reason Genomic Selection roughly doubles annual genetic gain in dairy cattle?",
        options: [
          { label: "It drastically slashes Generation Interval (L) by evaluating calves at birth", correct: true, explain: "No need to wait 5–6 years for daughter milk records before selecting young AI sires!" },
          { label: "It increases chromosome number 2n", correct: false, explain: "Genomic selection reads SNP markers; it does not alter chromosome count." },
          { label: "It eliminates all environmental variance", correct: false, explain: "Environment still exists; genomics boosts early GEBV accuracy and cuts L." }
        ]
      }
    },
    "u3-t23": {
      type: "u3_biotech_conservation",
      defaultMode: "disease",
      tag: "UNIT 3 · DISEASE RESISTANCE",
      title: "Host-Pathogen Genetic Shield: Resistance vs Tolerance & DNA Screening",
      memoryHook: "<b>Resistance</b> blocks pathogen load · <b>Tolerance</b> keeps producing despite load · <b>DNA tests</b> purge hidden BLAD/CVM/Scrapie carriers!",
      animated: false,
      controls: [
        { id: "view", type: "toggle", label: "Lab Mode", value: "shield", options: [
          { value: "shield", label: "Resistance vs Tolerance" }, { value: "dna", label: "DNA Carrier Screening (BLAD/Scrapie)" }
        ]}
      ],
      steps: [
        { label: "Resistant vs Tolerant", note: "Compare N'Dama cattle (Tolerant: high trypanosomes, normal yield) vs Marek's B²¹ chickens (Resistant: blocks virus)!", apply: function (st) { st.params.view = "shield"; } },
        { label: "DNA Carrier Purge", note: "Switch to DNA Screening: PCR-RFLP catches healthy Aa carriers of BLAD, CVM & Scrapie VRQ before AI bull use!", apply: function (st) { st.params.view = "dna"; } }
      ],
      challenge: {
        q: "Which poultry MHC (B-complex) haplotype confers strong genetic resistance against Marek's Disease?",
        options: [
          { label: "B¹⁹ haplotype", correct: false, explain: "B¹⁹ is famously SUSCEPTIBLE to Marek's disease!" },
          { label: "B²¹ haplotype", correct: true, explain: "B²¹ is the classic VCI exam benchmark for Marek's disease genetic resistance!" },
          { label: "PrP VRQ", correct: false, explain: "VRQ is the Scrapie-susceptible prion allele in sheep (ARR is resistant)." }
        ]
      }
    },
    "u3-t24": {
      type: "u3_companion_pets",
      defaultMode: "dog_pedigree",
      tag: "UNIT 3 · DOG & CAT BREEDS",
      title: "Official 3-Generation Pedigree Sheet & AKC/Indian Dog Breed Explorer",
      memoryHook: "Pedigree Golden Rule: <b>SIRE (Male) is ALWAYS on TOP</b> · <b>DAM (Female) is ALWAYS on BOTTOM</b> · Dog 2n=78, Cat 2n=38!",
      animated: false,
      controls: [
        { id: "group", type: "toggle", label: "View", value: "pedigree", options: [
          { value: "pedigree", label: "3-Gen Pedigree Sheet" }, { value: "groups", label: "7 Dog Groups & Indian Breeds" }
        ]}
      ],
      steps: [
        { label: "Read Pedigree Layout", note: "Trace left→right: Proband → Sire (top) / Dam (bottom) → 4 Grandparents (each contributes 25% genes)!", apply: function (st) { st.params.group = "pedigree"; } },
        { label: "AKC & Indian Breeds", note: "Remember Indian native sighthounds: Rajapalayam, Mudhol Hound, Rampur Hound & Kombai!", apply: function (st) { st.params.group = "groups"; } }
      ],
      challenge: {
        q: "On a standard kennel club pedigree certificate, where are the Sire (father) and Dam (mother) placed?",
        options: [
          { label: "Sire on TOP branch, Dam on BOTTOM branch", correct: true, explain: "Universal pedigree convention: Male/Sire always top, Female/Dam always bottom!" },
          { label: "Dam on TOP branch, Sire on BOTTOM branch", correct: false, explain: "It's the opposite — Sire is always top!" },
          { label: "Either order randomly", correct: false, explain: "Standardized top=sire, bottom=dam avoids confusion across generations." }
        ]
      }
    },
    "u3-t25": {
      type: "u3_companion_pets",
      defaultMode: "estrous",
      tag: "UNIT 3 · CANINE/FELINE BREEDING",
      title: "Canine Estrous Hormone Timeline & Cat Induced Ovulation Lab",
      memoryHook: "Bitch ovulates a <b>Primary Oocyte</b> at LH+2 (P4 ≈ 5 ng/mL) → matures 48h → <b>Peak Mating = Days 11–15</b>! Queen = <b>Induced Ovulator</b>!",
      animated: false,
      controls: [
        { id: "species", type: "toggle", label: "Species", value: "dog", options: [
          { value: "dog", label: "Dog (Spontaneous · Monoestrous)" },
          { value: "cat", label: "Cat (Induced Ovulator · Polyestrous)" }
        ]},
        { id: "day", type: "slider", label: "Canine Cycle Day", min: 1, max: 25, step: 1, value: 12, format: function (v) { return "Day " + v; } }
      ],
      steps: [
        { label: "Day 5 Proestrus", note: "Bloody vulvar discharge, high Estrogen, RBCs on smear — bitch attracts males but REFUSES mating!", apply: function (st) { st.params.species = "dog"; st.params.day = 5; } },
        { label: "Day 12–14 Fertile Window!", note: "Post-LH surge! P4 climbs past 5 ng/mL, smear is >90% cornified cells — OPTIMAL mating window (LH+4/5)!", apply: function (st) { st.params.species = "dog"; st.params.day = 13; } },
        { label: "Cat Induced Ovulation", note: "Switch to Queen: NO ovulation without coitus! Penile barbs trigger the LH surge → ovulates 24–36h later!", apply: function (st) { st.params.species = "cat"; } }
      ],
      challenge: {
        q: "At what serum Progesterone (P4) level does ovulation typically occur in the bitch?",
        options: [
          { label: "< 1 ng/mL", correct: false, explain: "< 1 ng/mL is baseline Proestrus before the LH surge." },
          { label: "4 – 8 ng/mL (approx. 5 ng/mL)", correct: true, explain: "LH surge occurs at 2–3 ng/mL, and ovulation occurs 2 days later at ~5 ng/mL!" },
          { label: "> 40 ng/mL", correct: false, explain: "Peak diestrus P4 reaches ~20–40 ng/mL well after ovulation." }
        ]
      }
    },
    "u3-t26": {
      type: "u3_companion_pets",
      defaultMode: "pet_birds",
      tag: "UNIT 3 · PET BIRDS BREEDING",
      title: "Indian Pet Birds Breeding, Sexing & Legal Protection Guide",
      memoryHook: "<b>Budgie:</b> Blue cere = ♂, Brown = ♀ · <b>Lovebird:</b> Needs CHD1 DNA sexing · <b>Indian Ringneck:</b> ILLEGAL (WPA 1972)!",
      hint: "Tap any of the 5 bird cards on the canvas to inspect sexing cues, clutch size & Indian law!",
      animated: false,
      controls: [],
      steps: [
        { label: "Budgerigar Cere Rule", note: "Adult male Budgie has a bright BLUE cere; breeding female has a BROWN/tan cere (18d incubation).", apply: function (st) { st.custom.bIdx = 0; } },
        { label: "Monomorphic Lovebird", note: "Males & females look identical — vets pluck 1 feather for CHD1-Z/W PCR sexing!", apply: function (st) { st.custom.bIdx = 2; } },
        { label: "WPA 1972 Legal Alert", note: "Native Indian Ringneck Parakeet & Munias are STRICTLY PROTECTED under the Wildlife Protection Act 1972!", apply: function (st) { st.custom.bIdx = 4; } }
      ],
      challenge: {
        q: "How do you visually distinguish an adult male Budgerigar from an adult female?",
        options: [
          { label: "Blue cere in adult male vs Brown/tan cere in adult female", correct: true, explain: "The fleshy cere above the beak turns bright blue in mature males and brown/crusty in breeding females!" },
          { label: "Males are twice as heavy", correct: false, explain: "Body size is virtually identical in budgerigars." },
          { label: "Only males have feathers on shanks", correct: false, explain: "Budgerigars do not have feathered shanks." }
        ]
      }
    },
    "u3-t27": {
      type: "u3_wildlife_ne",
      defaultMode: "ne_collapse",
      tag: "UNIT 3 · WILDLIFE Nₑ & DRIFT",
      title: "Wildlife Effective Population Size (Nₑ) Sex-Ratio & 50/500 Collapse Lab",
      memoryHook: "<b>Nₑ is chained to the RARER SEX:</b> 50♂+50♀ gives Nₑ = 100, but 5♂+95♀ crashes Nₑ straight down to <b>19</b>!",
      animated: false,
      controls: [
        { id: "nm", type: "slider", label: "Breeding Males (N_m)", min: 2, max: 80, step: 2, value: 10, format: function (v) { return v + " ♂"; } },
        { id: "nf", type: "slider", label: "Breeding Females (N_f)", min: 2, max: 120, step: 2, value: 90, format: function (v) { return v + " ♀"; } }
      ],
      steps: [
        { label: "Equal Sex Ratio (50:50)", note: "Balanced 50♂ + 50♀ → Nₑ = 100 (100% of census N!). Safe above Franklin's 50 rule.", apply: function (st) { st.params.nm = 50; st.params.nf = 50; } },
        { label: "Skewed Harem (6♂ : 94♀)", note: "Same 100 animals, but only 6 breeding stags → Nₑ CRASHES to 22.6!! Inbreeding ΔF > 2%/gen!", apply: function (st) { st.params.nm = 6; st.params.nf = 94; } },
        { label: "Severe Bottleneck (2♂ : 20♀)", note: "Only 2 males → Nₑ collapses to 7.3 — catastrophic genetic drift and rapid extinction vortex!", apply: function (st) { st.params.nm = 2; st.params.nf = 20; } }
      ],
      challenge: {
        q: "A captive deer enclosure has 10 breeding males and 90 breeding females (N = 100). What is its Effective Population Size (Nₑ)?",
        options: [
          { label: "Nₑ = 100", correct: false, explain: "Nₑ equals N ONLY when N_m = N_f!" },
          { label: "Nₑ = 36", correct: true, explain: "Nₑ = (4 × 10 × 90) / (10 + 90) = 3600 / 100 = 36 — skewed sex ratio destroys 64% of Nₑ!" },
          { label: "Nₑ = 50", correct: false, explain: "Plug into 4·N_m·N_f / (N_m + N_f) = 3600 / 100 = 36." }
        ]
      }
    },
    "u3-t28": {
      type: "u3_wildlife_ne",
      defaultMode: "studbook",
      tag: "UNIT 3 · WILDLIFE CONSERVATION",
      title: "Zoo Studbook (Mean Kinship) & Wildlife Corridor 100-Year Simulator",
      memoryHook: "Zoo Target: <b>≥ 90% Gene Diversity for 100 Years</b> — achieved by <b>Lowest Mean Kinship (MK)</b> + <b>1–2 Migrants/Gen</b>!",
      animated: false,
      controls: [
        { id: "pairMode", type: "toggle", label: "Studbook Pairing", value: "min_mk", options: [
          { value: "min_mk", label: "Minimize Mean Kinship (MK)" }, { value: "random", label: "Random Pairing" }
        ]},
        { id: "corridor", type: "toggle", label: "Habitat Corridor / AI Exchange", value: "open", options: [
          { value: "open", label: "Open Corridor (1–2 Migrants)" }, { value: "closed", label: "Isolated Reserves (Barrier)" }
        ]}
      ],
      steps: [
        { label: "Isolated + Random (Fail!)", note: "Watch 100-year heterozygosity crash far below the 90% green conservation target line!", apply: function (st) { st.params.pairMode = "random"; st.params.corridor = "closed"; } },
        { label: "Add Corridor + Min MK!", note: "Combining Studbook Mean Kinship pairing + 1–2 migrants/gen via corridors/AI keeps diversity safely above 90%!", apply: function (st) { st.params.pairMode = "min_mk"; st.params.corridor = "open"; } }
      ],
      challenge: {
        q: "Which pairing rule do international Zoo Studbooks (WAZA / CZA) use to retain maximum genetic diversity?",
        options: [
          { label: "Pair individuals with the LOWEST Mean Kinship (MK)", correct: true, explain: "Minimizing Mean Kinship prioritizes underrepresented founders and preserves ≥90% gene diversity!" },
          { label: "Always mate the largest male to every female", correct: false, explain: "That causes severe founder overrepresentation and crashes Nₑ!" },
          { label: "Isolate each zoo permanently", correct: false, explain: "Exchanging animals or frozen AI semen across zoos prevents inbreeding." }
        ]
      }
    }
  });
})();
