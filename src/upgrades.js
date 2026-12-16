// Upgrades written in the repo. Each one is copied into the database (fixups table) when the teacher
// opens the Upgrades tab, so adding a topic is: write its file, list it here, push.
// New upgrades start Off for every class (no row in upgrade_classes) until the teacher releases them.
import p2q21 from '../fixups/exam2-q21-polygons.json';
import p1q25 from '../fixups/exam1-q25-cuboids.json';
import p3q25 from '../fixups/exam3-q25-density.json';
import p3q27 from '../fixups/exam3-q27-reverse-percentages.json';
import p3q28 from '../fixups/exam3-q28-pythagoras-circumference.json';
import p3q29b from '../fixups/exam3-q29b-tree-diagrams.json';
import p2q23b from '../fixups/exam2-q23b-standard-form.json';
import p1q26 from '../fixups/exam1-q26-estimating.json';
import p1q23a from '../fixups/exam1-q23a-inverse-proportion.json';
import p3q23c from '../fixups/exam3-q23c-index-laws.json';
import p3q23b from '../fixups/exam3-q23b-index-laws.json';
import p3q20b from '../fixups/exam3-q20b-translation.json';
import p2q25 from '../fixups/exam2-q25-error-intervals.json';
import p2q15b from '../fixups/exam2-q15b-map-scales.json';
import p2q26 from '../fixups/exam2-q26-vectors.json';
import p2q27b from '../fixups/exam2-q27b-quadratic-graphs.json';
import p2q18b from '../fixups/exam2-q18b-venn.json';
import p1q24 from '../fixups/exam1-q24-factorising.json';
import p3q26a from '../fixups/exam3-q26a-volume-units.json';
import p3q13a from '../fixups/exam3-q13a-algebra-words.json';
import p1q3 from '../fixups/exam1-q3-quadrilaterals.json';
import p1q16 from '../fixups/exam1-q16-area-triangles.json';
import p3q19 from '../fixups/exam3-q19-angles-equations.json';
import p3q26b from '../fixups/exam3-q26b-speed-units.json';
import p3q15 from '../fixups/exam3-q15-currency.json';
import p2q13b from '../fixups/exam2-q13b-reflection.json';
import p1q19 from '../fixups/exam1-q19-multiply-decimals.json';
import p3q20a from '../fixups/exam3-q20a-rotation.json';
import p3q18 from '../fixups/exam3-q18-fraction-percent-off.json';
import p3q14 from '../fixups/exam3-q14-stem-leaf.json';
import p3q11 from '../fixups/exam3-q11-time-money.json';
import p2q22 from '../fixups/exam2-q22-ratio-mass.json';
import p2q15a from '../fixups/exam2-q15a-bearings.json';
import p3q23a from '../fixups/exam3-q23a-reciprocals.json';
import h1q14 from '../fixups/exam4-q14-similar-shapes.json';
import h1q20 from '../fixups/exam4-q20-trapezium-surds.json';
import h1q21 from '../fixups/exam4-q21-quadratic-inequalities.json';
import h1q22 from '../fixups/exam4-q22-circle-proof.json';
import h1q19 from '../fixups/exam4-q19-histograms.json';
import h1q18 from '../fixups/exam4-q18-recurrence.json';
import h1q12 from '../fixups/exam4-q12-regions.json';
import h1q13 from '../fixups/exam4-q13-recurring.json';
import h2q19 from '../fixups/exam5-q19-vectors.json';
import h2q21 from '../fixups/exam5-q21-trig3d.json';
import h2q22 from '../fixups/exam5-q22-pressure-surds.json';
import h2q16 from '../fixups/exam5-q16-arc-sector.json';
import h3q22 from '../fixups/exam6-q22-dependent-probability.json';
import h3q20 from '../fixups/exam6-q20-perpendicular-lines.json';
import h3q19 from '../fixups/exam6-q19-congruence-proof.json';
import h3q16 from '../fixups/exam6-q16-hemisphere-cylinder.json';
import h3q8 from '../fixups/exam6-q8-circle-coordinates.json';
import h3q18 from '../fixups/exam6-q18-sine-area-rule.json';
import p3q24 from '../fixups/exam3-q24-grouped-mean.json';
import p2q24 from '../fixups/exam2-q24-compound-interest.json';
import p3q22a from '../fixups/exam3-q22a-number-line-inequalities.json';
import p1q22a from '../fixups/exam1-q22a-nth-term.json';
import p2q19a from '../fixups/exam2-q19a-lcm-hcf.json';
import p3q21a from '../fixups/exam3-q21a-calculator-sf.json';
import p2q20a from '../fixups/exam2-q20a-brackets-equations.json';
import p1q20a from '../fixups/exam1-q20a-scatter-graphs.json';
import p2q23a from '../fixups/exam2-q23a-standard-form-small.json';
import p1q21a from '../fixups/exam1-q21a-probability-tables.json';
import h3q12a from '../fixups/exam6-q12a-proportion-equations.json';
import h2q20a from '../fixups/exam5-q20a-functions.json';
import h2q15a from '../fixups/exam5-q15a-tangent-gradients.json';
import h3q13 from '../fixups/exam6-q13-quadratics-graphically.json';
import p1q27 from '../fixups/exam1-q27-exact-trig.json';
import h1q9a from '../fixups/exam4-q9a-exact-trig.json';
import h3q17 from '../fixups/exam6-q17-bounds-calculations.json';
import h2q14 from '../fixups/exam5-q14-quadratic-formula.json';
import h3q10a from '../fixups/exam6-q10a-cumulative-frequency.json';
import h2q9a from '../fixups/exam5-q9a-box-plots.json';
import h2q17 from '../fixups/exam5-q17-graph-transformations.json';
import h3q21 from '../fixups/exam6-q21-combined-transformations.json';
import h3q11 from '../fixups/exam6-q11-percentage-change.json';
import h1q8 from '../fixups/exam4-q8-percentage-change.json';
import h3q14 from '../fixups/exam6-q14-negative-fractional-indices.json';
import h1q11a from '../fixups/exam4-q11a-simplifying-indices.json';
import h2q8 from '../fixups/exam5-q8-algebraic-mean.json';
import h3q15 from '../fixups/exam6-q15-algebraic-proof.json';
import h1q15a from '../fixups/exam4-q15a-trig-graphs.json';
import h1q17 from '../fixups/exam4-q17-completing-square.json';
import h2q10 from '../fixups/exam5-q10-at-least-one.json';
import h2q12 from '../fixups/exam5-q12-product-rule.json';
import h2q13 from '../fixups/exam5-q13-capture-recapture.json';
import h2q11 from '../fixups/exam5-q11-double-inequalities.json';
import h2q18 from '../fixups/exam5-q18-algebraic-fractions.json';
import h1q10 from '../fixups/exam4-q10-ratio-fractions.json';
import h1q9b from '../fixups/exam4-q9b-pythagoras-tan.json';
import h1q11b from '../fixups/exam4-q11b-fraction-mistake.json';
import h1q16 from '../fixups/exam4-q16-triple-brackets.json';
import h3q9a from '../fixups/exam6-q9a-cancelling-fractions.json';
import h3q9b from '../fixups/exam6-q9b-change-subject.json';
import f3q16 from '../fixups/exam3-q16-direct-proportion.json';
import f1q15 from '../fixups/exam1-q15-direct-proportion.json';
import f1q17 from '../fixups/exam1-q17-direct-proportion.json';
import f2q17 from '../fixups/exam2-q17-direct-proportion.json';
import f1q8a from '../fixups/exam1-q8a-coordinates.json';
import f2q12c from '../fixups/exam2-q12c-halfway-fractions.json';
import f1q18 from '../fixups/exam1-q18-straight-line-graph.json';
import f1q7 from '../fixups/exam1-q7-make-equal.json';
import f2q16 from '../fixups/exam2-q16-nth-term-substitution.json';
import f3q7a from '../fixups/exam3-q7a-dot-patterns.json';
import f1q9a from '../fixups/exam1-q9a-converting-units.json';
import g2q8a from '../fixups/exam2-q8a-pictograms.json';
import g1q14a from '../fixups/exam1-q14a-factorise-substitute.json';
import g1q10a from '../fixups/exam1-q10a-averages.json';
import g2q11a from '../fixups/exam2-q11a-angles-3d.json';
import g3q9a from '../fixups/exam3-q9a-negative-numbers.json';
import g3q29a from '../fixups/exam3-q29a-complete-tree.json';
import g3q12 from '../fixups/exam3-q12-primes.json';
import g1q13 from '../fixups/exam1-q13-fractions-of-amounts.json';
import g1q12a from '../fixups/exam1-q12a-speed-time.json';
import k3q8 from '../fixups/exam3-q8-lengths-claim.json';
import k3q6 from '../fixups/exam3-q6-bar-charts.json';
import k2q27a from '../fixups/exam2-q27a-turning-points.json';
import k3q5 from '../fixups/exam3-q5-ordering-decimals.json';
import k3q17a from '../fixups/exam3-q17a-expand-factorise.json';
import k1q4 from '../fixups/exam1-q4-square-cube.json';
import k2q5 from '../fixups/exam2-q5-square-cube.json';
import k1q11a from '../fixups/exam1-q11a-ratio-cost.json';
import k3q13b from '../fixups/exam3-q13b-expressions-equations.json';
import k2q14b from '../fixups/exam2-q14b-percentages.json';
import m1q6b from '../fixups/exam1-q6b-probability-words.json';
import m1q2 from '../fixups/exam1-q2-order-of-operations.json';
import m1q1 from '../fixups/exam1-q1-fdp.json';
import m3q1 from '../fixups/exam3-q1-fdp.json';
import m3q10 from '../fixups/exam3-q10-fraction-of.json';
import m2q1 from '../fixups/exam2-q1-percentage-of.json';
import m2q9 from '../fixups/exam2-q9-full-half-price.json';
import m2q3 from '../fixups/exam2-q3-simplify.json';
import m3q4 from '../fixups/exam3-q4-simplify.json';
import m2q7 from '../fixups/exam2-q7-mean.json';
import m2q6 from '../fixups/exam2-q6-division-context.json';
import m2q4 from '../fixups/exam2-q4-time.json';
import m2q10a from '../fixups/exam2-q10a-number-machines.json';
import m2q13a from '../fixups/exam2-q13a-scale-factor.json';
import m2q12a from '../fixups/exam2-q12a-multiplying-fractions.json';
import m3q2 from '../fixups/exam3-q2-multiples.json';
import m3q3 from '../fixups/exam3-q3-measuring-angles.json';
import y7q1 from '../fixups/exam10-q1-adding-integers.json';
import y7q2 from '../fixups/exam10-q2-place-value-words.json';
import y7q3 from '../fixups/exam10-q3-adding-negatives.json';
import y7q4 from '../fixups/exam10-q4-digit-cards.json';
import y7q5a from '../fixups/exam10-q5a-reading-clocks.json';
import y7q5b from '../fixups/exam10-q5b-time-before.json';
import y7q6a from '../fixups/exam10-q6a-multiply-by-digit.json';
import y7q6b from '../fixups/exam10-q6b-divide-by-digit.json';
import y7q7 from '../fixups/exam10-q7-rounding-1dp.json';
import y7q8 from '../fixups/exam10-q8-subtracting-decimals.json';
import y7q9a from '../fixups/exam10-q9a-metres-to-cm.json';
import y7q9b from '../fixups/exam10-q9b-metres-to-km.json';
import y7q10a from '../fixups/exam10-q10a-one-step-add.json';
import y7q10b from '../fixups/exam10-q10b-one-step-divide.json';
import y7q11 from '../fixups/exam10-q11-ordering-negatives.json';
import y7q12 from '../fixups/exam10-q12-order-of-operations-cards.json';
import y7q13 from '../fixups/exam10-q13-rounding-nearest-100.json';
import y7q14 from '../fixups/exam10-q14-simplify-products.json';
import y7q15 from '../fixups/exam10-q15-substitution.json';
import y7q16 from '../fixups/exam10-q16-adding-money.json';
import y7q17 from '../fixups/exam10-q17-collecting-like-terms.json';
import y7q18 from '../fixups/exam10-q18-comparing-decimals.json';
import y7q19 from '../fixups/exam10-q19-dividing-negatives.json';
import y7q20 from '../fixups/exam10-q20-minutes-to-hours.json';
import y7q21 from '../fixups/exam10-q21-rounding-hundred-4digit.json';
import y7q22a from '../fixups/exam10-q22a-powers.json';
import y7q22b from '../fixups/exam10-q22b-square-roots.json';
import y7q22c from '../fixups/exam10-q22c-squaring-negatives.json';
import y7q23 from '../fixups/exam10-q23-remainders-round-up.json';
import y7q24 from '../fixups/exam10-q24-formula-with-square.json';
import y7q25 from '../fixups/exam10-q25-order-of-operations.json';
import y7q26 from '../fixups/exam10-q26-two-step-equations.json';
import y7q27 from '../fixups/exam10-q27-subtract-to-negative.json';
import y7q28a from '../fixups/exam10-q28a-writing-expressions.json';
import y7q28b from '../fixups/exam10-q28b-expressions-younger.json';
import y7q29 from '../fixups/exam10-q29-real-life-formula.json';
import y7q30a from '../fixups/exam10-q30a-multiplying-decimals.json';
import y7q30b from '../fixups/exam10-q30b-dividing-decimals.json';
import y7q31 from '../fixups/exam10-q31-collect-then-solve.json';
import y7q32 from '../fixups/exam10-q32-long-multiplication.json';
import y7q33 from '../fixups/exam10-q33-substitute-missing-number.json';
import y7q34 from '../fixups/exam10-q34-time-difference.json';
import y7q35 from '../fixups/exam10-q35-placing-brackets.json';
import y7q36 from '../fixups/exam10-q36-kg-and-grams.json';
import y7q37 from '../fixups/exam10-q37-finding-the-power.json';
import y7q38 from '../fixups/exam10-q38-fraction-equations.json';
import y7q39 from '../fixups/exam10-q39-product-and-sum.json';
import y10h3exam from '../fixups/exam9-y10-3h-exam-questions.json';
import y9f3exam from '../fixups/exam8-y9-3f-exam-questions.json';

// Reuse a Foundation upgrade for the identical question on the Higher paper: same content, Higher question numbers.
// also: linked Higher parts; swap: [from, to] for a name that differs between the two papers' exam question.
// SRC remembers which Foundation upgrade a Higher copy came from, so crossover questions can be marked (see below).
const SRC = new WeakMap();
const reuse = (c, o) => { o = o || {}; const r = Object.assign({}, c, { also: o.also || [] });
  if (o.swap) r.exam = JSON.parse(JSON.stringify(c.exam).split(o.swap[0]).join(o.swap[1]));
  SRC.set(r, c); return r; };
export const UPGRADES = [
  { exam_id: 2, q: '21', content: p2q21 },
  { exam_id: 1, q: '25', content: p1q25 },
  { exam_id: 3, q: '25', content: p3q25 },
  { exam_id: 3, q: '27', content: p3q27 },
  { exam_id: 3, q: '28', content: p3q28 },
  { exam_id: 3, q: '29b', content: p3q29b },
  { exam_id: 2, q: '23b', content: p2q23b },
  { exam_id: 1, q: '26', content: p1q26 },
  { exam_id: 1, q: '23a', content: p1q23a },
  { exam_id: 3, q: '23c', content: p3q23c },
  { exam_id: 3, q: '23b', content: p3q23b },
  { exam_id: 3, q: '20b', content: p3q20b },
  { exam_id: 2, q: '25', content: p2q25 },
  { exam_id: 2, q: '15b', content: p2q15b },
  { exam_id: 2, q: '26', content: p2q26 },
  { exam_id: 2, q: '27b', content: p2q27b },
  { exam_id: 2, q: '18b', content: p2q18b },
  { exam_id: 1, q: '24', content: p1q24 },
  { exam_id: 3, q: '26a', content: p3q26a },
  { exam_id: 3, q: '13a', content: p3q13a },
  { exam_id: 1, q: '3', content: p1q3 },
  { exam_id: 1, q: '16', content: p1q16 },
  { exam_id: 3, q: '19', content: p3q19 },
  { exam_id: 3, q: '26b', content: p3q26b },
  { exam_id: 3, q: '15', content: p3q15 },
  { exam_id: 2, q: '13b', content: p2q13b },
  { exam_id: 1, q: '19', content: p1q19 },
  { exam_id: 3, q: '20a', content: p3q20a },
  { exam_id: 3, q: '18', content: p3q18 },
  { exam_id: 3, q: '14', content: p3q14 },
  { exam_id: 3, q: '11', content: p3q11 },
  { exam_id: 2, q: '22', content: p2q22 },
  { exam_id: 2, q: '15a', content: p2q15a },
  { exam_id: 3, q: '23a', content: p3q23a },
  // Higher Shadow Set 1, Paper 1H (exam 4). Q7 is the same question as Foundation Paper 1 Q25, so it reuses that upgrade.
  { exam_id: 4, q: '7', content: p1q25 },
  { exam_id: 4, q: '14', content: h1q14 },
  { exam_id: 4, q: '20', content: h1q20 },
  { exam_id: 4, q: '21', content: h1q21 },
  { exam_id: 4, q: '22', content: h1q22 },
  { exam_id: 4, q: '19', content: h1q19 },
  { exam_id: 4, q: '18', content: h1q18 },
  { exam_id: 4, q: '12', content: h1q12 },
  { exam_id: 4, q: '13', content: h1q13 },
  { exam_id: 5, q: '19', content: h2q19 },
  { exam_id: 5, q: '21', content: h2q21 },
  { exam_id: 5, q: '22', content: h2q22 },
  { exam_id: 5, q: '16', content: h2q16 },
  { exam_id: 6, q: '22', content: h3q22 },
  { exam_id: 6, q: '20', content: h3q20 },
  { exam_id: 6, q: '19', content: h3q19 },
  { exam_id: 6, q: '16', content: h3q16 },
  { exam_id: 6, q: '8', content: h3q8 },
  { exam_id: 6, q: '18', content: h3q18 },
  // Foundation upgrades reused on the matching Higher papers (identical exam questions, checked Dec 2026)
  { exam_id: 4, q: '5a', content: reuse(p1q23a, { also: ['5b'] }) },   // 1F Q23a + 23b
  { exam_id: 4, q: '6', content: reuse(p1q24) },                       // 1F Q24
  { exam_id: 4, q: '1', content: reuse(p1q19) },                       // 1F Q19
  { exam_id: 5, q: '3', content: reuse(p2q21) },                       // 2F Q21
  { exam_id: 5, q: '5b', content: reuse(p2q23b) },                     // 2F Q23b
  { exam_id: 5, q: '7', content: reuse(p2q25) },                       // 2F Q25
  { exam_id: 5, q: '4', content: reuse(p2q22) },                       // 2F Q22
  { exam_id: 6, q: '5', content: reuse(p3q25) },                       // 3F Q25
  { exam_id: 6, q: '7', content: reuse(p3q27, { swap: ['Amy', 'Shey'] }) },  // 3F Q27 (Amy is Shey on 3H)
  { exam_id: 6, q: '3a', content: reuse(p3q23a) },                     // 3F Q23a
  { exam_id: 6, q: '3b', content: reuse(p3q23b) },                     // 3F Q23b
  { exam_id: 6, q: '3c', content: reuse(p3q23c) },                     // 3F Q23c
  { exam_id: 6, q: '6a', content: reuse(p3q26a) },                     // 3F Q26a
  { exam_id: 6, q: '6b', content: reuse(p3q26b) },                     // 3F Q26b
  // Crossover questions: built once, on both papers
  { exam_id: 3, q: '24', content: p3q24 },
  { exam_id: 6, q: '4', content: reuse(p3q24) },                       // 3F Q24 (sponsored silence is a sponsored walk on 3H; the picture shows it)
  { exam_id: 2, q: '24', content: p2q24 },
  { exam_id: 5, q: '6', content: reuse(p2q24) },                       // 2F Q24
  { exam_id: 3, q: '22a', content: p3q22a },                            // with 22b
  { exam_id: 6, q: '2a', content: reuse(p3q22a, { also: ['2b'] }) },   // 3F Q22a + 22b
  { exam_id: 1, q: '22a', content: p1q22a },                            // with 22b
  { exam_id: 4, q: '4a', content: reuse(p1q22a, { also: ['4b'] }) },   // 1F Q22a + 22b
  { exam_id: 2, q: '19a', content: p2q19a },                            // with 19b
  { exam_id: 5, q: '1a', content: reuse(p2q19a, { also: ['1b'] }) },   // 2F Q19a + 19b
  { exam_id: 3, q: '21a', content: p3q21a },                            // with 21b
  { exam_id: 6, q: '1a', content: reuse(p3q21a, { also: ['1b'] }) },   // 3F Q21a + 21b
  { exam_id: 2, q: '20a', content: p2q20a },                            // with 20b
  { exam_id: 5, q: '2a', content: reuse(p2q20a, { also: ['2b'] }) },   // 2F Q20a + 20b
  { exam_id: 1, q: '20a', content: p1q20a },                            // with 20b
  { exam_id: 4, q: '2a', content: reuse(p1q20a, { also: ['2b'] }) },   // 1F Q20a + 20b
  { exam_id: 2, q: '23a', content: p2q23a },
  { exam_id: 5, q: '5a', content: reuse(p2q23a) },                     // 2F Q23a
  { exam_id: 1, q: '21a', content: p1q21a },                            // with 21b and 21c
  { exam_id: 4, q: '3a', content: reuse(p1q21a, { also: ['3b', '3c'] }) },  // 1F Q21a + 21b + 21c
  // Higher-only and remaining topics (Dec 2026, batch 1)
  { exam_id: 6, q: '12a', content: h3q12a },                            // with 12b
  { exam_id: 5, q: '20a', content: h2q20a },                            // with 20b
  { exam_id: 5, q: '15a', content: h2q15a },                            // with 15b
  { exam_id: 6, q: '13', content: h3q13 },
  { exam_id: 1, q: '27', content: p1q27 },                              // quick upgrade (2 sets); same practice as 1H Q9a
  { exam_id: 4, q: '9a', content: h1q9a },                              // quick upgrade (2 sets); same practice as 1F Q27
  // batch 2
  { exam_id: 6, q: '17', content: h3q17 },
  { exam_id: 5, q: '14', content: h2q14 },
  { exam_id: 6, q: '10a', content: h3q10a },                            // with 10b and 10c
  { exam_id: 5, q: '9a', content: h2q9a },                              // with 9b
  { exam_id: 5, q: '17', content: h2q17 },
  // Year 7 Term 1 Assessment (exam 10): quick upgrades, set 1 = gap fills for a bottom set
  { exam_id: 10, q: '1', content: y7q1 },
  { exam_id: 10, q: '2', content: y7q2 },
  { exam_id: 10, q: '3', content: y7q3 },
  { exam_id: 10, q: '4', content: y7q4 },
  { exam_id: 10, q: '5a', content: y7q5a },
  { exam_id: 10, q: '5b', content: y7q5b },
  { exam_id: 10, q: '6a', content: y7q6a },
  { exam_id: 10, q: '6b', content: y7q6b },
  { exam_id: 10, q: '7', content: y7q7 },
  { exam_id: 10, q: '8', content: y7q8 },
  { exam_id: 10, q: '9a', content: y7q9a },
  { exam_id: 10, q: '9b', content: y7q9b },
  { exam_id: 10, q: '10a', content: y7q10a },
  { exam_id: 10, q: '10b', content: y7q10b },
  { exam_id: 10, q: '11', content: y7q11 },
  { exam_id: 10, q: '12', content: y7q12 },
  { exam_id: 10, q: '13', content: y7q13 },
  { exam_id: 10, q: '14', content: y7q14 },
  { exam_id: 10, q: '15', content: y7q15 },
  { exam_id: 10, q: '16', content: y7q16 },
  { exam_id: 10, q: '17', content: y7q17 },
  { exam_id: 10, q: '18', content: y7q18 },
  { exam_id: 10, q: '19', content: y7q19 },
  { exam_id: 10, q: '20', content: y7q20 },
  { exam_id: 10, q: '21', content: y7q21 },
  { exam_id: 10, q: '22a', content: y7q22a },
  { exam_id: 10, q: '22b', content: y7q22b },
  { exam_id: 10, q: '22c', content: y7q22c },
  { exam_id: 10, q: '23', content: y7q23 },
  { exam_id: 10, q: '24', content: y7q24 },
  { exam_id: 10, q: '25', content: y7q25 },
  { exam_id: 10, q: '26', content: y7q26 },
  { exam_id: 10, q: '27', content: y7q27 },
  { exam_id: 10, q: '28a', content: y7q28a },
  { exam_id: 10, q: '28b', content: y7q28b },
  { exam_id: 10, q: '29', content: y7q29 },
  { exam_id: 10, q: '30a', content: y7q30a },
  { exam_id: 10, q: '30b', content: y7q30b },
  { exam_id: 10, q: '31', content: y7q31 },
  { exam_id: 10, q: '32', content: y7q32 },
  { exam_id: 10, q: '33', content: y7q33 },
  { exam_id: 10, q: '34', content: y7q34 },
  { exam_id: 10, q: '35', content: y7q35 },
  { exam_id: 10, q: '36', content: y7q36 },
  { exam_id: 10, q: '37', content: y7q37 },
  { exam_id: 10, q: '38', content: y7q38 },
  { exam_id: 10, q: '39', content: y7q39 },                              // quick upgrade (2 sets)
  { exam_id: 6, q: '21', content: h3q21 },                              // quick upgrade (2 sets)
  // batch 3
  { exam_id: 6, q: '11', content: h3q11 },                              // percentage change, full
  { exam_id: 4, q: '8', content: h1q8 },                                // percentage change, quick (first 2 sets of 3H Q11)
  { exam_id: 6, q: '14', content: h3q14 },
  { exam_id: 4, q: '11a', content: h1q11a },                            // quick upgrade (2 sets)
  { exam_id: 5, q: '8', content: h2q8 },
  { exam_id: 6, q: '15', content: h3q15 },                              // teacher-marked
  { exam_id: 4, q: '15a', content: h1q15a },                            // with 15b
  { exam_id: 4, q: '17', content: h1q17 },
  // batch 4: the last Higher parts
  { exam_id: 5, q: '10', content: h2q10 },
  { exam_id: 5, q: '12', content: h2q12 },   // quick upgrade (2 sets)
  { exam_id: 5, q: '13', content: h2q13 },
  { exam_id: 5, q: '11', content: h2q11 },
  { exam_id: 5, q: '18', content: h2q18 },
  { exam_id: 4, q: '10', content: h1q10 },
  { exam_id: 4, q: '9b', content: h1q9b },
  { exam_id: 4, q: '11b', content: h1q11b },   // quick upgrade (2 sets)
  { exam_id: 4, q: '16', content: h1q16 },
  { exam_id: 6, q: '9a', content: h3q9a },   // quick upgrade (2 sets)
  { exam_id: 6, q: '9b', content: h3q9b },
  // Foundation quick upgrades (2 sets), batch 1
  { exam_id: 3, q: '16', content: f3q16 },   // direct proportion (shared practice with 1F Q15, 1F Q17, 2F Q17)
  { exam_id: 1, q: '15', content: f1q15 },   // direct proportion
  { exam_id: 1, q: '17', content: f1q17 },   // direct proportion
  { exam_id: 2, q: '17', content: f2q17 },   // direct proportion
  { exam_id: 1, q: '8a', content: f1q8a },   // with 8b, 8c, 8d
  { exam_id: 2, q: '12c', content: f2q12c },
  { exam_id: 1, q: '18', content: f1q18 },
  { exam_id: 1, q: '7', content: f1q7 },
  { exam_id: 2, q: '16', content: f2q16 },
  { exam_id: 3, q: '7a', content: f3q7a },   // with 7b
  { exam_id: 1, q: '9a', content: f1q9a },   // with 9b
  // Foundation quick upgrades (2 sets), batch 2
  { exam_id: 2, q: '8a', content: g2q8a },   // with 8b, 8c
  { exam_id: 1, q: '14a', content: g1q14a },   // with 14b
  { exam_id: 1, q: '10a', content: g1q10a },   // with 10b, 10c
  { exam_id: 2, q: '11a', content: g2q11a },   // with 11bi, 11bii
  { exam_id: 3, q: '9a', content: g3q9a },   // with 9b, 9c
  { exam_id: 3, q: '29a', content: g3q29a },
  { exam_id: 3, q: '12', content: g3q12 },
  { exam_id: 1, q: '13', content: g1q13 },
  { exam_id: 1, q: '12a', content: g1q12a },   // with 12b
  // Foundation quick upgrades (2 sets), batch 3
  { exam_id: 3, q: '8', content: k3q8 },
  { exam_id: 3, q: '6', content: k3q6 },
  { exam_id: 2, q: '27a', content: k2q27a },
  { exam_id: 3, q: '5', content: k3q5 },
  { exam_id: 3, q: '17a', content: k3q17a },   // with 17b
  { exam_id: 1, q: '4', content: k1q4 },   // same practice as 2F Q5
  { exam_id: 2, q: '5', content: k2q5 },   // same practice as 1F Q4
  { exam_id: 1, q: '11a', content: k1q11a },   // with 11b
  { exam_id: 3, q: '13b', content: k3q13b },   // with 13c
  { exam_id: 2, q: '14b', content: k2q14b },
  // Foundation quick upgrades (2 sets), batch 4 (final Foundation parts)
  { exam_id: 1, q: '6b', content: m1q6b },   // with 6a
  { exam_id: 1, q: '2', content: m1q2 },
  { exam_id: 1, q: '1', content: m1q1 },   // same practice as 3F Q1, 3F Q10
  { exam_id: 3, q: '1', content: m3q1 },   // same practice as 1F Q1
  { exam_id: 3, q: '10', content: m3q10 },   // same practice as 1F Q1
  { exam_id: 2, q: '1', content: m2q1 },
  { exam_id: 2, q: '9', content: m2q9 },
  { exam_id: 2, q: '3', content: m2q3 },   // same practice as 3F Q4
  { exam_id: 3, q: '4', content: m3q4 },   // same practice as 2F Q3
  { exam_id: 2, q: '7', content: m2q7 },
  { exam_id: 2, q: '6', content: m2q6 },
  { exam_id: 2, q: '4', content: m2q4 },
  { exam_id: 2, q: '10a', content: m2q10a },   // with 10b
  { exam_id: 2, q: '13a', content: m2q13a },
  { exam_id: 2, q: '12a', content: m2q12a },
  { exam_id: 3, q: '2', content: m3q2 },
  { exam_id: 3, q: '3', content: m3q3 },
];

// Copy any new or changed upgrade into the database. Cheap when nothing has changed (one read).
const Y11_3F = UPGRADES.filter(u => u.exam_id === 3);
// Y9 Mock 1 Paper 3F (exam 8) and Y10 Mock 1 Paper 3F (exam 7) are the same June 2026 paper: very similar to Y11 Mock 1 Paper 3F: same topics and question numbers, different numbers in the
// questions. It gets every 3F upgrade, with the exam question answers and mark schemes for its own paper.
[8, 7].forEach(id => Y11_3F.forEach(u => { const c = Object.assign({}, u.content, { exam: y9f3exam[u.q] }); SRC.set(c, SRC.get(u.content) || u.content); UPGRADES.push({ exam_id: id, q: u.q, content: c }); }));
// Y10 Mock 1 Paper 3H (exam 9) is a very similar paper to Y11 Mock 1 Paper 3H (exam 6): same topics and question numbers,
// different numbers in the questions. It gets every 3H upgrade, with the exam question answers and mark schemes for its own paper.
const Y11_3H = UPGRADES.filter(u => u.exam_id === 6);
Y11_3H.forEach(u => { const c = Object.assign({}, u.content, { exam: y10h3exam[u.q] }); SRC.set(c, SRC.get(u.content) || u.content); UPGRADES.push({ exam_id: 9, q: u.q, content: c }); });

// Crossover questions: the same upgrade used on a Foundation paper (exams 1-3, 7, 8) and a Higher paper (exams 4-6).
// Each one gets content.crossover = the matching question(s) on the other tier, e.g. [{ paper: '1H', q: '7' }].
(function markCrossovers() {
  const PAPER = { 1: '1F', 2: '2F', 3: '3F', 4: '1H', 5: '2H', 6: '3H', 7: '3F', 8: '3F', 9: '3H', 10: 'Y7' }, HIGHER = { 4: 1, 5: 1, 6: 1, 9: 1 };
  const groups = new Map();
  UPGRADES.forEach(u => { const src = SRC.get(u.content) || u.content; if (!groups.has(src)) groups.set(src, []); groups.get(src).push(u); });
  groups.forEach(list => {
    const tiers = new Set(list.map(u => HIGHER[u.exam_id] ? 'H' : 'F'));
    if (tiers.size < 2) return;
    list.forEach(u => {
      const seen = new Set(), other = list.filter(x => !!HIGHER[x.exam_id] !== !!HIGHER[u.exam_id]).map(x => ({ paper: PAPER[x.exam_id], q: x.q }))
        .filter(o => { const k = o.paper + '|' + o.q; if (seen.has(k)) return false; seen.add(k); return true; });
      u.content = Object.assign({}, u.content, { crossover: other });
    });
  });
})();

// Each running copy of the site does the full check once, then again only if a paper is added or removed
// (the upgrade list itself only changes when the site is updated, which starts fresh copies).
let SYNCED = null;
export async function syncUpgrades(DB) {
  const sig = await DB.prepare('SELECT COUNT(*) n, COALESCE(MAX(id), 0) mx FROM exams').first(), key = sig.n + ':' + sig.mx;
  if (SYNCED === key) return 0;
  const have = {};
  (await DB.prepare('SELECT exam_id, q, content FROM fixups').all()).results.forEach(r => { have[r.exam_id + '|' + r.q] = r.content; });
  const exams = new Set((await DB.prepare('SELECT id FROM exams').all()).results.map(r => r.id));
  const stmts = [];
  for (const u of UPGRADES) {
    if (!exams.has(u.exam_id)) continue;
    const c = JSON.stringify(u.content), old = have[u.exam_id + '|' + u.q];
    if (old !== undefined && (old === c || sameJson(old, u.content))) continue;
    stmts.push(DB.prepare('INSERT INTO fixups (exam_id, q, title, content) VALUES (?, ?, ?, ?) ON CONFLICT (exam_id, q) DO UPDATE SET title = excluded.title, content = excluded.content')
      .bind(u.exam_id, u.q, u.content.title, c));
  }
  if (stmts.length) await DB.batch(stmts);
  SYNCED = key;
  return stmts.length;
}
function sameJson(a, b) { try { return canon(JSON.parse(a)) === canon(b); } catch (e) { return false; } }
function canon(v) { return Array.isArray(v) ? '[' + v.map(canon).join(',') + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}' : JSON.stringify(v); }
