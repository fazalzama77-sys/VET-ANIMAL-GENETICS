// Each tour pairs a learning question with observations in preset order.
// Practical lessons share a tour only when they use the same model and inputs.
(function () {
  "use strict";
  var labs = window.simRegistry;
  function guide(ids, question, notes, settings) {
    ids.split(" ").forEach(function (id) {
      var lab = labs[id];
      lab.goal = question;
      lab.steps = notes.map(function (note, i) {
        var preset = settings && settings[i];
        var apply = settings ? function (state) {
          if (typeof preset === "function") preset(state);
          else Object.assign(state.params, preset);
        } : lab.steps[i].apply;
        return { note: note, apply: apply };
      });
    });
  }

  guide("u1-t01 p1-t01", "How do we spot common calf weights?", [
    "Start with three groups. Each bar counts calves in one weight range.",
    "Now there are five narrower groups. Find the tallest bar to see which range contains the most calves. The total is still 24."
  ], [{bins:3}, {bins:5}]);
  guide("u1-t02", "Which group gets a calf weighing 24 kg?", [
    "The first group stops just before 24 kg. A 24 kg calf goes in the second group.",
    "For whole kilograms, 20–23 includes both ends. The same calves stay together.",
    "Six groups give narrower ranges. Compare their counts with the five groups you saw before."
  ]);
  guide("u1-t03", "Can two samples give different averages?", [
    "The highlighted cows form one sample. Compare their average with the average for all 30 cows.",
    "A new sample of eight cows is selected. The sample average changes while the herd average stays fixed. Tap Draw New Random Sample to repeat."
  ], [function () {}, function (s) { s.custom.draws = [{idx:[0,3,7,12,16,21,25,28]}, {idx:[1,5,9,13,14,18,22,26]}, {idx:[2,6,10,15,19,23,27,29]}, {idx:[0,1,4,6,8,12,14,22]}]; }]);
  guide("u1-t04 p1-t02", "Which chart helps you find the median?", [
    "Read the height of each bar to count observations in a range.",
    "The line connects the group midpoints. Its peaks show where observations cluster.",
    "The rising curve adds up the counts. Start halfway up the total, trace across to the curve, then down to estimate the median."
  ], [{chart:"hist"}, {chart:"polygon"}, {chart:"ogive"}]);
  guide("u1-t05 p1-t03", "Can one cow change the herd average?", [
    "Find the mean and median markers. One cow gives 18 litres.",
    "That cow now gives 28 litres. Watch which marker moves farther.",
    "At 40 litres, the mean is pulled toward the extreme value. The median depends on the middle positions."
  ], [{outlier:18},{outlier:28},{outlier:40}]);
  guide("u1-t06 p1-t04", "Why does an extreme value increase the spread?", [
    "Look at the squares. Each area represents a squared distance from the mean.",
    "One yield is now 38 litres. The large square increases the variance and standard deviation."
  ], [{outlier:20},{outlier:38}]);
  guide("u1-t07", "How does a bigger sample improve precision?", [
    "Find the standard error of the mean (SEM) for four animals.",
    "With 16 animals and the same spread, the standard error is halved.",
    "With 100 animals, the standard error is one fifth of its original value. A smaller error means a more precise average."
  ]);
  guide("u1-t08", "How can distributions differ in shape?", [
    "Start with the symmetric curve. Its centre divides it into matching halves.",
    "Follow the longer right tail. It pulls the mean to the right of the median.",
    "Compare this curve with the reference. Kurtosis describes how much weight lies in the tails."
  ]);
  guide("u1-t09", "When should probabilities be added or multiplied?", [
    "These events cannot occur together. Add their probabilities to find the chance of either.",
    "The overlap appears in both circles. Subtract it once to avoid counting it twice.",
    "For three independent 50% outcomes in a row, multiply the chances. The result is one in eight."
  ]);
  guide("u1-t10", "Which model fits the count?", [
    "The binomial model counts successes in a fixed number of trials. Here there are 12 trials.",
    "The Poisson model counts events in an interval. Its mean and variance have the same value."
  ]);
  guide("u1-t11 p1-t05", "How much of a normal curve lies near the mean?", [
    "About 68% lies within one standard deviation of the mean.",
    "Move the boundaries to 1.96 standard deviations on either side. About 95% is now inside.",
    "At three standard deviations, about 99.7% is inside. Only the far tails remain outside."
  ], [{z:1},{z:1.96},{z:3}]);
  guide("u1-t12 p1-t06", "What does the sign of a correlation tell us?", [
    "The points rise from left to right. Larger values of one trait tend to go with larger values of the other.",
    "The points now slope down. Check the minus sign on the measured correlation."
  ], [{r:0.8},{r:-0.8}]);
  guide("u1-t13", "How well does a line predict a value?", [
    "Pick a point. Its vertical distance from the line is the prediction error, called a residual.",
    "The points now scatter farther from the line. Predictions are less precise."
  ], [{r:0.91},{r:0.15}]);
  guide("u1-t14", "Which animals enter a sample?", [
    "Stratified sampling takes animals from every group.",
    "Systematic sampling takes animals at regular intervals after a starting point.",
    "Cluster sampling selects whole groups. Check which sheds are included."
  ]);
  guide("u1-t15 p1-t07", "When does a Z score cross the cutoff?", [
    "A Z score of 1 lies inside the central region. There is insufficient evidence to reject the null hypothesis.",
    "At 2.5 the score crosses the 5% two-sided cutoff. This result is statistically significant at that level."
  ], [{stat:1},{stat:2.5}]);
  guide("u1-t16 p1-t08", "Why does pairing observations matter?", [
    "The unpaired test compares independent groups. Variation between animals contributes to the uncertainty.",
    "With matched observations, compare differences within pairs. This can remove variation between animals. Only use pairing when the records are actually matched."
  ], [{design:"unpaired"},{design:"paired"}]);
  guide("u1-t17 p1-t09", "How do case counts affect the chi-square test?", [
    "Compare the two groups. The gap between 8 and 28 cases produces a large test statistic here.",
    "With 18 cases in each equal-sized group, there is no observed difference.",
    "These counts are closer than in the first example. Yates’ correction also reduces the statistic."
  ], [{vaccSick:8,unvaccSick:28,yates:"off"},{vaccSick:18,unvaccSick:18,yates:"off"},{vaccSick:12,unvaccSick:22,yates:"on"}]);
  guide("u1-t18 u1-t19 p1-t10", "Can grouping similar animals reveal a treatment effect?", [
    "In the completely randomised design, differences between blocks contribute to the error.",
    "The block design accounts for those differences separately. Compare the error and F ratio for the same treatment effect."
  ], [{design:"crd"},{design:"rbd"}]);
  guide("u1-t20", "Why use ranks when a value is extreme?", [
    "Find the largest measurement. Its size can strongly affect the average.",
    "Ranks replace measurements with positions. The largest value is simply last in ascending order."
  ]);
  guide("u1-t21", "How does an animal ID connect records?", [
    "Find IVRI-101 in the animal list and look for the same ID in the linked records.",
    "Switch to IVRI-102. The matching ID tells you which records belong to this cow."
  ], [{cow:"IVRI-101"},{cow:"IVRI-102"}]);
  guide("u1-t22 p1-t11", "Which spreadsheet formula answers your question?", [
    "AVERAGE gives the mean of the selected values.",
    "STDEV.S describes how widely the sample values vary. Tap a blue input cell to see the calculation update."
  ], [{formula:"AVERAGE"},{formula:"STDEV.S"}]);
  guide("u2-t01", "How did scientists explain inheritance?", [
    "Start with Weismann’s mice. A change to the body was not passed on to the offspring.",
    "Mendel counted offspring and found predictable patterns in how traits reappeared.",
    "Chromosome theory connected those patterns to the movement of chromosomes during cell division."
  ]);
  guide("u2-t02", "What happens during meiosis?", [
    "Find the matching chromosomes. They pair during zygotene.",
    "During pachytene, paired chromosomes can exchange corresponding segments. Follow the colours.",
    "Compare the products. Egg formation concentrates most of the cell contents in one egg."
  ]);
  guide("u2-t03", "Do all species have the same chromosome count?", [
    "Cattle have 60 chromosomes in a typical body cell. Drag to rotate the model.",
    "River buffalo have 50. Compare the number and shape of the chromosomes.",
    "Chickens have 78. Look for the many small chromosomes."
  ]);
  guide("u2-t04 p2-t01", "How do parent genotypes change the offspring ratio?", [
    "Compare the bars. With two heterozygous parents, the dominant trait is expected in three out of four offspring.",
    "One parent now has two recessive copies. The bars are equal. Half the offspring are expected to show the recessive trait.",
    "Track two independently inherited traits. Count the four groups to find the expected 9 to 3 to 3 to 1 ratio."
  ], [{cross:"mono"},{cross:"test"},{cross:"dihybrid"}]);
  guide("u2-t05 p2-t02", "Why can a cross give three visible outcomes?", [
    "With incomplete dominance, the heterozygote has an intermediate appearance.",
    "With codominance, both parental features are visible together. The expected counts still follow a 1 to 2 to 1 ratio.",
    "One genotype is lethal in this example. Counting only survivors changes the expected ratio to 2 to 1."
  ], [{cross:"incomplete"},{cross:"codom"},{cross:"lethal"}]);
  guide("u2-t06", "How can two genes shape one trait?", [
    "In this Labrador cross, one genotype masks the other gene. Several genotypes now give the same coat colour.",
    "Here both genes need a dominant copy for the trait to appear. Nine of sixteen expected outcomes meet that condition.",
    "Compare the comb shapes. Four distinct groups remain when each combination gives a different appearance."
  ]);
  guide("u2-t07", "Why can the same gene have different visible effects?", [
    "Follow one gene to several traits. This is pleiotropy.",
    "Only 60% show the trait in this example. That fraction is penetrance. The degree of expression can also vary.",
    "An environmental effect can resemble a genetic trait. This look-alike is called a phenocopy."
  ]);
  guide("u2-t08", "How do different allele pairs affect appearance?", [
    "Notice the darker, cooler extremities in the Himalayan rabbit example.",
    "The full-colour allele now masks the recessive allele. Compare the coat with the first rabbit.",
    "In the blood group example, follow which factors the foal inherits and where the antibodies come from."
  ]);
  guide("u2-t09", "How do sex chromosomes affect development?", [
    "Compare the different chromosome pairs. Males are XY in this mammal example and females are ZW in birds.",
    "In the calico cat, different cells use different X chromosomes. The patches show the result.",
    "Follow the connection between the cattle twins. A shared blood supply can affect development."
  ]);
  guide("u2-t10", "How can sex change the way a trait appears?", [
    "Trace the X chromosome from a father to his daughters.",
    "Here the same genotype can look different in males and females. This is sex-influenced expression.",
    "Both sexes can pass on genes affecting milk yield, even though the trait is measured in lactating females."
  ]);
  guide("u2-t11", "How do crossovers help map three genes?", [
    "The first two genes are close together. Few crossovers separate them.",
    "Compare the double crossover classes with the parental classes. The gene that switches relative position is in the middle.",
    "Fewer double crossovers occur than expected. The lower coincidence value means stronger interference."
  ]);
  guide("p2-t03", "What changes when two genes are farther apart?", [
    "Read the distance from A to B, then from B to C. Add the intervals for the map length.",
    "Only the first interval grew. Check how the expected double crossover count changes."
  ], [{dAB:6},{dAB:20}]);
  guide("u2-t12", "Does every sequence change alter the protein?", [
    "A silent change leaves the amino acid unchanged.",
    "A new stop signal ends the protein early.",
    "A frameshift changes how later letters are grouped into threes. Compare the amino acids after the change."
  ]);
  guide("u2-t13", "How can a chromosome change shape?", [
    "Follow two chromosomes joining into one. The chromosome count falls.",
    "Find the missing segment. A deletion removes information.",
    "Read the letters in order. An inversion reverses a segment."
  ]);
  guide("u2-t14 p2-t04", "What do different chromosome bands reveal?", [
    "Use the dark and light G bands as landmarks.",
    "R bands reverse much of that pattern. Compare the same positions.",
    "C bands emphasise regions near the centromere."
  ], [{banding:"G"},{banding:"R"},{banding:"C"}]);
  guide("u2-t15", "Which parent passes on mitochondrial DNA here?", [
    "Follow the mother’s mitochondrial DNA to her offspring in this simplified family.",
    "Now the father carries the variant. The offspring still receive their mitochondrial DNA from the mother."
  ]);
  guide("u2-t16", "How do two strands form a DNA molecule?", [
    "Drag to rotate the helix. Find the paired bases joining the two strands.",
    "At the fork the strands separate. Each can serve as a template for a new strand."
  ], [{mode:"helix"},{mode:"replication"}]);
  guide("u2-t17", "How does copying DNA differ from reading a gene?", [
    "At the fork, one new DNA strand grows continuously and the other grows in fragments.",
    "Follow the gene’s message through RNA to the amino acid chain."
  ]);
  guide("u2-t18", "What does repeated doubling do to the copy count?", [
    "Starting from one copy, ten ideal doublings give 1,024 copies.",
    "Ten more doublings bring the total above one million.",
    "After thirty ideal doublings the total exceeds one billion. Each round multiplies the previous total."
  ]);
  guide("u2-t19 u2-t20 p2-t05", "How do 20 cows give us 40 allele copies?", [
    "Count two A copies for each AA cow, one for Aa and none for aa. Divide the total by 40 to find the frequency of A.",
    "One AA cow has changed to Aa. The frequency falls from 0.600 to 0.575. That removes one A out of 40, a drop of 2.5 percentage points. Tap any cow to try another change."
  ], [function () {}, function (s) { s.custom.herd = Array(6).fill(0).concat(Array(11).fill(1), Array(3).fill(2)); }]);
  guide("u2-t21", "When does an allele frequency stay constant?", [
    "Follow the flat line. The model starts in equilibrium with no selection.",
    "Selection now acts against one genotype. Follow the line across generations to see the frequency shift."
  ]);
  guide("u2-t22", "Why can an allele persist across generations?", [
    "A recessive allele can remain in carriers even when selection acts against recessive homozygotes.",
    "When heterozygotes have an advantage, both alleles can persist.",
    "In a small population, chance alone can send frequencies in different directions. Compare the paths."
  ]);
  guide("p2-t07", "How can we separate selection from chance?", [
    "Start with a large population and no selection or migration. The line stays level.",
    "Turn on selection. The main line shifts across generations.",
    "Remove selection and reduce population size. The different paths show the effect of random drift."
  ], [{s:0,m:0,ne:500},{s:0.5,m:0,ne:500},{s:0,m:0,ne:60}]);
  guide("p2-t06", "Do the genotype counts fit equilibrium expectations?", [
    "Observed and expected counts match. Each contribution to chi-square is zero.",
    "There are now fewer heterozygotes than expected. Compare the larger chi-square value with the cutoff."
  ], [{stat:0},{stat:3}]);
  guide("u2-t23", "Why do some traits vary continuously?", [
    "With one gene, three genotype groups are easy to distinguish.",
    "Five genes produce more possible combinations and more groups.",
    "Environmental variation makes the groups overlap. Separate peaks become harder to see."
  ]);
  guide("u2-t24 p2-t08", "Why does allele frequency matter for breeding value?", [
    "With no dominance, the heterozygote is halfway between the two homozygotes.",
    "Now A is rare and dominance is present. Find the average effect of replacing one allele.",
    "A is now common. Compare the average effect with the previous value while dominance stays the same."
  ], [{p:0.5,d:0},{p:0.2,d:6},{p:0.85,d:6}]);
  guide("u2-t25", "How much variation comes from additive gene effects?", [
    "Find the additive part of the total variation. Its share is the narrow-sense heritability.",
    "Only the additive part grew. Compare its new share of the total with the first example."
  ], [{va:10},{va:50}]);
  guide("u2-t26", "Does the same animal rank first in every environment?", [
    "Parallel lines mean the performance gap stays constant.",
    "The gap changes, but the ranking stays the same.",
    "The lines cross. The better performer now depends on the environment."
  ]);
  guide("u2-t27", "What can parents tell us about offspring performance?", [
    "The shallow line shows a weak relationship with the parents’ average.",
    "The steeper line shows a stronger relationship. Check the higher heritability.",
    "This comparison uses one parent. Under the model assumptions, double the slope to estimate heritability."
  ]);
  guide("u2-t28", "How useful is one record for predicting the next?", [
    "With high repeatability, records from the same animal tend to be more alike.",
    "With low repeatability, a single record says less about future performance."
  ]);
  guide("u2-t29", "Do both traits increase together?", [
    "The downward trend means that higher values of one trait tend to accompany lower values of the other.",
    "The upward trend shows two traits tending to increase together."
  ]);
  guide("u3-t01", "How has choosing breeding animals changed?", [
    "Start with offspring records. They give clues about a parent’s breeding value.",
    "Statistical evaluation combines information to compare animals more fairly.",
    "Genomic information can help estimate breeding value earlier in life."
  ]);
  guide("u3-t02", "How does the production goal affect breed choice?", [
    "Compare cattle breeds by their listed uses, such as milk or draught work.",
    "Look at milk traits in the buffalo examples.",
    "Compare poultry breeds by their uses. The best fit depends on the production goal."
  ]);
  guide("u3-t03", "Which traits respond more readily to selection?", [
    "Find fertility on the chart. A short bar indicates low heritability.",
    "Compare milk yield with fertility. A larger share of the observed differences is additive genetic variation here.",
    "Find the longer bars. With other factors equal, higher heritability predicts a greater response to individual selection."
  ]);
  guide("u3-t04", "How can a herd make more genetic gain per year?", [
    "Start by selecting the top half. Find the predicted annual gain.",
    "Only the top fifth now qualify. Their average is farther above the herd average.",
    "The top 5% are selected and generations are shorter. Both changes increase predicted annual gain here."
  ]);
  guide("p3-t01", "How does a stricter cutoff change the selected average?", [
    "The top half qualify. The gap between their mean and the herd mean is the selection differential.",
    "Only the top tenth qualify. The gap grows as the selected group becomes more exclusive."
  ], [{pSel:50},{pSel:10}]);
  guide("p3-t02", "Why compare gain per year with gain per generation?", [
    "With six years between generations, divide the gain per generation by six.",
    "The interval is now three years. The same gain per generation gives twice the annual gain."
  ], [{L:6},{L:3}]);
  guide("p3-t03", "Why count records as well as milk yield?", [
    "A single record gives limited evidence. Compare cow A’s predicted yield with her recorded average.",
    "Cow A now has six records at the same average. Her prediction moves closer to her own average."
  ], [{nA:1},{nA:6}]);
  guide("u3-t05", "Whose performance should we measure?", [
    "A bull has no milk record of his own. Look at his daughters’ records.",
    "For a trait measured after slaughter, relatives can provide information about the breeding candidate.",
    "For a highly heritable growth trait, an animal’s own performance can be informative."
  ]);
  guide("u3-t06", "What happens to a second trait when we select for the first?", [
    "A positive genetic correlation suggests both traits tend to move together.",
    "A negative correlation suggests a trade-off between the traits.",
    "Near zero, there is little predictable linear change in the second trait."
  ]);
  guide("u3-t07 p3-t06", "Which animals qualify when two traits matter?", [
    "Tandem selection focuses on one trait at a time. Find the animals beyond the first cutoff.",
    "Independent culling requires both minimums. Falling short on either trait excludes an animal.",
    "The index combines both traits. A strong result in one can offset a weaker result in the other."
  ], [{method:"tandem"},{method:"icl"},{method:"index"}]);
  guide("u3-t08", "How can we choose pairs for mating?", [
    "First compare how closely related the parents are.",
    "Positive assortative mating pairs animals with similar trait values.",
    "Corrective mating pairs contrasting animals to offset a weakness."
  ]);
  guide("u3-t09 p3-t04", "How does a shared ancestor affect inbreeding?", [
    "Start at the two parents. Find the ancestors they share as full siblings.",
    "Trace each path through a common ancestor. Together the paths give 25% inbreeding for this offspring.",
    "Half siblings share one parent here. The offspring’s inbreeding coefficient falls to 12.5%."
  ], [{mating:"fullsib",traceStep:1},{mating:"fullsib",traceStep:2},{mating:"halfsib",traceStep:2}]);
  guide("u3-t10", "How does the model show inbreeding depression?", [
    "Use zero inbreeding as the starting performance.",
    "At 25% inbreeding, compare the predicted performance with the starting value.",
    "At 50% the predicted loss is larger. The size of the loss depends on the trait and population."
  ]);
  guide("u3-t11", "How does repeated backcrossing change ancestry?", [
    "In the first generation, half the expected ancestry comes from the target breed.",
    "After three crosses, the target share is 87.5%. Each backcross halves the remaining share from the original breed.",
    "By the seventh cross, the expected share exceeds 99%."
  ]);
  guide("u3-t12", "How do we recognise hybrid advantage?", [
    "The two parents average 3,300. The cross scores 3,800, so it exceeds that average.",
    "The cross now equals the parental average. Heterosis is zero.",
    "The cross now scores 3,960. The extra 660 is 20% of the parental average."
  ]);
  guide("p3-t05", "How do we calculate heterosis?", [
    "The two parent means average 3,200. The cross matches that value, so the advantage is zero.",
    "The cross now exceeds the average by 500. Divide 500 by 3,200 and multiply by 100 for about 15.6%."
  ], [{f1:3200},{f1:3700}]);
  guide("u3-t13", "Which population improves in each selection cycle?", [
    "Trace the arrows from the fixed tester. One population is selected for improvement.",
    "Now each population tests the other. Both can improve for performance in the cross."
  ]);
  guide("u3-t14", "Which parents contribute most to gain in this example?", [
    "Read the two paths starting with sires. Their shares add up to 68% of the illustrated gain.",
    "The two dam paths account for the remaining 32%. These shares depend on the breeding programme."
  ], [{focus:"sires"},{focus:"dams"}]);
  guide("u3-t15", "How do three breeds contribute to a terminal cross?", [
    "Follow the first two breeds to the crossbred sow. She becomes the mother in the next cross.",
    "Follow the sow and the third breed to the market offspring. These offspring are the end of the breeding sequence."
  ], [{focus:"sow"},{focus:"market"}]);
  guide("u3-t16", "Where do commercial poultry crosses come from?", [
    "Start with the separate pure lines at the top.",
    "The multiplier produces more breeding stock from selected lines.",
    "Follow the lines down to the commercial birds. Four lines contribute to the final cross."
  ]);
  guide("u3-t17", "Can the highest daughter average be misleading?", [
    "Rank the sires by their daughters’ raw averages.",
    "Now compare the adjusted estimates. Accounting for environmental differences can change the ranking.",
    "With more daughters, each sire’s estimate has more evidence behind it. Check the accuracy."
  ]);
  guide("u3-t18", "Can animals move into the top breeding herd?", [
    "In a closed nucleus, follow the downward arrows from the top herd.",
    "The open system adds an upward route. High-performing females from the base can enter the nucleus."
  ]);
  guide("u3-t19", "How can we read the ancestry of a composite breed?", [
    "Find the Frieswal fraction. Five eighths means 62.5% of its expected ancestry.",
    "Compare the contributing breeds listed for Vrindavani.",
    "Now look at Avikalin. Identify the sheep breeds that contributed to this cross."
  ]);
  guide("u3-t20", "Why consider adaptation alongside production?", [
    "Start with the local population as a baseline.",
    "Compare the production and adaptation indicators at an intermediate ancestry level.",
    "At the higher level, look for a trade-off in this model. The outcome depends on local conditions."
  ]);
  guide("u3-t21", "How does population size affect conservation priority?", [
    "Start with 80 breeding females. A small breeding group can lose diversity quickly.",
    "Compare the model’s risk indicator with 450 breeding females.",
    "At 2,400 females the model shows lower concern. A real assessment also needs male numbers and population trends."
  ]);
  guide("u3-t22", "Which part of breeding progress does each tool change?", [
    "Artificial insemination lets selected males contribute to more offspring.",
    "Embryo transfer can increase the number of offspring from selected females.",
    "Genomic evaluation can allow earlier selection. Look for a shorter generation interval."
  ]);
  guide("u3-t23", "How does resistance differ from tolerance?", [
    "Resistance limits infection. Tolerance limits the harm at a given infection level.",
    "Genetic testing addresses a different question. It can identify carriers that show no visible signs."
  ]);
  guide("u3-t24", "What can we learn from a pedigree?", [
    "Start with one animal and trace its parents and grandparents.",
    "Breed groups describe shared characteristics. A pedigree records the particular animal’s ancestry."
  ]);
  guide("u3-t25", "How do the dog and cat cycle examples differ?", [
    "Locate day five on the dog timeline and read the stage shown.",
    "Compare the later stage in this example. Timing varies between animals.",
    "Switch to the cat. The diagram shows how mating can trigger ovulation."
  ]);
  guide("u3-t26", "Can appearance tell us a bird’s sex?", [
    "Look at the area above the budgerigar’s beak. Its colour can give a clue.",
    "Male and female lovebirds can look alike. Appearance alone may be unreliable.",
    "Read the final card. Identifying a species and checking whether it can be kept are separate questions."
  ]);
  guide("u3-t27", "Why can two groups of 100 have different genetic diversity?", [
    "With 50 males and 50 females, the model gives an effective size of 100.",
    "There are still 100 animals, but only six males. The effective size falls to about 23.",
    "With only two males and twenty females, the effective size falls below eight. Few parents contribute much of the next generation."
  ]);
  guide("u3-t28", "How can isolated groups retain genetic diversity?", [
    "The groups are isolated and pairs are random. Look at the projected loss of diversity.",
    "The corridor connects groups and mating now favours less related animals. Compare the new projection."
  ]);
})();
