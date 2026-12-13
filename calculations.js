// Each row pairs a worked example with a fresh numerical exam problem.
const exercises = [
  [
    [
      "Mission reliability",
      "R(t) = exp(−λt)",
      "A constant rate of 2 failures per 1,000 hours gives λ = 0.002/h.|For 100 hours, λt = 0.2. Use the eˣ key with −0.2 to get 0.81873.|Survival is 81.87%. Failure is its complement, 18.13%.",
      "A unit has a constant failure rate of 0.003/h. Find its reliability over 200 hours.",
      "%",
      54.88,
      "λt = 0.003 × 200 = 0.6. Multiply exp(−0.6) by 100.",
    ],
    [
      "Series and parallel blocks",
      "R = Rₐ × [1 − (1 − Rᵦ)(1 − R꜀)]",
      "A is required, and either B or C can complete the path. Assume independent blocks.|With reliabilities 0.95, 0.90 and 0.80, both backups fail with probability 0.10 × 0.20 = 0.02.|The pair works with probability 0.98. Multiply by 0.95 to get 93.10%.",
      "A must work together with either B or C. Independent reliabilities are A = 0.96, B = 0.80, C = 0.75. Find system reliability.",
      "%",
      91.2,
      "Both alternatives fail with probability 0.20 × 0.25 = 0.05. Multiply 0.96 by 0.95.",
    ],
    [
      "Two out of three",
      "R = 3r²(1 − r) + r³",
      "At least two of three independent identical sensors must work. Each succeeds with probability r = 0.9.|Exactly two work in three ways, depending on which one fails. That gives 3 × 0.9² × 0.1 = 0.243.|All three work with probability 0.729. Add the disjoint cases to get 97.20%.",
      "At least two of three independent sensors must work. Each has reliability 0.8. Find system reliability.",
      "%",
      89.6,
      "Exactly two contribute 3 × 0.8² × 0.2 = 0.384. All three contribute 0.512. Add them.",
    ],
    [
      "Repair within a deadline",
      "M(t) = 1 − exp(−t / MTTR)",
      "Assume exponential repair times with mean repair time (MTTR) of 4 h.|After 2 h the probability of still waiting is exp(−2/4) = 0.60653.|Subtract from 1 to get a 39.35% chance of finishing within 2 h.",
      "Exponential repairs take 3 h on average. What percentage finish within 6 h?",
      "%",
      86.47,
      "The probability of still waiting is exp(−6/3). Subtract it from 1 and convert to percent.",
    ],
  ],
  [
    [
      "Leaving a state",
      "P(first exit by t) = 1 − exp(−Σλᵢ t)",
      "Two independent operating units have constant failure rates 0.01/h and 0.02/h. Either failure ends the both-working state.|Add the competing rates to get 0.03/h. For 2 h, the exponent is −0.06.|The exact exit probability is 5.82%. The short-step approximation gives 6%.",
      "Two independent active units each fail at a constant 0.02/h. Find the exact probability of at least one failure within 5 h.",
      "%",
      18.13,
      "Add rates to get 0.04/h. Compute 1 − exp(−0.04 × 5).",
    ],
    [
      "Long-run availability",
      "A = μ / (λ + μ)",
      "One unit alternates between up and down. Mean uptime is 50 h and mean repair time is 5 h.|Convert means into rates. λ = 1/50 = 0.02/h and μ = 1/5 = 0.2/h.|At equilibrium the flows balance. Divide 0.2 by 0.22 to get 90.91% up.",
      "For a two-state unit, λ = 0.01/h and μ = 0.24/h. Find long-run availability.",
      "%",
      96,
      "Divide the repair rate 0.24 by the sum 0.25.",
    ],
    [
      "One cold standby spare",
      "R = exp(−λt)(1 + λt)",
      "Assume identical exponential lifetimes, no dormant failures, perfect switching and no repairs.|With λ = 0.01/h and t = 50 h, λt = 0.5. The first unit survives with probability exp(−0.5).|Add the case where the spare takes over and survives, 0.5 exp(−0.5). Total reliability is 90.98%.",
      "One operating unit and one cold spare each have a constant active rate of 0.002/h. Switching is perfect, with no dormant failures or repairs. Find reliability at 500 h.",
      "%",
      73.58,
      "λt = 1. The system survives zero or one failure, giving exp(−1) × (1 + 1).",
    ],
  ],
  [
    [
      "Rescore after controls",
      "RPN = S × O × D",
      "A connector fault has severity 8, occurrence 5 and detection 6. Initial score = 240.|A fixture lowers occurrence to 2. An inspection lowers detection to 3. Severity stays 8.|The revised score is 8 × 2 × 3 = 48. Check severe consequences separately.",
      "Severity stays 9. A new fixture reduces occurrence from 6 to 3. Inspection reduces detection from 5 to 2. Find the resulting RPN.",
      "points",
      54,
      "Use the new ratings. Multiply 9 × 3 × 2.",
    ],
    [
      "Relative RPN reduction",
      "Reduction = (old − new) / old × 100%",
      "Start with 240 points and end with 48.|The change is 192 points. Divide by the original 240 to obtain 0.8.|The score fell by 80%. This does not measure a change in accident probability.",
      "RPN falls from 180 to 45. Find the percentage reduction.",
      "%",
      75,
      "Subtract 45 from 180. Divide the difference by 180, then multiply by 100.",
    ],
    [
      "Process capability",
      "Cpk = min(USL − x̄, x̄ − LSL) / (3σ)",
      "Specification limits are 9 and 11 mm. The process mean is 10.2 mm. Within-group standard deviation is 0.2 mm.|Distances to the limits are 0.8 and 1.2 mm. Use the smaller margin.|Divide 0.8 by 0.6 to get Cpk = 1.33. For Ppk, use overall standard deviation instead.",
      "Limits are 18 and 22 mm. Mean is 20.5 mm and within-group standard deviation is 0.4 mm. Calculate Cpk.",
      "index",
      1.25,
      "The closer limit is 22. Divide (22 − 20.5) by (3 × 0.4).",
    ],
  ],
  [
    [
      "Fault tree to success paths",
      "T = A + BC → success = A works AND (B or C works)",
      "Letters denote failures. An OR gate in the fault tree means every input must stay healthy, so draw series blocks. An AND gate means one healthy input is enough, so draw parallel paths.|For independent failure probabilities 0.05, 0.10 and 0.20, the parallel pair works with probability 1 − 0.10 × 0.20 = 0.98.|Multiply by A’s success probability 0.95. System reliability is 0.931, so top-event probability is 6.90%.",
      "The top event is A OR (B AND C). Independent failure probabilities are 0.04, 0.20 and 0.25. Use the success diagram to find the top-event probability.",
      "%",
      8.8,
      "B and C together fail with probability 0.05. The success path gives 0.96 × 0.95 = 0.912. Subtract from 1.",
    ],
    [
      "Repeated events",
      "(A + B)(A + C) = A + BC",
      "Expand the brackets into AA + AC + AB + BC.|AA is just A. A already covers AB and AC because those combinations both include A.|Only A and BC remain as minimal cut sets. For independent basic events, calculate P(A) + [1 − P(A)]P(B)P(C).",
      "T = (A + B)(A + C). Independent basic events have probabilities 0.1, 0.2 and 0.3 respectively. Find P(T).",
      "%",
      15.4,
      "Reduce to A + BC. Count A once, then add BC only when A is absent. This gives 0.1 + 0.9 × 0.2 × 0.3.",
    ],
    [
      "Your lecture’s minimal cut sets",
      "T = (H + J)[A + (B + C + D)(E + F + G)]",
      "Start with (A+B+C+D)(E+F+A+G)(H+J). The repeated A satisfies both opening groups. Keep AH and AJ. Any longer term containing either is redundant.|Without A choose one of B,C,D and one of E,F,G, then H or J. That makes 3 × 3 × 2 = 18 triples plus 2 pairs, or 20 minimal sets.|If all nine events are independent with probability 0.1, each three-event OR gives 1 − 0.9³ = 0.271. The square bracket gives 0.1 + 0.9 × 0.271². Multiply by 1 − 0.9² to get 3.16%.",
      "T = (A+B+C)(A+D+E)(H+J). How many minimal cut sets remain after reduction?",
      "sets",
      10,
      "A gives AH and AJ. Without A there are 2 × 2 × 2 triples. Add 2 and 8.",
    ],
  ],
];
function guide(i) {
  return `<section class="card"><h2>Calculation guide</h2>
 <p>Open a problem to see each step. Round only the final answer.</p>
 ${exercises[i]
   .map(
     ([name, formula, steps], j) =>
       `<details ${j === 0 ? "open" : ""}><summary>${name}</summary><div class="math">${formula}</div><ol>${steps
         .split("|")
         .map((step) => `<li>${step}</li>`)
         .join("")}</ol></details>`,
   )
   .join("")}
 </section>`;
}
function diagram() {
  return `<section class="card"><h2>Trace the success path</h2><p>In a reliability block diagram (RBD), follow any working path from left to right. Tap a block to fail or restore it. Try losing B, then C.</p>
 <div class="rbd">${["A", "B", "C"].map((k) => `<button aria-pressed="false" onclick="flip(this)">${k} · up</button>`).join("")}</div>
 <p id="pathStatus" role="status">System up. Both paths AB and AC work.</p>
 <b>Fault tree equivalent</b><p>Failure of A OR simultaneous failure of B AND C stops the system. A sits in series with the parallel pair. This logic also works when probabilities are unknown.</p></section>`;
}
function flip(el) {
  const failed = el.getAttribute("aria-pressed") !== "true";
  el.setAttribute("aria-pressed", failed);
  el.textContent = el.textContent[0] + (failed ? " · failed" : " · up");
  const [a, b, c] = Array.from(
    document.querySelectorAll(".rbd button"),
    (n) => n.getAttribute("aria-pressed") === "true",
  );
  $("#pathStatus").textContent = a
    ? "System down. A blocks both paths."
    : b && c
      ? "System down. Both alternatives failed."
      : b
        ? "System up through AC."
        : c
          ? "System up through AB."
          : "System up. Both paths AB and AC work.";
}
const paper = exercises.flatMap((rows, i) => rows.map((row) => ({ row, i })));
let draft = [],
  graded = false;
function exam() {
  const correct = (n) => Math.abs(Number(draft[n]) - paper[n].row[5]) < 0.00001;
  main.innerHTML = `<article><h1>Mock exam</h1><p>Modules 06–09 · ${paper.length} calculations · One point each. Round answers to two decimal places. For 82%, enter 82. Assume independent basic events unless stated otherwise.</p>
 ${graded ? `<div class="card"><h2>Score · ${paper.filter((_, n) => correct(n)).length} / ${paper.length}</h2><p>Review the calculations below.</p><button class="btn" onclick="draft=[];graded=false;exam()">Retake exam</button></div>` : ""}
 <form id="paper">${paper
   .map(
     ({ row: [name, , , prompt, unit, answer, method], i }, n) => `
 <section class="card"><small>Module ${fileNumber(i)} · Question ${n + 1}</small>
 <label for="answer${n}">${prompt}</label><div class="flex"><input id="answer${n}" type="number" step="any" min="0" required value="${draft[n] ?? ""}" oninput="draft[${n}]=this.value" ${graded ? "disabled" : ""}><b>${unit}</b></div>
 ${graded ? `<p class="${correct(n) ? "good" : "bad"}"><b>${correct(n) ? "Correct" : "Review"} · ${answer} ${unit}</b></p><p>${method}</p><button type="button" class="back" onclick="go('lesson${i}')">Review ${name} →</button>` : ""}</section>`,
   )
   .join("")}
 ${graded ? "" : '<br><button class="btn">Submit exam</button>'}</form></article>`;
  $("#paper").onsubmit = (e) => {
    e.preventDefault();
    graded = true;
    exam();
  };
  window.scrollTo(0, 0);
}
