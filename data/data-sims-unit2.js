/* ============================================================
   data-sims-unit2.js — Unit 2 (Principles of Animal & Pop. Genetics)
   100% Dedicated 2-Minute Visual Memory Labs: u2-t01 .. u2-t29
   ============================================================ */
(function () {
  "use strict";
  if (!window.simEngine) return;

  var speciesOpts = [
    { value: "cattle", label: "Cattle (2n=60)" }, { value: "rbuffalo", label: "River Buffalo (2n=50)" },
    { value: "sbuffalo", label: "Swamp Buffalo (2n=48)" }, { value: "sheep", label: "Sheep (2n=54)" },
    { value: "goat", label: "Goat (2n=60)" }, { value: "pig", label: "Pig (2n=38)" },
    { value: "horse", label: "Horse (2n=64)" }, { value: "dog", label: "Dog (2n=78)" },
    { value: "cat", label: "Cat (2n=38)" }, { value: "chicken", label: "Chicken (2n=78 ZZ/ZW)" }
  ];

  var morphOpts = [
    { value: "metacentric", label: "Metacentric (V)" }, { value: "submetacentric", label: "Submetacentric (L)" },
    { value: "acrocentric", label: "Acrocentric (J)" }, { value: "telocentric", label: "Telocentric (I)" }
  ];

  window.simEngine.registerTopics({
    "u2-t01": {
      type: "u2_history_genetics",
      tag: "UNIT 2 · HISTORY OF GENETICS",
      title: "5-Era History of Genetics & Weismann's 22-Gen Mouse-Tail Experiment",
      memoryHook: "<b>Weismann</b> cut tails ×22 gen (Germplasm ≠ Somatoplasm) · <b>Bateson (1905)</b> coined 'Genetics' · <b>Johannsen (1909)</b> coined 'Gene/Genotype/Phenotype'!",
      hint: "Click circles 1–5 on the timeline to bust pre-Mendelian myths and lock every founder!",
      animated: false,
      controls: [
        { id: "era", type: "toggle", label: "Historical Era", value: "0", options: [
          { value: "0", label: "1. Weismann" }, { value: "1", label: "2. Mendel (1866)" },
          { value: "2", label: "3. Bateson/Johannsen" }, { value: "3", label: "4. Morgan" }, { value: "4", label: "5. Lush/Wright" }
        ]}
      ],
      steps: [
        { label: "Weismann's Mice", note: "Cutting mouse tails for 22 generations proved Somatoplasm injuries NEVER alter immortal Germplasm!", apply: function (st) { st.params.era = 0; } },
        { label: "Mendel & 1900 Trio", note: "Mendel proved discrete particulate factors (NOT blending paint!), rediscovered in 1900 by de Vries, Correns & Tschermak!", apply: function (st) { st.params.era = 1; } },
        { label: "Terms & Chromosomes", note: "Sutton-Boveri (1902) linked genes to chromosomes; Bateson (1905) coined 'Genetics'; Johannsen (1909) coined 'Gene/Genotype/Phenotype'!", apply: function (st) { st.params.era = 2; } }
      ],
      challenge: {
        q: "Who coined the terms 'Gene', 'Genotype', and 'Phenotype' in 1909?",
        options: [
          { label: "William Bateson", correct: false, explain: "Bateson (1905) coined 'Genetics', 'Allele', 'Homozygote' & 'Heterozygote'." },
          { label: "Wilhelm Johannsen", correct: true, explain: "Johannsen (1909) coined Gene, Genotype & Phenotype (and the Pure Line Theory)!" },
          { label: "Thomas Hunt Morgan", correct: false, explain: "Morgan (1910) discovered sex linkage and crossing-over in Drosophila." }
        ]
      }
    },
    "u2-t02": {
      type: "u2_mitosis_meiosis",
      tag: "UNIT 2 · MITOSIS vs MEIOSIS",
      title: "Prophase I 5-Substage Scrubber (L-Z-P-D-D) & Split Mitosis vs Meiosis Lab",
      memoryHook: "<b>L-Z-P-D-D:</b> <b>Z</b>ygotene = Synapsis Zipper · <b>P</b>achytene = Crossing-Over · <b>D</b>iplotene = X-Chiasma (Oocyte Arrest)!",
      hint: "Tap the 5 Prophase I pills on the canvas or switch to Split Mitosis vs Meiosis!",
      animated: false,
      controls: [
        { id: "view", type: "toggle", label: "Lab View", value: "prophase1", options: [
          { value: "prophase1", label: "Prophase I (L-Z-P-D-D)" },
          { value: "compare", label: "Mitosis vs Meiosis & Gametes" }
        ]},
        { id: "gamete", type: "toggle", label: "Meiosis Gamete Mode", value: "sperm", options: [
          { value: "sperm", label: "Spermatogenesis (4 Sperm)" }, { value: "oogenesis", label: "Oogenesis (1 Ovum + 3 PB)" }
        ]}
      ],
      steps: [
        { label: "Zygotene Zipper", note: "Homologs pair lengthwise via the Synaptonemal Complex protein zipper (Synapsis → Bivalent)!", apply: function (st) { st.params.view = "prophase1"; st.params.substage = 1; } },
        { label: "Pachytene Swap!", note: "Non-sister chromatids exchange tips (A/b & a/B) — the physical engine of genetic recombination!", apply: function (st) { st.params.view = "prophase1"; st.params.substage = 2; } },
        { label: "Spermatogenesis vs Oogenesis", note: "1 Primary Spermatocyte → 4 functional Sperm; 1 Primary Oocyte → 1 giant Ovum + 3 tiny Polar Bodies!", apply: function (st) { st.params.view = "compare"; st.params.gamete = "oogenesis"; } }
      ],
      challenge: {
        q: "During which substage of Prophase I does physical Crossing-Over between non-sister chromatids occur?",
        options: [
          { label: "Zygotene", correct: false, explain: "Zygotene is Synapsis (zipping homologs together)." },
          { label: "Pachytene", correct: true, explain: "Crossing-over occurs in Pachytene; chiasmata become visible as homologs separate in Diplotene!" },
          { label: "Diakinesis", correct: false, explain: "Diakinesis is terminalization of chiasmata." }
        ]
      }
    },
    "u2-t03": {
      type: "karyotype_3d",
      is3D: true,
      autoPlay: true,
      tag: "UNIT 2 · 3D KARYOTYPE EXPLORER",
      title: "3D Chromosome Centromere Morphology (V-L-J-I) & Livestock 2n Numbers",
      memoryHook: "Shape Mnemonic <b>V-L-J-I</b>: Metacentric (<b>V</b>) · Submetacentric (<b>L</b>) · Acrocentric (<b>J</b> — ALL cattle/goat autosomes!) · Telocentric (<b>I</b>)!",
      controls: [
        { id: "species", type: "select", label: "Livestock / Poultry Species", value: "cattle", options: speciesOpts },
        { id: "morph", type: "toggle", label: "3D Centromere Type", value: "acrocentric", options: morphOpts }
      ],
      steps: [
        { label: "Cattle & Goat (2n=60)", note: "Both Cattle and Goat have 2n=60 with ALL 29 autosome pairs Acrocentric (J-shaped)!", apply: function (st) { st.params.species = "cattle"; st.params.morph = "acrocentric"; } },
        { label: "River (50) vs Swamp (48)", note: "Swamp buffalo (2n=48) differs from River buffalo (2n=50) by tandem fusion of chromosomes 4 & 9!", apply: function (st) { st.params.species = "rbuffalo"; st.params.morph = "submetacentric"; } },
        { label: "Chicken ZZ/ZW (2n=78)", note: "Both Dog and Chicken have 2n=78, but Chicken has macro+microchromosomes & heterogametic ZW females!", apply: function (st) { st.params.species = "chicken"; st.params.morph = "metacentric"; } }
      ],
      challenge: {
        q: "What are the diploid chromosome numbers (2n) of Cattle, River Buffalo, and Swamp Buffalo respectively?",
        options: [
          { label: "60, 50, and 48", correct: true, explain: "Cattle = 60, River Buffalo = 50, Swamp Buffalo = 48 (tandem fusion of chr 4 & 9)!" },
          { label: "60, 54, and 50", correct: false, explain: "2n = 54 is Sheep!" },
          { label: "64, 62, and 63", correct: false, explain: "Those are Horse (64), Donkey (62), and sterile Mule (63)!" }
        ]
      }
    },
    "u2-t04": {
      type: "mendelian_epistasis",
      tag: "UNIT 2 · MENDELIAN LAWS",
      title: "Live Punnett Square: Segregation (3:1), Test Cross (1:1) & Dihybrid (9:3:3:1)",
      memoryHook: "<b>3:1</b> = Monohybrid F₂ · <b>1:1</b> = Test Cross (reveals hidden carriers!) · <b>9:3:3:1</b> = Independent Assortment of 2 unlinked genes!",
      animated: false,
      controls: [
        { id: "cross", type: "toggle", label: "Mendelian Cross", value: "mono", options: [
          { value: "mono", label: "Monohybrid (3:1)" }, { value: "test", label: "Test Cross (1:1)" }, { value: "dihybrid", label: "Dihybrid (9:3:3:1)" }
        ]}
      ],
      steps: [
        { label: "Segregation (3:1)", note: "Polled heterozygotes (Pp × Pp) yield 3 Polled : 1 Horned (Genotypic 1 PP : 2 Pp : 1 pp).", apply: function (st) { st.params.cross = "mono"; } },
        { label: "Test Cross (1:1)", note: "Cross an unknown Polled bull (P_) with a Horned cow (pp): ANY horned calf proves the bull is a Pp carrier!", apply: function (st) { st.params.cross = "test"; } },
        { label: "Dihybrid (9:3:3:1)", note: "Two unlinked genes (Polled + Black) assort independently into 4 phenotypes (9:3:3:1) and 9 genotypes!", apply: function (st) { st.params.cross = "dihybrid"; } }
      ],
      challenge: {
        q: "To test whether a polled bull is homozygous (PP) or a carrier (Pp), you should mate him with:",
        options: [
          { label: "Homozygous recessive horned cows (pp) — Test Cross", correct: true, explain: "A Test Cross (× pp) gives 100% polled if PP, or 1:1 polled:horned if Pp!" },
          { label: "Homozygous polled cows (PP)", correct: false, explain: "PP cows mask the bull's recessive p allele — all calves look polled either way!" },
          { label: "Heterozygous cows (Pp)", correct: false, explain: "pp test cross gives 50% detection per calf vs only 25% with Pp!" }
        ]
      }
    },
    "u2-t05": {
      type: "mendelian_epistasis",
      tag: "UNIT 2 · MODIFIED MENDELIAN",
      title: "Incomplete Dominance (1:2:1), Codominance & Lethal Genes (2:1)",
      memoryHook: "<b>Andalusian Blue</b> (blended) & <b>Shorthorn Roan</b> (both red+white hairs) = <b>1:2:1</b> · <b>Dexter Bulldog Lethal</b> = <b>2:1 living!</b>",
      animated: false,
      controls: [
        { id: "cross", type: "toggle", label: "Modified Inheritance", value: "incomplete", options: [
          { value: "incomplete", label: "Andalusian Blue (1:2:1)" },
          { value: "codom", label: "Shorthorn Roan (1:2:1)" },
          { value: "lethal", label: "Dexter Bulldog Lethal (2:1)" }
        ]}
      ],
      steps: [
        { label: "Incomplete (Andalusian)", note: "Black (BB) × Splash White (bb) → intermediate Blue (Bb); F₂ phenotypic = genotypic = 1:2:1!", apply: function (st) { st.params.cross = "incomplete"; } },
        { label: "Codominance (Roan)", note: "Shorthorn Roan (CᴿCᵂ) expresses BOTH red hairs AND white hairs simultaneously without blending!", apply: function (st) { st.params.cross = "codom"; } },
        { label: "Lethal 2:1 (Dexter)", note: "1/4 homozygous DD dies in utero (Bulldog calf) → living offspring segregate 2 Dexter : 1 Normal Kerry!", apply: function (st) { st.params.cross = "lethal"; } }
      ],
      challenge: {
        q: "Mating two short-legged Dexter cattle (Dd × Dd) produces living calves in which phenotypic ratio?",
        options: [
          { label: "3 : 1", correct: false, explain: "1/4 (DD) dies in utero as a lethal Bulldog calf!" },
          { label: "2 : 1 (2 Dexter : 1 Normal Kerry)", correct: true, explain: "Removing the 1/4 dead DD homozygotes leaves 2 Dd : 1 dd living!" },
          { label: "1 : 2 : 1", correct: false, explain: "1:2:1 occurs when all 3 genotypes survive (Incomplete/Codominance)." }
        ]
      }
    },
    "u2-t06": {
      type: "mendelian_epistasis",
      tag: "UNIT 2 · EPISTASIS BUILDER",
      title: "Interactive Epistasis Ratio Lab (9:3:4 · 12:3:1 · 9:7 · 15:1 & Poultry Comb)",
      memoryHook: "All epistasis ratios are <b>9:3:3:1 folded together</b>: <b>9:3:4</b> (Labrador) · <b>12:3:1</b> (Dom. Mask) · <b>9:7</b> (Complementary) · <b>15:1</b> (Duplicate)!",
      animated: false,
      controls: [
        { id: "cross", type: "select", label: "Epistasis / Non-Allelic Interaction", value: "epi_rec", options: [
          { value: "epi_rec", label: "Recessive Epistasis 9:3:4 (Labrador Coat)" },
          { value: "epi_dom", label: "Dominant Epistasis 12:3:1" },
          { value: "epi_comp", label: "Complementary Genes 9:7" },
          { value: "epi_dup", label: "Duplicate Dominant 15:1" },
          { value: "comb", label: "Poultry Comb Shape 9:3:3:1 (Walnut/Rose/Pea/Single)" }
        ]}
      ],
      steps: [
        { label: "Labrador 9:3:4", note: "Homozygous recessive 'ee' blocks eumelanin in hair, folding 3+1 into 4 Yellow Labs (9 Black : 3 Choc : 4 Yellow)!", apply: function (st) { st.params.cross = "epi_rec"; } },
        { label: "Complementary 9:7", note: "Both dominant enzymes (C_ AND P_) are needed for pigment — missing either gives White (3+3+1 = 7)!", apply: function (st) { st.params.cross = "epi_comp"; } },
        { label: "Poultry Comb 9:3:3:1", note: "Bateson & Punnett (1905): Rose (R_pp) × Pea (rrP_) → Walnut (R_P_), and F₂ yields 9 Walnut : 3 Rose : 3 Pea : 1 Single!", apply: function (st) { st.params.cross = "comb"; } }
      ],
      challenge: {
        q: "Labrador Retriever coat color (9 Black : 3 Chocolate : 4 Yellow) is the textbook example of:",
        options: [
          { label: "Recessive Epistasis (9:3:4)", correct: true, explain: "Recessive 'ee' masks the B/b locus, merging 3 B_ee + 1 bbee into 4 Yellow!" },
          { label: "Dominant Epistasis (12:3:1)", correct: false, explain: "Dominant epistasis collapses 9 + 3 into 12." },
          { label: "Complementary Genes (9:7)", correct: false, explain: "Complementary genes collapse 3 + 3 + 1 into 7." }
        ]
      }
    },
    "u2-t07": {
      type: "u2_pleiotropy_penetrance",
      tag: "UNIT 2 · PLEIOTROPY & PENETRANCE",
      title: "4-Mode Phenotype Studio: Pleiotropy · Penetrance · Expressivity · Phenocopy",
      memoryHook: "<b>Pleiotropy</b> = 1 gene → 3 organs (White Deaf Cat) · <b>Penetrance</b> = % Yes/No · <b>Expressivity</b> = Severity · <b>Phenocopy</b> = Env mimic!",
      animated: false,
      controls: [
        { id: "mode", type: "toggle", label: "Genetic Concept", value: "pleiotropy", options: [
          { value: "pleiotropy", label: "Pleiotropy (1→3)" },
          { value: "penetrance", label: "Penetrance (%)" },
          { value: "expressivity", label: "Expressivity (Degree)" },
          { value: "phenocopy", label: "Phenocopy (Env)" }
        ]},
        { id: "penetrance", type: "slider", label: "Penetrance Level (%)", min: 10, max: 100, step: 10, value: 70, format: function (v) { return v + "%"; } }
      ],
      steps: [
        { label: "Pleiotropy (White Cat)", note: "One dominant W gene simultaneously causes White Coat + Blue Eyes + Inner-Ear Deafness!", apply: function (st) { st.params.mode = "pleiotropy"; } },
        { label: "Penetrance vs Expressivity", note: "Penetrance = HOW MANY carriers show it (Yes/No %); Expressivity = HOW SEVERELY each carrier shows it!", apply: function (st) { st.params.mode = "penetrance"; st.params.penetrance = 60; } },
        { label: "Phenocopy Trap", note: "Vitamin A deficiency mimics genetic blindness in calves — looks identical, but is NOT heritable!", apply: function (st) { st.params.mode = "phenocopy"; } }
      ],
      challenge: {
        q: "Ten cows carry the exact same dominant allele, yet only 7 show the trait while 3 look completely normal. This illustrates:",
        options: [
          { label: "Incomplete Penetrance (70%)", correct: true, explain: "Penetrance measures the % of carriers who express the phenotype at all (Yes/No)!" },
          { label: "Phenocopy", correct: false, explain: "Phenocopy is when a normal genotype mimics a mutant due to environment." },
          { label: "Pleiotropy", correct: false, explain: "Pleiotropy is one gene affecting multiple distinct organs." }
        ]
      }
    },
    "u2-t08": {
      type: "u2_multiple_alleles",
      tag: "UNIT 2 · MULTIPLE ALLELES & BLOOD GROUPS",
      title: "Rabbit Coat Dominance Ladder (C > cᶜʰ > cʰ > c) & Livestock Blood Groups (NI)",
      memoryHook: "Population holds <b>n alleles</b> (Cattle B-system >600!), each animal holds <b>MAX 2</b> → <b>n(n+1)/2</b> genotypes · Foal NI comes via <b>Colostrum!</b>",
      animated: false,
      controls: [
        { id: "mode", type: "toggle", label: "Lab Mode", value: "rabbit", options: [
          { value: "rabbit", label: "Rabbit 4-Allele Ladder" },
          { value: "blood", label: "Livestock Blood Groups & Foal NI" }
        ]},
        { id: "a1", type: "select", label: "Rabbit Allele 1", value: "ch", options: [
          { value: "C", label: "C (Agouti)" }, { value: "cch", label: "cᶜʰ (Chinchilla)" },
          { value: "ch", label: "cʰ (Himalayan)" }, { value: "c", label: "c (Albino)" }
        ]},
        { id: "a2", type: "select", label: "Rabbit Allele 2", value: "c", options: [
          { value: "C", label: "C (Agouti)" }, { value: "cch", label: "cᶜʰ (Chinchilla)" },
          { value: "ch", label: "cʰ (Himalayan)" }, { value: "c", label: "c (Albino)" }
        ]}
      ],
      steps: [
        { label: "Himalayan Heat-Sensitive", note: "cʰ/c produces white body with black cold extremities (ears, nose, paws <33°C)!", apply: function (st) { st.params.mode = "rabbit"; st.params.a1 = "ch"; st.params.a2 = "c"; } },
        { label: "Full Dominance (C)", note: "Switch Allele 1 to C — C dominates ALL lower alleles to paint Full Agouti!", apply: function (st) { st.params.mode = "rabbit"; st.params.a1 = "C"; st.params.a2 = "c"; } },
        { label: "Foal NI via Colostrum", note: "Switch to Blood Groups: Aa− mare sensitized against Aa+ stallion passes Anti-Aa IgG ONLY via colostrum → foal hemolysis!", apply: function (st) { st.params.mode = "blood"; } }
      ],
      challenge: {
        q: "If a blood group locus has 4 multiple alleles in a herd, how many distinct diploid genotypes are possible?",
        options: [
          { label: "8 genotypes", correct: false, explain: "Use n(n+1)/2, not 2n!" },
          { label: "10 genotypes", correct: true, explain: "n(n+1)/2 = 4(5)/2 = 10 (4 homozygotes + 6 heterozygotes)!" },
          { label: "16 genotypes", correct: false, explain: "4×4 counts heterozygotes twice (AB = BA)." }
        ]
      }
    },
    "u2-t09": {
      type: "u2_sex_determination",
      tag: "UNIT 2 · SEX DETERMINATION",
      title: "XX/XY vs ZZ/ZW, Calico Cat Barr Bodies & Bovine Freemartinism Lab",
      memoryHook: "<b>Mammals:</b> Male XY decides · <b>Poultry:</b> Female ZW decides! · <b>Barr Bodies = N_X − 1</b> · <b>Freemartin</b> = XX/XY sterile heifer twin!",
      hint: "In Calico mode, click any coat patch on the canvas to flip random X-inactivation!",
      animated: false,
      controls: [
        { id: "mode", type: "toggle", label: "Visual Scene", value: "xx_zz", options: [
          { value: "xx_zz", label: "XX/XY vs ZZ/ZW" },
          { value: "calico", label: "Calico Cat & Barr Body" },
          { value: "freemartin", label: "Bovine Freemartin Twins" }
        ]},
        { id: "karyo", type: "toggle", label: "Cat Karyotype (Calico Mode)", value: "XX", options: [
          { value: "XX", label: "XX ♀ (1 Barr)" }, { value: "XY", label: "XY ♂ (0 Barr)" }, { value: "XXY", label: "XXY ♂ (Calico Sterile!)" }
        ]}
      ],
      steps: [
        { label: "Mammal vs Poultry", note: "In cattle, the BULL (X vs Y sperm) determines sex; in chickens, the HEN (Z vs W egg) determines sex!", apply: function (st) { st.params.mode = "xx_zz"; } },
        { label: "Calico Mosaic (Lyon)", note: "Random inactivation of 1 X into a dark Barr Body makes XX females calico patchworks; rare calico males are XXY sterile!", apply: function (st) { st.params.mode = "calico"; st.params.karyo = "XX"; } },
        { label: "Bovine Freemartin", note: "Fused twin placentas send bull twin's AMH + XY blood cells into the heifer → 92% sterile XX/XY chimera!", apply: function (st) { st.params.mode = "freemartin"; } }
      ],
      challenge: {
        q: "How many Barr bodies are present in a somatic cell of a rare Calico Tomcat (Klinefelter XXY)?",
        options: [
          { label: "0 Barr bodies", correct: false, explain: "Normal XY males have 0 Barr bodies (1−1 = 0) and cannot be calico!" },
          { label: "1 Barr body", correct: true, explain: "Barr Bodies = N_X − 1 = 2 − 1 = 1 (creating both orange & black patches, though sterile)!" },
          { label: "2 Barr bodies", correct: false, explain: "2 Barr bodies occur in XXX metafemales (3 − 1 = 2)." }
        ]
      }
    },
    "u2-t10": {
      type: "u2_sex_traits",
      tag: "UNIT 2 · SEX-LINKED / INFLUENCED / LIMITED",
      title: "3-Tab Sex-Trait Comparator: Criss-Cross · Hormone Flip · Sex-Locked",
      memoryHook: "<b>Sex-Linked</b> = on X/Z (autosexing chicks!) · <b>Sex-Influenced</b> = Autosomal Hh flips by hormone (Sheep horns) · <b>Sex-Limited</b> = 1 sex only (Milk)!",
      animated: false,
      controls: [
        { id: "mode", type: "toggle", label: "Inheritance Type", value: "influenced", options: [
          { value: "linked", label: "Sex-Linked (Poultry Barred)" },
          { value: "influenced", label: "Sex-Influenced (Sheep Horns)" },
          { value: "limited", label: "Sex-Limited (Dairy Milk)" }
        ]},
        { id: "sex", type: "toggle", label: "Hormone Switch (Sex-Influenced)", value: "male", options: [
          { value: "male", label: "♂ Ram (Testosterone)" }, { value: "female", label: "♀ Ewe (Estrogen)" }
        ]}
      ],
      steps: [
        { label: "Sex-Linked Criss-Cross", note: "Barred Hen (ZᴮW) × Non-Barred Cock (ZᵇZᵇ) → Barred Sons + Solid Black Daughters (instant Day-1 sexing!)", apply: function (st) { st.params.mode = "linked"; } },
        { label: "Sex-Influenced Hh Flip", note: "Flip Ram ↔ Ewe: the EXACT SAME autosomal Hh genotype is HORNED in rams and POLLED in ewes!", apply: function (st) { st.params.mode = "influenced"; st.params.sex = "male"; } },
        { label: "Sex-Limited Milk", note: "Elite Sahiwal bulls carry high-milk autosomal genes with 0 L yield, unlocking them in their daughters!", apply: function (st) { st.params.mode = "limited"; } }
      ],
      challenge: {
        q: "Horns in Dorset × Suffolk sheep (where heterozygote Hh is horned in rams but polled in ewes) is an example of:",
        options: [
          { label: "Sex-Linked Inheritance", correct: false, explain: "The horn gene is on an AUTOSOME, not on the X or Y chromosome." },
          { label: "Sex-Influenced Inheritance", correct: true, explain: "Autosomal gene expressed in BOTH sexes whose dominance reverses in heterozygotes (Hh) due to sex hormones!" },
          { label: "Sex-Limited Inheritance", correct: false, explain: "Sex-limited traits (like milk yield) are expressed in ONLY ONE sex (even homozygotes)." }
        ]
      }
    },
    "u2-t11": {
      type: "u2_linkage_map",
      tag: "UNIT 2 · 3-POINT LINKAGE MAPPING",
      title: "Interactive 3-Point Chromosome Linkage Map & Interference Builder",
      memoryHook: "<b>Largest pair = Parental</b> · <b>Smallest pair = Double Crossovers (flips MIDDLE gene!)</b> · <b>1% RF = 1 cM</b> · <b>I = 1 − COC</b>!",
      animated: false,
      controls: [
        { id: "dAB", type: "slider", label: "Distance A — B (cM)", min: 4, max: 32, step: 2, value: 12, format: function (v) { return v + " cM"; } },
        { id: "dBC", type: "slider", label: "Distance B — C (cM)", min: 4, max: 32, step: 2, value: 18, format: function (v) { return v + " cM"; } },
        { id: "coc", type: "slider", label: "Coincidence (COC)", min: 0.1, max: 1.0, step: 0.1, value: 0.7, format: function (v) { return "COC = " + Number(v).toFixed(1); } },
        { id: "phase", type: "toggle", label: "Linkage Phase", value: "coupling", options: [
          { value: "coupling", label: "Coupling (ABC/abc)" }, { value: "repulsion", label: "Repulsion (AbC/aBc)" }
        ]}
      ],
      steps: [
        { label: "Tight Linkage (6 cM)", note: "Bring genes close together: Parental gametes dominate (>80%) and Double Crossovers nearly disappear!", apply: function (st) { st.params.dAB = 6; st.params.dBC = 8; st.params.coc = 0.5; } },
        { label: "Spot Middle Gene (DCO)", note: "Double Crossovers are ALWAYS the rarest class — compare Parental vs DCO to immediately spot the middle gene B!", apply: function (st) { st.params.dAB = 14; st.params.dBC = 20; st.params.coc = 0.7; } },
        { label: "Strong Interference", note: "Lower COC to 0.2 → Interference I = 1 − 0.2 = 80% (one crossover physically blocks a second nearby crossover!).", apply: function (st) { st.params.coc = 0.2; } }
      ],
      challenge: {
        q: "In a 3-point testcross, if Observed Double Crossovers = 12 and Expected Double Crossovers = 20, what is the Interference (I)?",
        options: [
          { label: "0.60 (60%)", correct: false, explain: "0.60 = 12/20 is the Coefficient of Coincidence (COC)!" },
          { label: "0.40 (40%)", correct: true, explain: "COC = 12/20 = 0.60 → Interference I = 1 − COC = 1 − 0.60 = 0.40 (40%)!" },
          { label: "0.80 (80%)", correct: false, explain: "Compute COC = Obs/Exp = 12/20 = 0.60, then subtract from 1." }
        ]
      }
    },
    "u2-t12": {
      type: "u2_codon_mutator",
      tag: "UNIT 2 · GENE MUTATIONS",
      title: "Live DNA → mRNA → Amino Acid Ribbon Mutator (Silent / Missense / Nonsense / Frameshift)",
      memoryHook: "<b>Silent</b> = same AA · <b>Missense</b> = 1 wrong AA (BLAD/Sickle) · <b>Nonsense</b> = STOP scissors (UAA/UAG/UGA) · <b>Frameshift</b> = total scramble!",
      animated: false,
      controls: [
        { id: "mutation", type: "toggle", label: "Mutation Type", value: "missense", options: [
          { value: "none", label: "Wild-Type" }, { value: "silent", label: "Silent" },
          { value: "missense", label: "Missense" }, { value: "nonsense", label: "Nonsense (STOP)" },
          { value: "frameshift", label: "Frameshift (+1)" }
        ]}
      ],
      steps: [
        { label: "Silent (Wobble Safe)", note: "3rd codon base swaps (GAG→GAA), yet both code for Glutamic acid — protein stays 100% intact!", apply: function (st) { st.params.mutation = "silent"; } },
        { label: "Nonsense (Premature STOP)", note: "One base change turns CAG (Gln) into UAG (STOP) — chopping off the rest of the protein!", apply: function (st) { st.params.mutation = "nonsense"; } },
        { label: "Frameshift Avalanche!", note: "Inserting just 1 base (+G) shifts every downstream 3-base window, scrambling every amino acid after it!", apply: function (st) { st.params.mutation = "frameshift"; } }
      ],
      challenge: {
        q: "A single point mutation converts an amino acid codon (CAG) into a premature termination codon (UAG). This is called a:",
        options: [
          { label: "Missense Mutation", correct: false, explain: "Missense replaces one amino acid with another (e.g., Glu → Val)." },
          { label: "Nonsense Mutation", correct: true, explain: "Nonsense creates a premature STOP codon (UAA, UAG, or UGA), truncating the polypeptide!" },
          { label: "Silent Mutation", correct: false, explain: "Silent leaves the amino acid completely unchanged." }
        ]
      }
    },
    "u2-t13": {
      type: "u2_aberrations_karyotype",
      defaultMode: "aberrations",
      tag: "UNIT 2 · CHROMOSOMAL ABERRATIONS",
      title: "Chromosome Surgery & Cattle Robertsonian 1/29 Centric Fusion Lab",
      memoryHook: "<b>Rob(1;29) in Cattle:</b> Acrocentric Chr 1 + Chr 29 fuse at centromere → <b>2n drops 60 → 59</b> → carrier looks normal but <b>−5–10% fertility!</b>",
      animated: false,
      controls: [
        { id: "aberration", type: "select", label: "Chromosomal Aberration", value: "robertsonian", options: [
          { value: "robertsonian", label: "Robertsonian 1/29 Translocation (Cattle 2n=59)" },
          { value: "deletion", label: "Deletion (Segment C Lost → Pseudodominance)" },
          { value: "duplication", label: "Duplication (Segment C Doubled → EDN3 Kadaknath)" },
          { value: "inversion", label: "Inversion (B-C-D Flipped → Crossover Suppressor)" },
          { value: "translocation", label: "Reciprocal Translocation (Quadrivalent '+')" },
          { value: "trisomy", label: "Numerical: Trisomy (2n + 1 Nondisjunction)" }
        ]}
      ],
      steps: [
        { label: "Cattle Rob(1;29) Fusion", note: "Two acrocentrics fuse into 1 giant submetacentric (2n=59); tiny p-arms lost → screened in all AI bulls!", apply: function (st) { st.params.aberration = "robertsonian"; } },
        { label: "Deletion → Pseudodominance", note: "Losing segment C unmasks recessive alleles on the intact homolog!", apply: function (st) { st.params.aberration = "deletion"; } },
        { label: "Inversion (Para vs Peri)", note: "Paracentric (no centromere) vs Pericentric (includes centromere) — suppresses recovered recombinants!", apply: function (st) { st.params.aberration = "inversion"; } }
      ],
      challenge: {
        q: "What happens to the diploid chromosome number (2n) of a bull carrying a heterozygous Robertsonian 1/29 translocation?",
        options: [
          { label: "Remains 2n = 60", correct: false, explain: "Two acrocentric chromosomes fused into ONE bi-armed chromosome!" },
          { label: "Drops to 2n = 59", correct: true, explain: "Chr 1 + Chr 29 fuse into 1 submetacentric chromosome → 2n = 59 with ~5–10% subfertility!" },
          { label: "Increases to 2n = 61", correct: false, explain: "2n = 61 is a numerical Trisomy (2n+1)." }
        ]
      }
    },
    "u2-t14": {
      type: "u2_aberrations_karyotype",
      defaultMode: "karyotype",
      tag: "UNIT 2 · CYTOGENETICS & BANDING",
      title: "5-Step Karyotyping Protocol & G / R / C / Q Chromosome Banding Bench",
      memoryHook: "3 Lab Magic Reagents: <b>PHA</b> (divide!) → <b>Colchicine</b> (freeze at Metaphase!) → <b>0.075M KCl</b> (swell & spread!) · <b>G-Band = AT dark</b>!",
      animated: false,
      controls: [
        { id: "banding", type: "toggle", label: "Chromosome Banding Filter", value: "G", options: [
          { value: "G", label: "G-Band (Giemsa)" }, { value: "R", label: "R-Band (Reverse)" },
          { value: "C", label: "C-Band (Centromere)" }, { value: "Q", label: "Q-Band (UV)" }
        ]}
      ],
      steps: [
        { label: "G-Banding (Standard)", note: "Trypsin + Giemsa stains AT-rich heterochromatin DARK and gene-rich GC regions LIGHT!", apply: function (st) { st.params.banding = "G"; } },
        { label: "R-Banding (Reverse!)", note: "Watch EVERY dark and light band flip! R-banding highlights GC-rich gene-dense regions!", apply: function (st) { st.params.banding = "R"; } },
        { label: "C-Banding (Centromere)", note: "Barium hydroxide clears everything except constitutive heterochromatin right at the CENTROMERE!", apply: function (st) { st.params.banding = "C"; } }
      ],
      challenge: {
        q: "Why is Colchicine added during blood lymphocyte culture for animal karyotyping?",
        options: [
          { label: "To stimulate T-lymphocytes to divide", correct: false, explain: "That is PHA (Phytohemagglutinin)!" },
          { label: "To arrest cell division at Metaphase (maximal chromosome condensation)", correct: true, explain: "Colchicine inhibits mitotic spindle microtubules, freezing chromosomes at crisp Metaphase!" },
          { label: "To burst red blood cells hypotonically", correct: false, explain: "Hypotonic 0.075M KCl swells the cells for chromosome spreading." }
        ]
      }
    },
    "u2-t15": {
      type: "u2_mtdna_central_dogma",
      defaultMode: "mtdna",
      tag: "UNIT 2 · EXTRA-CHROMOSOMAL / mtDNA",
      title: "Ovum vs Sperm Cytoplasm Transfer & Maternal Mitochondrial Inheritance",
      memoryHook: "<b>Sperm = Nucleus ONLY</b> · <b>Ovum = Nucleus + Circular mtDNA</b> → Affected ♀ passes to <b>100% kids</b>; Affected ♂ passes to <b>0%!</b>",
      animated: false,
      controls: [
        { id: "cross", type: "toggle", label: "Reciprocal Cross Test", value: "aff_mom", options: [
          { value: "aff_mom", label: "Affected Mother ♀ × Normal ♂" },
          { value: "aff_dad", label: "Normal Mother ♀ × Affected ♂" }
        ]}
      ],
      steps: [
        { label: "Affected Mother (100%!)", note: "Giant ovum supplies ALL cytoplasm & circular mtDNA → 100% of sons AND daughters inherit the trait!", apply: function (st) { st.params.cross = "aff_mom"; } },
        { label: "Affected Father (0%!)", note: "Flip the cross: sperm leaves its tail/mitochondria outside → 0% of offspring inherit the father's mtDNA!", apply: function (st) { st.params.cross = "aff_dad"; } }
      ],
      challenge: {
        q: "A bull carries a rare mitochondrial DNA (mtDNA) mutation and is mated to 100 normal cows. How many calves inherit his mtDNA mutation?",
        options: [
          { label: "0% (Zero calves)", correct: true, explain: "Mitochondrial inheritance is strictly MATERNAL — sperm contributes only nuclear DNA!" },
          { label: "50% (Only bull calves)", correct: false, explain: "Y-linked genes pass father→son; mtDNA is cytoplasmic and maternal only." },
          { label: "100% (All calves)", correct: false, explain: "100% transmission happens ONLY when the MOTHER is affected!" }
        ]
      }
    },
    "u2-t16": {
      type: "dna_molecular_3d",
      is3D: true,
      autoPlay: true,
      defaultMode: "helix",
      tag: "UNIT 2 · 3D NUCLEIC ACIDS",
      title: "3D Watson-Crick B-DNA Double Helix (A=T 2H · G≡C 3H · 10 bp/turn)",
      memoryHook: "B-DNA Numbers: <b>10 bp/turn · 3.4 nm pitch · 2.0 nm width · Antiparallel (5'→3' / 3'→5') · A=T (2H) & G≡C (3H)!</b>",
      controls: [
        { id: "mode", type: "toggle", label: "Molecular View", value: "helix", options: [
          { value: "helix", label: "B-DNA Double Helix" }, { value: "replication", label: "Unwound Fork" }
        ]}
      ],
      challenge: {
        q: "According to Chargaff's rule, if a double-stranded DNA sample contains 22% Adenine (A), what % is Guanine (G)?",
        options: [
          { label: "22%", correct: false, explain: "22% is Thymine (T = A)!" },
          { label: "28%", correct: true, explain: "A+T = 44%, leaving 56% for G+C → G = 56/2 = 28%!" },
          { label: "56%", correct: false, explain: "56% is G + C combined; divide by 2 for Guanine alone." }
        ]
      }
    },
    "u2-t17": {
      type: "u2_mtdna_central_dogma",
      defaultMode: "dogma",
      tag: "UNIT 2 · REPLICATION & CENTRAL DOGMA",
      title: "Semi-Conservative Replication Fork & Eukaryotic Central Dogma Splicing",
      memoryHook: "DNA Pol works <b>5'→3' ONLY</b> (Leading smooth · Lagging Okazaki + <b>Ligase</b>) · <b>EXons = EXpressed</b>, <b>INtrons = Cut INside nucleus!</b>",
      animated: false,
      controls: [
        { id: "sub", type: "toggle", label: "Molecular Process", value: "fork", options: [
          { value: "fork", label: "Replication Fork (Leading/Lagging)" },
          { value: "dogma", label: "Central Dogma & Intron Splicing" }
        ]}
      ],
      steps: [
        { label: "Leading vs Lagging Fork", note: "Helicase unzips; Leading strand slides continuously 5'→3' into the fork; Lagging builds Okazaki fragments sealed by DNA Ligase!", apply: function (st) { st.params.sub = "fork"; } },
        { label: "Exon Splicing & Translation", note: "Spliceosome cuts out Introns and stitches Exons → mature mRNA exits nucleus to the Ribosome!", apply: function (st) { st.params.sub = "dogma"; } }
      ],
      challenge: {
        q: "Which enzyme seals the nicks between Okazaki fragments on the lagging strand during DNA replication?",
        options: [
          { label: "DNA Helicase", correct: false, explain: "Helicase unwinds the double helix at the replication fork." },
          { label: "DNA Ligase", correct: true, explain: "DNA Ligase forms phosphodiester bonds to stitch Okazaki fragments into a continuous strand!" },
          { label: "RNA Primase", correct: false, explain: "Primase lays down short RNA primers to start synthesis." }
        ]
      }
    },
    "u2-t18": {
      type: "dna_molecular_3d",
      is3D: false,
      animated: false,
      defaultMode: "pcr",
      tag: "UNIT 2 · MOLECULAR TECHNIQUES",
      title: "PCR Exponential Amplification (2ⁿ) & Codominant RFLP Agarose Gel Lab",
      memoryHook: "<b>PCR</b> (Kary Mullis): <b>94°C Melt → 60°C Anneal → 72°C Taq Extend (2ⁿ)</b> · <b>RFLP</b> is Codominant (Heterozygote AB = 3 bands!)",
      controls: [
        { id: "cycles", type: "slider", label: "PCR Thermal Cycles (n)", min: 5, max: 30, step: 1, value: 20, format: function (v) { return v + " cycles"; } }
      ],
      steps: [
        { label: "10 Cycles (1,024 copies)", note: "Early cycles double DNA cleanly each round: 2¹⁰ = 1,024 copies.", apply: function (st) { st.params.cycles = 10; } },
        { label: "20 Cycles (1 Million!)", note: "Exponential explosion! 2²⁰ = 1,048,576 copies — visible as glowing bands on agarose gel!", apply: function (st) { st.params.cycles = 20; } },
        { label: "30 Cycles (1 Billion!)", note: "Standard diagnostic PCR (30 cycles = 1+ billion copies) used for BLAD/CVM/β-casein A1/A2 genotyping!", apply: function (st) { st.params.cycles = 30; } }
      ],
      challenge: {
        q: "On an RFLP agarose gel where allele A is uncut (1 band) and allele B is cut into 2 fragments, how many bands does heterozygote AB show?",
        options: [
          { label: "1 band", correct: false, explain: "1 band is homozygous uncut AA." },
          { label: "2 bands", correct: false, explain: "2 bands is homozygous cut BB." },
          { label: "3 bands (Codominant!)", correct: true, explain: "RFLP is codominant: AB shows 1 uncut band (from A) + 2 cut bands (from B) = 3 bands!" }
        ]
      }
    },
    "u2-t19": {
      type: "u2_gene_pool_hwe",
      tag: "UNIT 2 · POPULATION GENETICS",
      title: "Interactive 20-Cow Herd Gene Pool Counter & HWE Parabola Explorer",
      memoryHook: "Individual = <b>1 Fixed Genotype</b> · Population = <b>Dynamic Gene Pool (2N alleles)</b> · Heterozygotes <b>2pq NEVER exceed 50%!</b>",
      hint: "Click any cow on the left grid to change AA → Aa → aa and watch the Gene Pool & Parabola shift live!",
      animated: false,
      controls: [],
      challenge: {
        q: "In a random-mating herd under Hardy-Weinberg equilibrium, what is the MAXIMUM possible frequency of heterozygotes (2pq)?",
        options: [
          { label: "25% (0.25)", correct: false, explain: "25% happens when p=0.5 for homozygotes (p² and q²)." },
          { label: "50% (0.50) — when p = q = 0.5", correct: true, explain: "Look at the purple parabola peak: 2(0.5)(0.5) = 0.50 is the mathematical ceiling!" },
          { label: "100% (1.00)", correct: false, explain: "Random mating of heterozygotes always segregates 25% AA + 50% Aa + 25% aa." }
        ]
      }
    },
    "u2-t20": {
      type: "u2_gene_pool_hwe",
      tag: "UNIT 2 · GENE & GENOTYPIC FREQ",
      title: "Hands-On Allele (p, q) & Genotypic (P, H, Q) Frequency Counter",
      memoryHook: "Count alleles directly from cows: <b>p = (2D + H) / 2N = P + ½H</b> — click cows to verify the formula live!",
      hint: "Click cows in the 20-cow herd to test how changing genotypes alters p, q, and the HWE parabola!",
      animated: false,
      controls: [],
      challenge: {
        q: "In a herd of 100 cattle with 36 AA, 48 Aa, and 16 aa, what is the allele frequency p of allele A?",
        options: [
          { label: "p = 0.36", correct: false, explain: "0.36 is the genotype frequency P (AA), not allele frequency p!" },
          { label: "p = 0.60", correct: true, explain: "p = P + ½H = 0.36 + ½(0.48) = 0.36 + 0.24 = 0.60!" },
          { label: "p = 0.84", correct: false, explain: "Each Aa heterozygote carries only ONE A allele, so add ½H, not full H." }
        ]
      }
    },
    "u2-t21": {
      type: "hardy_weinberg",
      tag: "UNIT 2 · HARDY-WEINBERG LAW",
      title: "Hardy-Weinberg Equilibrium (p² + 2pq + q² = 1) Multi-Generation Lab",
      memoryHook: "No Selection, Migration, Mutation, or Drift + Random Mating → <b>p, q, p², 2pq, q² stay FLAT FOREVER after just 1 generation!</b>",
      animated: false,
      controls: [
        { id: "p0", type: "slider", label: "Initial p", min: 0.05, max: 0.95, step: 0.05, value: 0.50, format: function (v) { return "p = " + Number(v).toFixed(2); } },
        { id: "s", type: "slider", label: "Selection Against aa (s)", min: 0, max: 0.8, step: 0.05, value: 0, format: function (v) { return "s = " + Number(v).toFixed(2); } }
      ],
      steps: [
        { label: "Perfect HWE (Flat!)", note: "With s = 0 in a large random-mating herd, all 4 lines remain strictly horizontal across 40 generations!", apply: function (st) { st.params.p0 = 0.50; st.params.s = 0; } },
        { label: "Break HWE with Selection!", note: "Turn on s = 0.50 against recessive aa: watch q² plummet fast at first, then STALL as 'a' hides inside Aa carriers!", apply: function (st) { st.params.p0 = 0.50; st.params.s = 0.50; } }
      ],
      challenge: {
        q: "How many generations of random mating does an autosomal locus need to reach Hardy-Weinberg Equilibrium?",
        options: [
          { label: "Just 1 generation!", correct: true, explain: "A single generation of random mating establishes p² : 2pq : q² for autosomal loci (sex-linked oscillates gradually)!" },
          { label: "10 generations", correct: false, explain: "Only 1 generation is needed for autosomal loci!" },
          { label: "50 generations", correct: false, explain: "No — 1 generation of random mating immediately hits p² + 2pq + q² = 1!" }
        ]
      }
    },
    "u2-t22": {
      type: "hardy_weinberg",
      tag: "UNIT 2 · FORCES CHANGING GENE FREQ",
      title: "4 Evolutionary Forces: Selection (s) · Migration (m) · Mutation (μ) · Drift (Nₑ)",
      memoryHook: "<b>Systematic (Directional):</b> Selection, Migration, Mutation · <b>Dispersive (Random):</b> Genetic Drift in small Nₑ herds!",
      animated: false,
      controls: [
        { id: "p0", type: "slider", label: "Initial p", min: 0.1, max: 0.9, step: 0.05, value: 0.6, format: function (v) { return Number(v).toFixed(2); } },
        { id: "selMode", type: "toggle", label: "Selection Type", value: "rec", options: [
          { value: "rec", label: "Against aa" }, { value: "dom", label: "Against A_" }, { value: "het", label: "Heterozygote Adv." }
        ]},
        { id: "s", type: "slider", label: "Selection Intensity (s)", min: 0, max: 0.8, step: 0.05, value: 0.3, format: function (v) { return "s = " + Number(v).toFixed(2); } },
        { id: "m", type: "slider", label: "Migration Rate (m)", min: 0, max: 0.25, step: 0.01, value: 0.0, format: function (v) { return "m = " + Number(v).toFixed(2); } },
        { id: "mu", type: "slider", label: "Mutation Rate (μ)", min: 0, max: 0.05, step: 0.005, value: 0.0, format: function (v) { return "μ = " + Number(v).toFixed(3); } },
        { id: "ne", type: "slider", label: "Effective Herd Size (Nₑ)", min: 15, max: 500, step: 15, value: 50, format: function (v) { return "Nₑ = " + v; } }
      ],
      steps: [
        { label: "Recessive Hides in Aa!", note: "Selection against aa slows drastically at low q because almost all 'a' alleles hide silently inside healthy Aa carriers!", apply: function (st) { st.params.selMode = "rec"; st.params.s = 0.5; st.params.m = 0; st.params.mu = 0; st.params.ne = 500; } },
        { label: "Overdominance Balance", note: "Heterozygote Advantage (Aa fittest) locks BOTH alleles into a stable balanced polymorphism!", apply: function (st) { st.params.selMode = "het"; st.params.s = 0.5; st.params.ne = 500; } },
        { label: "Small Nₑ Genetic Drift!", note: "Drop Nₑ to 15 — watch the 3 jagged amber drift trajectories bounce wildly toward 0 or 1 by pure sampling chance!", apply: function (st) { st.params.s = 0; st.params.ne = 15; } }
      ],
      challenge: {
        q: "Why is it nearly impossible to completely eliminate a rare deleterious recessive allele by phenotypic culling alone?",
        options: [
          { label: "Most copies of the rare allele hide inside phenotypically normal Aa heterozygote carriers", correct: true, explain: "When q = 0.01, aa is 1 in 10,000, while Aa carriers are ~1 in 50 — only DNA testing catches them!" },
          { label: "Dominant alleles always mutate into recessives at 50% per generation", correct: false, explain: "Natural mutation rates are tiny (~10⁻⁵ to 10⁻⁶)." },
          { label: "Selection has zero effect on recessive homozygotes", correct: false, explain: "Selection removes aa effectively when q is high, then stalls when q gets tiny." }
        ]
      }
    },
    "u2-t23": {
      type: "quant_variance",
      defaultMode: "polygenic",
      tag: "UNIT 2 · POLYGENIC INHERITANCE",
      title: "Qualitative → Quantitative Transition: Polygenic Bell Curve Builder",
      memoryHook: "Slide Loci from <b>1 → 6</b> + add <b>Environment Blur</b>: discrete Mendelian steps melt into a smooth <b>Normal Bell Curve!</b>",
      animated: false,
      controls: [
        { id: "loci", type: "slider", label: "Number of Polygenic Loci (n)", min: 1, max: 6, step: 1, value: 3, format: function (v) { return v + " loci"; } },
        { id: "envBlur", type: "slider", label: "Environmental Variation Blur", min: 0, max: 1.0, step: 0.05, value: 0.45, format: function (v) { return Math.round(v * 100) + "%"; } }
      ],
      steps: [
        { label: "1 Gene (Mendelian 1:2:1)", note: "Single gene + zero environment = 3 sharp discrete Mendelian classes (Qualitative!).", apply: function (st) { st.params.loci = 1; st.params.envBlur = 0; } },
        { label: "5 Polygenes (11 Classes)", note: "With 5 additive loci (2n+1 = 11 classes), extreme ratio drops to 1/1024 and a bell shape emerges!", apply: function (st) { st.params.loci = 5; st.params.envBlur = 0.1; } },
        { label: "Add Env Blur → Continuous!", note: "Adding nutrition/climate blur merges bars into a continuous Normal distribution (Milk Yield, Weight)!", apply: function (st) { st.params.loci = 6; st.params.envBlur = 0.65; } }
      ],
      challenge: {
        q: "For a quantitative trait governed by n = 4 independent additive polygenic loci, how many distinct phenotypic classes appear in F₂?",
        options: [
          { label: "4 classes", correct: false, explain: "Formula is 2n + 1, not n!" },
          { label: "9 classes (2n + 1)", correct: true, explain: "0 to 8 additive '+' alleles → 2(4) + 1 = 9 phenotypic classes!" },
          { label: "16 classes", correct: false, explain: "4⁴ = 256 combinations, falling into 2n + 1 = 9 additive dose classes." }
        ]
      }
    },
    "u2-t24": {
      type: "u2_quant_bv_h2_r",
      defaultMode: "bv_scale",
      tag: "UNIT 2 · BREEDING VALUE & α",
      title: "Falconer's Quantitative Scale (−a, d, +a), Gene Substitution (α) & Breeding Value",
      memoryHook: "Slide allele frequency <b>p</b>: an animal's <b>Breeding Value (BV = 2qα)</b> changes with the herd's allele frequency — even though its DNA never changed!",
      animated: false,
      controls: [
        { id: "p", type: "slider", label: "Allele A Frequency (p)", min: 0.10, max: 0.90, step: 0.05, value: 0.60, format: function (v) { return "p = " + Number(v).toFixed(2); } },
        { id: "d", type: "slider", label: "Dominance Deviation (d)", min: 0, max: 12, step: 1, value: 6, format: function (v) { return "d = +" + v; } }
      ],
      steps: [
        { label: "Pure Additive (d = 0)", note: "When d = 0, α = a = 10 regardless of p — gene substitution is pure additive!", apply: function (st) { st.params.d = 0; st.params.p = 0.50; } },
        { label: "Rare Favorable Allele (p=0.2)", note: "When allele A is rare (p=0.2), an AA bull has HUGE Breeding Value (+21.8) compared to herd mean!", apply: function (st) { st.params.d = 6; st.params.p = 0.20; } },
        { label: "Nearly Fixed (p=0.85)", note: "When almost everyone already has A (p=0.85), the SAME AA bull's BV shrinks near zero (+1.7)!", apply: function (st) { st.params.d = 6; st.params.p = 0.85; } }
      ],
      challenge: {
        q: "If a = 10, d = 0 (no dominance), and p = 0.6, what is the Average Effect of Gene Substitution (α)?",
        options: [
          { label: "α = 10", correct: true, explain: "α = a + d(q − p) = 10 + 0(−0.2) = 10! Without dominance, α always equals a." },
          { label: "α = 6", correct: false, explain: "Check α = a + d(q − p): since d = 0, the second term disappears!" },
          { label: "α = 20", correct: false, explain: "20 is the full span from aa (−10) to AA (+10), i.e., 2a." }
        ]
      }
    },
    "u2-t25": {
      type: "quant_variance",
      defaultMode: "variance",
      tag: "UNIT 2 · VARIANCE PARTITIONING",
      title: "Phenotypic Variance Partitioner: V_P = V_A + V_D + V_I + V_Ep + V_Et",
      memoryHook: "ONLY <b>V_A (Additive)</b> passes reliably to offspring → <b>h² = V_A/V_P ≤ H² = V_G/V_P ≤ r = (V_G+V_Ep)/V_P</b>!",
      animated: false,
      controls: [
        { id: "va", type: "slider", label: "Additive (V_A)", min: 5, max: 60, step: 5, value: 30, format: function (v) { return String(v); } },
        { id: "vd", type: "slider", label: "Dominance (V_D)", min: 0, max: 35, step: 5, value: 15, format: function (v) { return String(v); } },
        { id: "vi", type: "slider", label: "Epistatic (V_I)", min: 0, max: 25, step: 5, value: 5, format: function (v) { return String(v); } },
        { id: "vep", type: "slider", label: "Permanent Env (V_Ep)", min: 0, max: 35, step: 5, value: 15, format: function (v) { return String(v); } }
      ],
      challenge: {
        q: "Which genetic variance component is faithfully transmitted from parent to offspring and drives response to selection?",
        options: [
          { label: "Additive Genetic Variance (V_A)", correct: true, explain: "Alleles (not allele pairs) pass through gametes — so only V_A builds narrow-sense h² and selection response!" },
          { label: "Dominance Variance (V_D)", correct: false, explain: "Gene pairs break up at meiosis — V_D creates heterosis in crossbreeding, not additive selection gain." },
          { label: "Temporary Environmental Variance (V_Et)", correct: false, explain: "V_Et is non-genetic noise (weather, feed fluctuations)." }
        ]
      }
    },
    "u2-t26": {
      type: "quant_variance",
      defaultMode: "gxe",
      tag: "UNIT 2 · G × E INTERACTION",
      title: "Genotype × Environment (G × E) Rank-Flip Plot: Holstein vs Sahiwal",
      memoryHook: "<b>Parallel Lines = Zero G×E</b> · <b>Crossing Lines (X) = Crossover G×E Rank Reversal</b> (Holstein wins in Europe, Sahiwal wins in Indian heat!)",
      animated: false,
      controls: [
        { id: "gxe", type: "slider", label: "Tropical Heat/Disease Stress (G × E)", min: 0, max: 1.2, step: 0.05, value: 0.95, format: function (v) { return Math.round(v * 100) + "%"; } }
      ],
      steps: [
        { label: "Zero G×E (Parallel)", note: "Parallel lines: Holstein beats Sahiwal by the same margin everywhere (no rank change).", apply: function (st) { st.params.gxe = 0.0; } },
        { label: "Scale Interaction", note: "Lines converge without crossing — gap shrinks in the tropics, yet Holstein still ranks #1.", apply: function (st) { st.params.gxe = 0.45; } },
        { label: "Crossover Rank Flip!", note: "Lines CROSS! Under tropical heat & tick stress, Sahiwal outperforms Holstein — sires MUST be evaluated in the target climate!", apply: function (st) { st.params.gxe = 1.05; } }
      ],
      challenge: {
        q: "What does it mean when two breed performance lines CROSS each other across temperate vs tropical environments?",
        options: [
          { label: "Zero G × E interaction", correct: false, explain: "Zero G×E produces parallel lines." },
          { label: "Crossover (Re-ranking) G × E Interaction — the #1 breed reverses!", correct: true, explain: "Crossing lines mean a bull proven #1 in Europe may perform poorly in tropical India!" },
          { label: "Complete Dominance", correct: false, explain: "Dominance is an intralocus allele interaction, not Genotype × Environment." }
        ]
      }
    },
    "u2-t27": {
      type: "u2_quant_bv_h2_r",
      defaultMode: "h2_est",
      tag: "UNIT 2 · HERITABILITY ESTIMATION",
      title: "Parent-Offspring Regression (b_OP) & Half-Sib ANOVA (h² = 4t) Lab",
      memoryHook: "Mid-Parent slope = <b>1 × h²</b> · Single-Parent slope = <b>½ h² (multiply ×2!)</b> · Paternal Half-Sibs = <b>4 × t</b>!",
      animated: false,
      controls: [
        { id: "method", type: "toggle", label: "Regression Basis", value: "midparent", options: [
          { value: "midparent", label: "Offspring on Mid-Parent (b = h²)" },
          { value: "oneparent", label: "Offspring on Dam Only (b = ½ h²)" }
        ]},
        { id: "h2", type: "slider", label: "True Heritability (h²)", min: 0.05, max: 0.70, step: 0.05, value: 0.35, format: function (v) { return "h² = " + Number(v).toFixed(2); } }
      ],
      steps: [
        { label: "Low h² (Flat Cloud)", note: "At h² = 0.10, offspring barely follow parent yield — regression slope is nearly flat!", apply: function (st) { st.params.method = "midparent"; st.params.h2 = 0.10; } },
        { label: "High h² (Tight Slope)", note: "At h² = 0.60, offspring closely mirror mid-parent yield — slope b = 0.60 directly equals h²!", apply: function (st) { st.params.method = "midparent"; st.params.h2 = 0.60; } },
        { label: "Single Parent (×2 Rule)", note: "Regressing on Dam alone halves the slope (b = 0.30) because the dam passes only half the genes → multiply b × 2!", apply: function (st) { st.params.method = "oneparent"; st.params.h2 = 0.60; } }
      ],
      challenge: {
        q: "If the regression of daughter milk yield on dam milk yield is b = 0.14, what is the estimated heritability h²?",
        options: [
          { label: "0.14", correct: false, explain: "That would be for Mid-Parent regression; Dam is only ONE parent!" },
          { label: "0.28", correct: true, explain: "For single-parent regression, h² = 2 × b = 2 × 0.14 = 0.28!" },
          { label: "0.56", correct: false, explain: "Multiply by 4 for Paternal Half-Sib correlation (4t), not dam-daughter regression (2b)." }
        ]
      }
    },
    "u2-t28": {
      type: "u2_quant_bv_h2_r",
      defaultMode: "rep_lact",
      tag: "UNIT 2 · REPEATABILITY (r)",
      title: "Multi-Lactation Cow Consistency Tracker (Why r ≥ h² Always!)",
      memoryHook: "High <b>r</b> = smooth parallel cow tracks (1st lactation predicts lifetime!) · Low <b>r</b> = criss-crossing noise (wait for 2–3 records!)",
      animated: false,
      controls: [
        { id: "r", type: "slider", label: "Repeatability (r)", min: 0.10, max: 0.80, step: 0.05, value: 0.55, format: function (v) { return "r = " + Number(v).toFixed(2); } }
      ],
      steps: [
        { label: "High r (0.65 — Milk/Wool)", note: "Cow 1 stays #1 and Cow 3 stays #3 across all 5 lactations — culling on 1st record is reliable!", apply: function (st) { st.params.r = 0.65; } },
        { label: "Low r (0.15 — Litter/Calving)", note: "Temporary environment (V_Et) makes lines bounce wildly — never cull a cow on 1 unlucky record!", apply: function (st) { st.params.r = 0.15; } }
      ],
      challenge: {
        q: "Why is Repeatability (r) ALWAYS the upper limit of Narrow-Sense Heritability (h²)?",
        options: [
          { label: "Because r = (V_A + V_D + V_I + V_Ep) / V_P includes permanent environment V_Ep & non-additive variance on top of V_A", correct: true, explain: "Since V_D, V_I, and V_Ep are ≥ 0, r can never be smaller than h² = V_A / V_P!" },
          { label: "Because r is always equal to 1.0", correct: false, explain: "Repeatability lies between 0 and 1 (typically 0.1–0.6)." },
          { label: "Because h² includes temporary environment V_Et", correct: false, explain: "Neither h² nor r puts V_Et in the numerator." }
        ]
      }
    },
    "u2-t29": {
      type: "corr_regression",
      tag: "UNIT 2 · GENETIC CORRELATIONS",
      title: "Genetic & Phenotypic Correlation (r_G vs r_P) Between Economic Traits",
      memoryHook: "<b>Pleiotropy</b> (permanent) & <b>Linkage</b> (temporary) cause r_G — watch <b>Milk Yield vs Fat % (−0.45)</b> pull in opposite directions!",
      hint: "Slide r_G from −0.45 (Milk vs Fat %) to +0.85 (Body Weight vs Growth) or click to add cows!",
      interactiveCanvas: true,
      xLabel: "Trait 1: Milk Yield (kg)",
      yLabel: "Trait 2: Fat % (Negative r) or Protein Yield (Positive r)",
      controls: [
        { id: "r", type: "slider", label: "Genetic Correlation (r_G)", min: -0.90, max: 0.95, step: 0.05, value: -0.45, format: function (v) { return "r_G = " + Number(v).toFixed(2); } }
      ],
      steps: [
        { label: "Milk vs Fat % (−0.45)", note: "Unfavorable negative r_G: selecting solely for milk volume dilutes Fat %!", apply: function (st) { st.params.r = -0.45; } },
        { label: "Milk vs Protein (+0.85)", note: "Favorable positive r_G: higher milk yield pulls total protein yield UP automatically!", apply: function (st) { st.params.r = 0.85; } }
      ],
      challenge: {
        q: "What is the PRIMARY permanent biological cause of genetic correlation (r_G) between two traits?",
        options: [
          { label: "Pleiotropy (one gene influencing both traits simultaneously)", correct: true, explain: "Pleiotropy is permanent; linkage is only a temporary cause broken over generations by crossing-over!" },
          { label: "Random environmental weather", correct: false, explain: "Shared environment causes environmental correlation (r_E), not genetic correlation (r_G)." },
          { label: "Sample size", correct: false, explain: "Sample size affects estimation precision, not the biological cause." }
        ]
      }
    }
  });
})();
