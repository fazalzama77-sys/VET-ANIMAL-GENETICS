// Each tour pairs a learning question with observations in preset order.
// Practical lessons share a tour only when they use the same model and inputs.
(function () {
  "use strict";
  var labs = window.simRegistry;
  function guide(ids, simple, question, notes, settings) {
    ids.split(" ").forEach(function (id) {
      var lab = labs[id];
      lab.goal = simple[0];
      lab.studyQuestion = question;
      lab.steps = notes.map(function (note, i) {
        var preset = settings && settings[i];
        var apply = settings ? function (state) {
          if (typeof preset === "function") preset(state);
          else Object.assign(state.params, preset);
        } : lab.steps[i].apply;
        return { note: simple[i + 1], detail: note, apply: apply };
      });
    });
  }

  guide("u1-t01 p1-t01", [
    "Which calf weights are most common?",
    "Look at the three bars. Each bar counts calves in one weight group.",
    "Now there are five groups. The tallest bar shows the most common weights. We still have 24 calves."
  ], "How do we spot common calf weights?", [
    "Start with three groups. Each bar counts calves in one weight range.",
    "Now there are five narrower groups. Find the tallest bar to see which range contains the most calves. The total is still 24."
  ], [{bins:3}, {bins:5}]);
  guide("u1-t02", [
    "Where does a 24 kg calf go?",
    "Look at the first bar. It stops just before 24 kg, so our calf goes in the next bar.",
    "Now the first group says 20 to 23. Our calf still goes in the next group.",
    "We made more groups. Each one covers a smaller range of weights."
  ], "Which group gets a calf weighing 24 kg?", [
    "The first group stops just before 24 kg. A 24 kg calf goes in the second group.",
    "For whole kilograms, 20–23 includes both ends. The same calves stay together.",
    "Six groups give narrower ranges. Compare their counts with the five groups you saw before."
  ]);
  guide("u1-t03", [
    "Will eight cows always give the same average?",
    "Look at the eight coloured circles. Their average is 16.81 litres.",
    "A new group gives 14.44 litres. The whole herd still averages 16.25 litres."
  ], "Can two samples give different averages?", [
    "The highlighted cows form one sample. Compare their average with the average for all 30 cows.",
    "A new sample of eight cows is selected. The sample average changes while the herd average stays fixed. Tap Draw New Random Sample to repeat."
  ], [function () {}, function (s) { s.custom.draws = [{idx:[0,3,7,12,16,21,25,28]}, {idx:[1,5,9,13,14,18,22,26]}, {idx:[2,6,10,15,19,23,27,29]}, {idx:[0,1,4,6,8,12,14,22]}]; }]);
  guide("u1-t04 p1-t02", [
    "How can a chart help us find the middle value?",
    "Find the tallest bar. It shows the group with the most records.",
    "Now a line joins the groups. Look for the highest point.",
    "This curve keeps a running count. Go halfway up, across to the curve, then down to find the middle value."
  ], "Which chart helps you find the median?", [
    "Read the height of each bar to count observations in a range.",
    "The line connects the group midpoints. Its peaks show where observations cluster.",
    "The rising curve adds up the counts. Start halfway up the total, trace across to the curve, then down to estimate the median."
  ], [{chart:"hist"}, {chart:"polygon"}, {chart:"ogive"}]);
  guide("u1-t05 p1-t03", [
    "Can one cow change the average?",
    "One cow gives 18 litres. The herd average is 14.4 litres.",
    "Now she gives 28 litres. The average rises to 15.4 litres.",
    "At 40 litres, the average rises to 16.6. The middle value stays at 14.5. One cow can pull the average up."
  ], "Can one cow change the herd average?", [
    "Find the mean and median markers. One cow gives 18 litres.",
    "That cow now gives 28 litres. Watch which marker moves farther.",
    "At 40 litres, the mean is pulled toward the extreme value. The median depends on the middle positions."
  ], [{outlier:18},{outlier:28},{outlier:40}]);
  guide("u1-t06 p1-t04", [
    "What if one cow gives much more milk?",
    "Find the squares. A bigger square means a milk yield farther from the average.",
    "Now one cow gives 38 litres. See the big square? That one record makes the herd look more varied."
  ], "Why does an extreme value increase the spread?", [
    "Look at the squares. Each area represents a squared distance from the mean.",
    "One yield is now 38 litres. The large square increases the variance and standard deviation."
  ], [{outlier:20},{outlier:38}]);
  guide("u1-t07", [
    "Can more cows give us a better estimate?",
    "Find the blue bar for 4 cows. A longer bar means more uncertainty about the average.",
    "Now we use 16 cows. The blue bar is half as long.",
    "With 100 cows the blue bar is shortest. Using more cows makes our estimate more precise."
  ], "How does a bigger sample improve precision?", [
    "Find the standard error of the mean (SEM) for four animals.",
    "With 16 animals and the same spread, the standard error is halved.",
    "With 100 animals, the standard error is one fifth of its original value. A smaller error means a more precise average."
  ]);
  guide("u1-t08", [
    "What can a curve tell us?",
    "Look at the two sides. They match like a mirror image.",
    "Now the right side stretches out. A few large values pull the average to the right.",
    "Compare the ends of the curves. They tell us how common very large or very small values are."
  ], "How can distributions differ in shape?", [
    "Start with the symmetric curve. Its centre divides it into matching halves.",
    "Follow the longer right tail. It pulls the mean to the right of the median.",
    "Compare this curve with the reference. Kurtosis describes how much weight lies in the tails."
  ]);
  guide("u1-t09", [
    "When do we add chances and when do we multiply?",
    "The circles do not touch. Add their chances to find the chance of either event.",
    "The circles overlap. Count the shared part only once.",
    "Follow one path three times. For three independent half chances, multiply. Half of half of half is one in eight."
  ], "When should probabilities be added or multiplied?", [
    "These events cannot occur together. Add their probabilities to find the chance of either.",
    "The overlap appears in both circles. Subtract it once to avoid counting it twice.",
    "For three independent 50% outcomes in a row, multiply the chances. The result is one in eight."
  ]);
  guide("u1-t10", [
    "What are we counting?",
    "Here we have 12 tries. Count how many succeed.",
    "Now we count events during a fixed time. The way we count tells us which graph to use."
  ], "Which model fits the count?", [
    "The binomial model counts successes in a fixed number of trials. Here there are 12 trials.",
    "The Poisson model counts events in an interval. Its mean and variance have the same value."
  ]);
  guide("u1-t11 p1-t05", [
    "How much lies close to the average?",
    "Look between the two marks. About 68 out of 100 values fall here.",
    "Move the marks farther apart. Now about 95 out of 100 fit.",
    "Almost all the values fit now. Wider limits include more of the curve."
  ], "How much of a normal curve lies near the mean?", [
    "About 68% lies within one standard deviation of the mean.",
    "Move the boundaries to 1.96 standard deviations on either side. About 95% is now inside.",
    "At three standard deviations, about 99.7% is inside. Only the far tails remain outside."
  ], [{z:1},{z:1.96},{z:3}]);
  guide("u1-t12 p1-t06", [
    "Do the dots go up or down?",
    "Read from left to right. As one value rises, the other usually rises too.",
    "Now the dots slope down. A minus sign tells us the two values tend to move in opposite directions."
  ], "What does the sign of a correlation tell us?", [
    "The points rise from left to right. Larger values of one trait tend to go with larger values of the other.",
    "The points now slope down. Check the minus sign on the measured correlation."
  ], [{r:0.8},{r:-0.8}]);
  guide("u1-t13", [
    "Can a line help us guess a value?",
    "Pick a dot. The gap straight down or up to the line shows how far our guess missed.",
    "The dots are farther from the line now. Our guesses are less reliable."
  ], "How well does a line predict a value?", [
    "Pick a point. Its vertical distance from the line is the prediction error, called a residual.",
    "The points now scatter farther from the line. Predictions are less precise."
  ], [{r:0.91},{r:0.15}]);
  guide("u1-t14", [
    "Which animals do we pick?",
    "Take a few animals from every group.",
    "Now pick animals at regular gaps along the list.",
    "This time pick whole groups. The way we choose changes which animals we study."
  ], "Which animals enter a sample?", [
    "Stratified sampling takes animals from every group.",
    "Systematic sampling takes animals at regular intervals after a starting point.",
    "Cluster sampling selects whole groups. Check which sheds are included."
  ]);
  guide("u1-t15 p1-t07", [
    "Is this score unusual?",
    "Find the score of 1. It is inside the two limits.",
    "Now the score is 2.5. It passes the limit, so it counts as unusual in this test."
  ], "When does a Z score cross the cutoff?", [
    "A Z score of 1 lies inside the central region. There is insufficient evidence to reject the null hypothesis.",
    "At 2.5 the score crosses the 5% two-sided cutoff. This result is statistically significant at that level."
  ], [{stat:1},{stat:2.5}]);
  guide("u1-t16 p1-t08", [
    "Why compare the same animals twice?",
    "Here we compare two separate groups. Animals can differ even before the test.",
    "Now compare each animal with itself. This can make a small change easier to spot."
  ], "Why does pairing observations matter?", [
    "The unpaired test compares independent groups. Variation between animals contributes to the uncertainty.",
    "With matched observations, compare differences within pairs. This can remove variation between animals. Only use pairing when the records are actually matched."
  ], [{design:"unpaired"},{design:"paired"}]);
  guide("u1-t17 p1-t09", [
    "Do the two groups have similar case counts?",
    "Compare 8 cases with 28. There is a big gap.",
    "Now both groups have 18 cases. There is no gap.",
    "Now compare 12 with 22. A gap alone is not enough. The test checks how unusual it is."
  ], "How do case counts affect the chi-square test?", [
    "Compare the two groups. The gap between 8 and 28 cases produces a large test statistic here.",
    "With 18 cases in each equal-sized group, there is no observed difference.",
    "These counts are closer than in the first example. Yates’ correction also reduces the statistic."
  ], [{vaccSick:8,unvaccSick:28,yates:"off"},{vaccSick:18,unvaccSick:18,yates:"off"},{vaccSick:12,unvaccSick:22,yates:"on"}]);
  guide("u1-t18 u1-t19 p1-t10", [
    "Can we make a feeding trial fairer?",
    "Differences between animals can hide the effect of the feed.",
    "Compare similar animals together. Here the effect of the feed is easier to see."
  ], "Can grouping similar animals reveal a treatment effect?", [
    "In the completely randomised design, differences between blocks contribute to the error.",
    "The block design accounts for those differences separately. Compare the error and F ratio for the same treatment effect."
  ], [{design:"crd"},{design:"rbd"}]);
  guide("u1-t20", [
    "What if one number is much bigger?",
    "Find the biggest number. It can pull the average up.",
    "Put the numbers in order. Even a huge number takes just one place in the list."
  ], "Why use ranks when a value is extreme?", [
    "Find the largest measurement. Its size can strongly affect the average.",
    "Ranks replace measurements with positions. The largest value is simply last in ascending order."
  ]);
  guide("u1-t21", [
    "How do we find one cow’s records?",
    "Look for IVRI-101 in both lists. It is the same cow.",
    "Now find IVRI-102. Each cow’s number connects her records."
  ], "How does an animal ID connect records?", [
    "Find IVRI-101 in the animal list and look for the same ID in the linked records.",
    "Switch to IVRI-102. The matching ID tells you which records belong to this cow."
  ], [{cow:"IVRI-101"},{cow:"IVRI-102"}]);
  guide("u1-t22 p1-t11", [
    "What can a spreadsheet tell us?",
    "AVERAGE tells us the usual amount of milk in this group.",
    "STDEV.S tells us how spread out the milk amounts are. Same numbers, different question."
  ], "Which spreadsheet formula answers your question?", [
    "AVERAGE gives the mean of the selected values.",
    "STDEV.S describes how widely the sample values vary. Tap a blue input cell to see the calculation update."
  ], [{formula:"AVERAGE"},{formula:"STDEV.S"}]);
  guide("u2-t01", [
    "What can parents pass to their young?",
    "In the mouse example, a change to a parent’s body did not appear in its young.",
    "Mendel counted the young and saw patterns in their features.",
    "Chromosomes carry genes. Following them helps explain those family patterns."
  ], "How did scientists explain inheritance?", [
    "Start with Weismann’s mice. A change to the body was not passed on to the offspring.",
    "Mendel counted offspring and found predictable patterns in how traits reappeared.",
    "Chromosome theory connected those patterns to the movement of chromosomes during cell division."
  ]);
  guide("u2-t02", [
    "How do parents pass on a mix of genes?",
    "Find the matching chromosomes. These bundles of DNA line up in pairs.",
    "Look for the swapped colours. The pair has traded small pieces of DNA.",
    "Look at the egg. It gets most of the cell’s contents and a new mix of genes."
  ], "What happens during meiosis?", [
    "Find the matching chromosomes. They pair during zygotene.",
    "During pachytene, paired chromosomes can exchange corresponding segments. Follow the colours.",
    "Compare the products. Egg formation concentrates most of the cell contents in one egg."
  ]);
  guide("u2-t03", [
    "Do all animals have the same number of chromosomes?",
    "A chromosome is a bundle of DNA. A typical cow body cell has 60.",
    "A river buffalo has 50. That is 10 fewer.",
    "A chicken has 78. Different animals can have different counts."
  ], "Do all species have the same chromosome count?", [
    "Cattle have 60 chromosomes in a typical body cell. Drag to rotate the model.",
    "River buffalo have 50. Compare the number and shape of the chromosomes.",
    "Chickens have 78. Look for the many small chromosomes."
  ]);
  guide("u2-t04 p2-t01", [
    "How likely is a calf to have horns?",
    "Look at the taller bar. With these parents, about 3 in 4 calves are expected to have no horns.",
    "We changed one parent. The bars are equal now. Each calf has a 1 in 2 chance of horns.",
    "Now we also track coat colour. Two features give four possible groups. The bars show how likely each group is."
  ], "How do parent genotypes change the offspring ratio?", [
    "Compare the bars. With two heterozygous parents, the dominant trait is expected in three out of four offspring.",
    "One parent now has two recessive copies. The bars are equal. Half the offspring are expected to show the recessive trait.",
    "Track two independently inherited traits. Count the four groups to find the expected 9 to 3 to 3 to 1 ratio."
  ], [{cross:"mono"},{cross:"test"},{cross:"dihybrid"}]);
  guide("u2-t05 p2-t02", [
    "What can a young animal look like?",
    "Here the young can have a colour between the parents’ colours.",
    "Here both colours show side by side instead.",
    "In this example one gene pair cannot survive. Counting only survivors changes the expected mix."
  ], "Why can a cross give three visible outcomes?", [
    "With incomplete dominance, the heterozygote has an intermediate appearance.",
    "With codominance, both parental features are visible together. The expected counts still follow a 1 to 2 to 1 ratio.",
    "One genotype is lethal in this example. Counting only survivors changes the expected ratio to 2 to 1."
  ], [{cross:"incomplete"},{cross:"codom"},{cross:"lethal"}]);
  guide("u2-t06", [
    "Can one gene hide the effect of another?",
    "Look at the dog colours. One gene can hide the colour set by another.",
    "Here two genes must work together for a feature to show.",
    "Now look at the four comb shapes. The way genes work together changes what we see."
  ], "How can two genes shape one trait?", [
    "In this Labrador cross, one genotype masks the other gene. Several genotypes now give the same coat colour.",
    "Here both genes need a dominant copy for the trait to appear. Nine of sixteen expected outcomes meet that condition.",
    "Compare the comb shapes. Four distinct groups remain when each combination gives a different appearance."
  ]);
  guide("u2-t07", [
    "Does a gene always show its effect?",
    "Follow one gene in the cat picture. It can affect several features.",
    "Only 6 out of 10 show the feature here, even though all carry the gene version.",
    "Surroundings can also change appearance. Looking alike does not always mean having the same genes."
  ], "Why can the same gene have different visible effects?", [
    "Follow one gene to several traits. This is pleiotropy.",
    "Only 60% show the trait in this example. That fraction is penetrance. The degree of expression can also vary.",
    "An environmental effect can resemble a genetic trait. This look-alike is called a phenocopy."
  ]);
  guide("u2-t08", [
    "What can different versions of a gene do?",
    "Find the rabbit’s dark ears. Cooler body parts grow darker fur here.",
    "Now a different gene version gives colour across the coat.",
    "Look at the foal. Blood groups are inherited too, even though we cannot see them like coat colour."
  ], "How do different allele pairs affect appearance?", [
    "Notice the darker, cooler extremities in the Himalayan rabbit example.",
    "The full-colour allele now masks the recessive allele. Compare the coat with the first rabbit.",
    "In the blood group example, follow which factors the foal inherits and where the antibodies come from."
  ]);
  guide("u2-t09", [
    "Which chromosomes are different?",
    "Compare mammals and birds. In this example the male mammal has XY and the female bird has ZW.",
    "Look at the cat’s patches. Different X chromosomes are active in different patches.",
    "Follow the link between the twins. Sharing a blood supply can change how a calf develops."
  ], "How do sex chromosomes affect development?", [
    "Compare the different chromosome pairs. Males are XY in this mammal example and females are ZW in birds.",
    "In the calico cat, different cells use different X chromosomes. The patches show the result.",
    "Follow the connection between the cattle twins. A shared blood supply can affect development."
  ]);
  guide("u2-t10", [
    "Can a bull pass on milk traits?",
    "Follow the father’s X chromosome to his daughters.",
    "The same pair of genes can show up differently in males and females.",
    "Yes. A bull gives no milk, but he can pass on genes that affect his daughters’ milk yield."
  ], "How can sex change the way a trait appears?", [
    "Trace the X chromosome from a father to his daughters.",
    "Here the same genotype can look different in males and females. This is sex-influenced expression.",
    "Both sexes can pass on genes affecting milk yield, even though the trait is measured in lactating females."
  ]);
  guide("u2-t11", [
    "How do we find the order of genes?",
    "Look at A and B. Nearby genes tend to travel together.",
    "Follow A, B and C. B is between the other two.",
    "Now fewer double swaps happen than expected. The pattern of swaps gives clues about the gene map."
  ], "How do crossovers help map three genes?", [
    "The first two genes are close together. Few crossovers separate them.",
    "Compare the double crossover classes with the parental classes. The gene that switches relative position is in the middle.",
    "Fewer double crossovers occur than expected. The lower coincidence value means stronger interference."
  ]);
  guide("p2-t03", [
    "How far apart are the genes?",
    "A to B is 6 map units. B to C is 18. Together that makes 24.",
    "Now A to B is 20. The whole map grows to 38. Add the two gaps to get the total."
  ], "What changes when two genes are farther apart?", [
    "Read the distance from A to B, then from B to C. Add the intervals for the map length.",
    "Only the first interval grew. Check how the expected double crossover count changes."
  ], [{dAB:6},{dAB:20}]);
  guide("u2-t12", [
    "Does changing one DNA letter always matter?",
    "One letter changed. The protein still uses the same building block.",
    "This change adds a stop sign. The protein ends early.",
    "Now the letters fall into different groups of three. One change can affect many later instructions."
  ], "Does every sequence change alter the protein?", [
    "A silent change leaves the amino acid unchanged.",
    "A new stop signal ends the protein early.",
    "A frameshift changes how later letters are grouped into threes. Compare the amino acids after the change."
  ]);
  guide("u2-t13", [
    "What can happen to a bundle of DNA?",
    "Two chromosomes join. Count them as one now.",
    "Look for a missing piece. Some information is gone.",
    "Read the letters again. A piece has flipped around. DNA can change order without losing a piece."
  ], "How can a chromosome change shape?", [
    "Follow two chromosomes joining into one. The chromosome count falls.",
    "Find the missing segment. A deletion removes information.",
    "Read the letters in order. An inversion reverses a segment."
  ]);
  guide("u2-t14 p2-t04", [
    "How can stripes help us study chromosomes?",
    "Find a dark stripe and remember where it is.",
    "Check the same spot. Many dark and light stripes have switched places.",
    "Now the bands highlight the narrow joining region. Different views help us find different parts."
  ], "What do different chromosome bands reveal?", [
    "Use the dark and light G bands as landmarks.",
    "R bands reverse much of that pattern. Compare the same positions.",
    "C bands emphasise regions near the centromere."
  ], [{banding:"G"},{banding:"R"},{banding:"C"}]);
  guide("u2-t15", [
    "Who passes on this type of DNA?",
    "Follow the mother’s line. Her young receive DNA from tiny cell parts called mitochondria.",
    "Now only the father has the change. The young still get this DNA from their mother."
  ], "Which parent passes on mitochondrial DNA here?", [
    "Follow the mother’s mitochondrial DNA to her offspring in this simplified family.",
    "Now the father carries the variant. The offspring still receive their mitochondrial DNA from the mother."
  ]);
  guide("u2-t16", [
    "How do the two sides of DNA fit together?",
    "Look for the steps of a twisted ladder. Each step joins the two sides.",
    "The sides open like a zip. Each side can guide the making of a new partner."
  ], "How do two strands form a DNA molecule?", [
    "Drag to rotate the helix. Find the paired bases joining the two strands.",
    "At the fork the strands separate. Each can serve as a template for a new strand."
  ], [{mode:"helix"},{mode:"replication"}]);
  guide("u2-t17", [
    "How does a cell use DNA?",
    "Watch the two sides open. The cell can copy both sides.",
    "Now follow one message from DNA. The cell uses that message to build a protein."
  ], "How does copying DNA differ from reading a gene?", [
    "At the fork, one new DNA strand grows continuously and the other grows in fragments.",
    "Follow the gene’s message through RNA to the amino acid chain."
  ]);
  guide("u2-t18", [
    "How fast can one copy become a million?",
    "Double one copy 10 times. We get 1,024.",
    "After 20 perfect doublings, we have more than a million.",
    "After 30, we have over a billion. Doubling gets big quickly because every copy doubles."
  ], "What does repeated doubling do to the copy count?", [
    "Starting from one copy, ten ideal doublings give 1,024 copies.",
    "Ten more doublings bring the total above one million.",
    "After thirty ideal doublings the total exceeds one billion. Each round multiplies the previous total."
  ]);
  guide("u2-t19 u2-t20 p2-t05", [
    "How can 20 cows carry 40 copies of a gene?",
    "Each cow carries two letters. Count A twice for AA and once for Aa. There are 24 A letters out of 40.",
    "One AA became Aa. Now we have 23 A letters out of 40. Changing one cow changed the whole herd’s count."
  ], "How do 20 cows give us 40 allele copies?", [
    "Count two A copies for each AA cow, one for Aa and none for aa. Divide the total by 40 to find the frequency of A.",
    "One AA cow has changed to Aa. The frequency falls from 0.600 to 0.575. That removes one A out of 40, a drop of 2.5 percentage points. Tap any cow to try another change."
  ], [function () {}, function (s) { s.custom.herd = Array(6).fill(0).concat(Array(11).fill(1), Array(3).fill(2)); }]);
  guide("u2-t21", [
    "Will a gene stay equally common?",
    "Trace the flat line. The share of A stays the same in each generation.",
    "Now some animals leave more young. The share of A rises over time."
  ], "When does an allele frequency stay constant?", [
    "Follow the flat line. The model starts in equilibrium with no selection.",
    "Selection now acts against one genotype. Follow the line across generations to see the frequency shift."
  ]);
  guide("u2-t22", [
    "Why can a rare gene version stay around?",
    "Look for Aa. A cow can carry a hidden version and still pass it on.",
    "Here animals with both versions have an advantage. Both versions can stay in the group.",
    "Look at the different paths. In small groups, chance can change which version is common."
  ], "Why can an allele persist across generations?", [
    "A recessive allele can remain in carriers even when selection acts against recessive homozygotes.",
    "When heterozygotes have an advantage, both alleles can persist.",
    "In a small population, chance alone can send frequencies in different directions. Compare the paths."
  ]);
  guide("p2-t07", [
    "Can chance alone change a group?",
    "Look at the flat line. The share of A stays the same.",
    "Now some animals have more young. The line moves.",
    "Now the group is small. The lines go different ways even without an advantage. That is chance at work."
  ], "How can we separate selection from chance?", [
    "Start with a large population and no selection or migration. The line stays level.",
    "Turn on selection. The main line shifts across generations.",
    "Remove selection and reduce population size. The different paths show the effect of random drift."
  ], [{s:0,m:0,ne:500},{s:0.5,m:0,ne:500},{s:0,m:0,ne:60}]);
  guide("p2-t06", [
    "Do our animal counts match what we expected?",
    "The counts match exactly. The score for the difference is zero.",
    "Now fewer animals have Aa than expected. A bigger gap gives a bigger test score here."
  ], "Do the genotype counts fit equilibrium expectations?", [
    "Observed and expected counts match. Each contribution to chi-square is zero.",
    "There are now fewer heterozygotes than expected. Compare the larger chi-square value with the cutoff."
  ], [{stat:0},{stat:3}]);
  guide("u2-t23", [
    "Why do animals come in so many sizes?",
    "One gene gives three clear groups here.",
    "Five genes give many more combinations.",
    "Food and other surroundings also matter. The groups overlap, so we see a smooth range of sizes."
  ], "Why do some traits vary continuously?", [
    "With one gene, three genotype groups are easy to distinguish.",
    "Five genes produce more possible combinations and more groups.",
    "Environmental variation makes the groups overlap. Separate peaks become harder to see."
  ]);
  guide("u2-t24 p2-t08", [
    "Does a gene have the same effect in every herd?",
    "Look for Aa. Its value is halfway between AA and aa here.",
    "A is now rare. Look at the number for replacing one letter with A.",
    "Now A is common. The number changed. The average effect depends on the other genes in the herd."
  ], "Why does allele frequency matter for breeding value?", [
    "With no dominance, the heterozygote is halfway between the two homozygotes.",
    "Now A is rare and dominance is present. Find the average effect of replacing one allele.",
    "A is now common. Compare the average effect with the previous value while dominance stays the same."
  ], [{p:0.5,d:0},{p:0.2,d:6},{p:0.85,d:6}]);
  guide("u2-t25", [
    "How much of the difference can be passed on?",
    "Find the part marked A. It shows effects of genes that add together.",
    "That part grew. It now explains more of the differences we see between animals."
  ], "How much variation comes from additive gene effects?", [
    "Find the additive part of the total variation. Its share is the narrow-sense heritability.",
    "Only the additive part grew. Compare its new share of the total with the first example."
  ], [{va:10},{va:50}]);
  guide("u2-t26", [
    "Does the same animal always come first?",
    "Follow the top line. It stays ahead by the same amount.",
    "Now the gap changes, but the same line stays ahead.",
    "The lines cross. A different animal can do better when the surroundings change."
  ], "Does the same animal rank first in every environment?", [
    "Parallel lines mean the performance gap stays constant.",
    "The gap changes, but the ranking stays the same.",
    "The lines cross. The better performer now depends on the environment."
  ]);
  guide("u2-t27", [
    "Do young animals perform like their parents?",
    "The line is almost flat. The parents’ average tells us little here.",
    "The line is steeper. The parents’ average is a better clue now.",
    "Now we use only one parent. Check which family records were used before comparing lines."
  ], "What can parents tell us about offspring performance?", [
    "The shallow line shows a weak relationship with the parents’ average.",
    "The steeper line shows a stronger relationship. Check the higher heritability.",
    "This comparison uses one parent. Under the model assumptions, double the slope to estimate heritability."
  ]);
  guide("u2-t28", [
    "Can one milk record predict the next?",
    "Here the same cow gives similar amounts each time. One record is a useful clue.",
    "Now the records vary more. We need more than one record to judge the cow fairly."
  ], "How useful is one record for predicting the next?", [
    "With high repeatability, records from the same animal tend to be more alike.",
    "With low repeatability, a single record says less about future performance."
  ]);
  guide("u2-t29", [
    "Do two features rise together?",
    "The dots slope down. One feature tends to drop as the other rises.",
    "Now the dots slope up. This pair of features tends to rise together."
  ], "Do both traits increase together?", [
    "The downward trend means that higher values of one trait tend to accompany lower values of the other.",
    "The upward trend shows two traits tending to increase together."
  ]);
  guide("u3-t01", [
    "How do farmers choose parents for the next generation?",
    "Look at the young. Their records give clues about their parents.",
    "Now compare records after allowing for differences in how the animals were raised.",
    "DNA can give clues earlier, before an animal has young of its own."
  ], "How has choosing breeding animals changed?", [
    "Start with offspring records. They give clues about a parent’s breeding value.",
    "Statistical evaluation combines information to compare animals more fairly.",
    "Genomic information can help estimate breeding value earlier in life."
  ]);
  guide("u3-t02", [
    "Which breed fits the job?",
    "Find a breed used for milk and one used for pulling loads.",
    "Now compare the milk features of buffalo breeds.",
    "Some birds are raised for eggs, others for meat. Choose a breed to match the job."
  ], "How does the production goal affect breed choice?", [
    "Compare cattle breeds by their listed uses, such as milk or draught work.",
    "Look at milk traits in the buffalo examples.",
    "Compare poultry breeds by their uses. The best fit depends on the production goal."
  ]);
  guide("u3-t03", [
    "Which features are easier to change by choosing parents?",
    "Find the short bar for the time between calves. Genes explain only a small part of the differences here.",
    "The milk yield bar is longer. Genes explain more of the differences.",
    "Look at egg weight. A longer bar means choosing parents by their own records can help more."
  ], "Which traits respond more readily to selection?", [
    "Find fertility on the chart. A short bar indicates low heritability.",
    "Compare milk yield with fertility. A larger share of the observed differences is additive genetic variation here.",
    "Find the longer bars. With other factors equal, higher heritability predicts a greater response to individual selection."
  ]);
  guide("u3-t04", [
    "How can a herd improve faster?",
    "Start with the top half of the herd as parents.",
    "Now pick only the top fifth. Their average is higher.",
    "Here we pick fewer parents and shorten the wait between generations. The expected gain each year grows."
  ], "How can a herd make more genetic gain per year?", [
    "Start by selecting the top half. Find the predicted annual gain.",
    "Only the top fifth now qualify. Their average is farther above the herd average.",
    "The top 5% are selected and generations are shorter. Both changes increase predicted annual gain here."
  ]);
  guide("p3-t01", [
    "What happens if we pick fewer animals?",
    "Pick the top half. Compare their average with the whole herd.",
    "Now pick the top tenth. Their average is farther above the herd average."
  ], "How does a stricter cutoff change the selected average?", [
    "The top half qualify. The gap between their mean and the herd mean is the selection differential.",
    "Only the top tenth qualify. The gap grows as the selected group becomes more exclusive."
  ], [{pSel:50},{pSel:10}]);
  guide("p3-t02", [
    "Can the same gain happen twice as fast?",
    "One generation takes six years. Divide its gain by six to find the gain each year.",
    "Now it takes three years. The same gain in half the time means twice as much each year."
  ], "Why compare gain per year with gain per generation?", [
    "With six years between generations, divide the gain per generation by six.",
    "The interval is now three years. The same gain per generation gives twice the annual gain."
  ], [{L:6},{L:3}]);
  guide("p3-t03", [
    "Which cow has the stronger record?",
    "Cow A has only one record. We are less sure what she will give next time.",
    "Now cow A has six records with the same average. We can give her own average more weight."
  ], "Why count records as well as milk yield?", [
    "A single record gives limited evidence. Compare cow A’s predicted yield with her recorded average.",
    "Cow A now has six records at the same average. Her prediction moves closer to her own average."
  ], [{nA:1},{nA:6}]);
  guide("u3-t05", [
    "Whose records should we use?",
    "A bull gives no milk. Check his daughters’ milk records.",
    "For a feature measured after slaughter, check records from relatives.",
    "For growth, the animal’s own weight can help. Use the records that fit the question."
  ], "Whose performance should we measure?", [
    "A bull has no milk record of his own. Look at his daughters’ records.",
    "For a trait measured after slaughter, relatives can provide information about the breeding candidate.",
    "For a highly heritable growth trait, an animal’s own performance can be informative."
  ]);
  guide("u3-t06", [
    "Can choosing one feature change another?",
    "The dots go up. Choosing more of one feature may also increase the other.",
    "Now the dots go down. Gaining one feature may mean losing some of the other.",
    "Here there is no clear slope. One feature tells us little about the other."
  ], "What happens to a second trait when we select for the first?", [
    "A positive genetic correlation suggests both traits tend to move together.",
    "A negative correlation suggests a trade-off between the traits.",
    "Near zero, there is little predictable linear change in the second trait."
  ]);
  guide("u3-t07 p3-t06", [
    "How do we pick animals when two things matter?",
    "Start with one feature. Find the animals past the line.",
    "Now each animal must pass two marks. Missing either one rules it out.",
    "Now we give one total score. A strong result in one feature can make up for a weaker one."
  ], "Which animals qualify when two traits matter?", [
    "Tandem selection focuses on one trait at a time. Find the animals beyond the first cutoff.",
    "Independent culling requires both minimums. Falling short on either trait excludes an animal.",
    "The index combines both traits. A strong result in one can offset a weaker result in the other."
  ], [{method:"tandem"},{method:"icl"},{method:"index"}]);
  guide("u3-t08", [
    "How can we choose pairs of animals?",
    "Start by checking if the animals are close relatives.",
    "Now pair animals with similar features.",
    "Now pair animals with different strengths. The pair we choose depends on our goal."
  ], "How can we choose pairs for mating?", [
    "First compare how closely related the parents are.",
    "Positive assortative mating pairs animals with similar trait values.",
    "Corrective mating pairs contrasting animals to offset a weakness."
  ]);
  guide("u3-t09 p3-t04", [
    "How closely related are the parents?",
    "Follow both family lines up. These parents are brother and sister.",
    "They share both parents. The young animal’s inbreeding score is 25% in this example.",
    "Now they share just one parent. The score falls to 12.5%. Fewer shared family paths give a lower score here."
  ], "How does a shared ancestor affect inbreeding?", [
    "Start at the two parents. Find the ancestors they share as full siblings.",
    "Trace each path through a common ancestor. Together the paths give 25% inbreeding for this offspring.",
    "Half siblings share one parent here. The offspring’s inbreeding coefficient falls to 12.5%."
  ], [{mating:"fullsib",traceStep:1},{mating:"fullsib",traceStep:2},{mating:"halfsib",traceStep:2}]);
  guide("u3-t10", [
    "What can happen when close relatives have young?",
    "Start with parents who are unrelated in this family tree.",
    "Now the parents are close relatives. Look for the drop in the predicted result.",
    "The drop is bigger here. Close relatives are more likely to pass on two copies of the same harmful gene version."
  ], "How does the model show inbreeding depression?", [
    "Use zero inbreeding as the starting performance.",
    "At 25% inbreeding, compare the predicted performance with the starting value.",
    "At 50% the predicted loss is larger. The size of the loss depends on the trait and population."
  ]);
  guide("u3-t11", [
    "What if we keep crossing with the same breed?",
    "After the first cross, half the family background comes from that breed.",
    "After three crosses, the expected share is 87.5%.",
    "After seven, it is over 99%. Each cross halves the share from the other breed."
  ], "How does repeated backcrossing change ancestry?", [
    "In the first generation, half the expected ancestry comes from the target breed.",
    "After three crosses, the target share is 87.5%. Each backcross halves the remaining share from the original breed.",
    "By the seventh cross, the expected share exceeds 99%."
  ]);
  guide("u3-t12", [
    "Does the cross do better than the parents’ average?",
    "The parents average 3,300 kg. The cross gives 3,800 kg. That is 500 kg more.",
    "Now both give 3,300 kg. There is no extra gain.",
    "The cross now gives 660 kg more. That is a 20% gain over the parents’ average."
  ], "How do we recognise hybrid advantage?", [
    "The two parents average 3,300. The cross scores 3,800, so it exceeds that average.",
    "The cross now equals the parental average. Heterosis is zero.",
    "The cross now scores 3,960. The extra 660 is 20% of the parental average."
  ]);
  guide("p3-t05", [
    "How much better did the cross do?",
    "The parents average 3,200 kg. The cross gives the same amount. There is no extra gain.",
    "Now the cross gives 3,700 kg. That is 500 kg more, or about 16% extra."
  ], "How do we calculate heterosis?", [
    "The two parent means average 3,200. The cross matches that value, so the advantage is zero.",
    "The cross now exceeds the average by 500. Divide 500 by 3,200 and multiply by 100 for about 15.6%."
  ], [{f1:3200},{f1:3700}]);
  guide("u3-t13", [
    "Which group are we trying to improve?",
    "Follow the arrows. One group stays the same while we choose better parents in the other.",
    "Now each group helps us test the other. Both groups can improve together."
  ], "Which population improves in each selection cycle?", [
    "Trace the arrows from the fixed tester. One population is selected for improvement.",
    "Now each population tests the other. Both can improve for performance in the cross."
  ]);
  guide("u3-t14", [
    "Which family paths add the most here?",
    "Look at the two thick boxes for fathers. Together they account for 68 out of 100 parts of the gain.",
    "The two mother paths add the other 32 parts. In this example, the father paths add more."
  ], "Which parents contribute most to gain in this example?", [
    "Read the two paths starting with sires. Their shares add up to 68% of the illustrated gain.",
    "The two dam paths account for the remaining 32%. These shares depend on the breeding programme."
  ], [{focus:"sires"},{focus:"dams"}]);
  guide("u3-t15", [
    "How can three breeds appear in one family tree?",
    "Follow the top two breeds to their daughter. She becomes the mother in the next cross.",
    "Now follow her and the third breed to the young pigs. They have all three breeds in their family tree."
  ], "How do three breeds contribute to a terminal cross?", [
    "Follow the first two breeds to the crossbred sow. She becomes the mother in the next cross.",
    "Follow the sow and the third breed to the market offspring. These offspring are the end of the breeding sequence."
  ], [{focus:"sow"},{focus:"market"}]);
  guide("u3-t16", [
    "Where do the chickens on a farm come from?",
    "Start at the top. Each family line is kept separate.",
    "Move down one level. This group produces more parent birds.",
    "Follow the arrows to the bottom. Four family lines come together in the farm birds."
  ], "Where do commercial poultry crosses come from?", [
    "Start with the separate pure lines at the top.",
    "The multiplier produces more breeding stock from selected lines.",
    "Follow the lines down to the commercial birds. Four lines contribute to the final cross."
  ]);
  guide("u3-t17", [
    "Does the highest milk average always tell us the best bull?",
    "Bull A comes first when we look only at his daughters’ milk amounts.",
    "Now we allow for differences between farms. Bull C comes first.",
    "More daughters give us more evidence. A fair comparison needs good records and similar conditions."
  ], "Can the highest daughter average be misleading?", [
    "Rank the sires by their daughters’ raw averages.",
    "Now compare the adjusted estimates. Accounting for environmental differences can change the ranking.",
    "With more daughters, each sire’s estimate has more evidence behind it. Check the accuracy."
  ]);
  guide("u3-t18", [
    "Can an animal join the top herd?",
    "Follow the arrows down. Animals from the lower group cannot enter the top herd here.",
    "Find the new arrow pointing up. Some of the best females can now join the top herd."
  ], "Can animals move into the top breeding herd?", [
    "In a closed nucleus, follow the downward arrows from the top herd.",
    "The open system adds an upward route. High-performing females from the base can enter the nucleus."
  ]);
  guide("u3-t19", [
    "Which breeds are in the family tree?",
    "Look at Frieswal. Five out of eight parts means 62.5%.",
    "Find the breeds that helped form Vrindavani.",
    "Look at Avikalin sheep. The different parts show how several breeds can form a new breed."
  ], "How can we read the ancestry of a composite breed?", [
    "Find the Frieswal fraction. Five eighths means 62.5% of its expected ancestry.",
    "Compare the contributing breeds listed for Vrindavani.",
    "Now look at Avikalin. Identify the sheep breeds that contributed to this cross."
  ]);
  guide("u3-t20", [
    "Why does the local weather matter?",
    "Start with the local animals. Check how well they handle heat.",
    "Now compare the score for production with the score for handling heat.",
    "In this example the heat score falls. A good choice depends on where the animal will live."
  ], "Why consider adaptation alongside production?", [
    "Start with the local population as a baseline.",
    "Compare the production and adaptation indicators at an intermediate ancestry level.",
    "At the higher level, look for a trade-off in this model. The outcome depends on local conditions."
  ]);
  guide("u3-t21", [
    "Which animal group needs the most help?",
    "Start with just 80 females that can have young. Losing a few families can matter a lot.",
    "Now there are 450. Look at how the warning changes.",
    "Now there are 2,400. A larger group can help protect variety, but we also need to count the males."
  ], "How does population size affect conservation priority?", [
    "Start with 80 breeding females. A small breeding group can lose diversity quickly.",
    "Compare the model’s risk indicator with 450 breeding females.",
    "At 2,400 females the model shows lower concern. A real assessment also needs male numbers and population trends."
  ]);
  guide("u3-t22", [
    "How can breeding tools help?",
    "Here one chosen male can have more young.",
    "Now a chosen female can have more young with help from other mothers.",
    "DNA can help us choose parents earlier. Some tools change the number of young, others save time."
  ], "Which part of breeding progress does each tool change?", [
    "Artificial insemination lets selected males contribute to more offspring.",
    "Embryo transfer can increase the number of offspring from selected females.",
    "Genomic evaluation can allow earlier selection. Look for a shorter generation interval."
  ]);
  guide("u3-t23", [
    "Can two animals handle an infection differently?",
    "One animal limits the germs. Another stays healthier even with the same number of germs.",
    "A DNA test asks a different question. It can find an animal carrying a hidden gene version."
  ], "How does resistance differ from tolerance?", [
    "Resistance limits infection. Tolerance limits the harm at a given infection level.",
    "Genetic testing addresses a different question. It can identify carriers that show no visible signs."
  ]);
  guide("u3-t24", [
    "How do we read a family tree?",
    "Start with one animal. Follow the lines to its parents, then its grandparents.",
    "A breed group tells us what animals have in common. A family tree tells us who their parents were."
  ], "What can we learn from a pedigree?", [
    "Start with one animal and trace its parents and grandparents.",
    "Breed groups describe shared characteristics. A pedigree records the particular animal’s ancestry."
  ]);
  guide("u3-t25", [
    "How are the dog and cat timelines different?",
    "Find day 5 on the dog’s timeline.",
    "Now find day 13. The stage has changed. The exact days vary between dogs.",
    "Look at the cat. Mating can cause an egg to be released. The two animals follow different patterns."
  ], "How do the dog and cat cycle examples differ?", [
    "Locate day five on the dog timeline and read the stage shown.",
    "Compare the later stage in this example. Timing varies between animals.",
    "Switch to the cat. The diagram shows how mating can trigger ovulation."
  ]);
  guide("u3-t26", [
    "Can we tell a male bird from a female by looking?",
    "Look just above the budgie’s beak. The colour can give us a clue.",
    "Now look at the lovebirds. Males and females can look alike.",
    "Look at the last bird. Knowing the kind of bird does not always tell us whether it is male or female."
  ], "Can appearance tell us a bird’s sex?", [
    "Look at the area above the budgerigar’s beak. Its colour can give a clue.",
    "Male and female lovebirds can look alike. Appearance alone may be unreliable.",
    "Read the final card. Identifying a species and checking whether it can be kept are separate questions."
  ]);
  guide("u3-t27", [
    "Can 100 animals come from just a few families?",
    "Start with 50 males and 50 females. The two groups are equal.",
    "There are still 100 animals, but only 6 males. Many young may share a father.",
    "Now there are just 2 males and 20 females. A few parents can pass on much of the group’s DNA."
  ], "Why can two groups of 100 have different genetic diversity?", [
    "With 50 males and 50 females, the model gives an effective size of 100.",
    "There are still 100 animals, but only six males. The effective size falls to about 23.",
    "With only two males and twenty females, the effective size falls below eight. Few parents contribute much of the next generation."
  ]);
  guide("u3-t28", [
    "How can we keep more family lines in a group?",
    "Look at the two groups. Animals cannot move between them.",
    "Now a path connects them. Mixing groups and choosing less related pairs can help keep more variety."
  ], "How can isolated groups retain genetic diversity?", [
    "The groups are isolated and pairs are random. Look at the projected loss of diversity.",
    "The corridor connects groups and mating now favours less related animals. Compare the new projection."
  ]);
})();
