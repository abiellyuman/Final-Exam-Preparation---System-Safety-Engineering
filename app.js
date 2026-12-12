const $ = (s) => document.querySelector(s);
const paths = {
  shield: "M12 2L3 6v6q1 7 9 10 8-3 9-10V6Z M8 12l3 3 5-6",
  Overview: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  Lessons: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  Practice: "M9 4H5v18h14V4h-4M9 2h6v4H9zM8 14l3 3 5-6",
  Formulas: "M19 6V3H5l9 9-9 9h14v-3",
  Notes: "M6 3h15v18H6zM3 7h5M3 12h5M3 17h5M12 8h5M12 12h5",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  next: "M9 6l6 6-6 6",
  bolt: "M14 2L3 14h8l-1 8 11-13h-8Z",
  pulse: "M1 12h5l4-9 4 18 4-9h5",
  states:
    "M4 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M13 17a4 4 0 1 0 8 0 4 4 0 1 0-8 0M15 4q6 0 6 6l-3-2M10 21q-7 0-7-7l3 2",
  tree: "M9 2h6v5H9zM12 7v5M5 16v-4h14v4M2 16h6v6H2zM16 16h6v6h-6z",
  link: "M10 14a5 5 0 0 1 0-7l4-4a5 5 0 0 1 7 7l-3 3M14 10a5 5 0 0 1 0 7l-4 4a5 5 0 0 1-7-7l3-3",
};
const icon = (k) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="${paths[k]}"/></svg>`;
const topics = [
  [
    "Reliability, Availability & Maintainability",
    "pulse",
    "#e5efff",
    "#1762d9",
    "06 Reliability Availability and Maintainability",
    1,
    "1–10, 19–20",
    "Imagine a cabin light on a long flight. Reliability asks whether it stays on for the entire flight. Availability asks whether it works when you check it, even if someone fixed it earlier. Maintainability asks how easily and quickly it can be restored.",
    "R(t) = e<sup>−λt</sup> &nbsp; · &nbsp; MTTF = 1/λ",
    "With constant failure rate λ (lambda) per hour, t is the mission length in hours. The number e is about 2.718. R is the chance of no failure. Its complement 1 − R is the chance of at least one failure. MTTF means mean time to first failure, not a guaranteed lifetime.",
    "If the mean up time is 100 h and mean repair time (MTTR) is 5 h, inherent availability is 100/(100 + 5) = 95.24%. Operational availability also counts delays such as waiting for parts. Faster repairs improve availability without preventing the first failure.",
    "For independent parts with success chances A and B, a series system needs both (A × B). A parallel system needs at least one [1 − (1 − A)(1 − B)]. Two 90% parts give 81% in series and 99% in parallel. Always ask what counts as success.",
  ],
  [
    "Markov Analysis",
    "states",
    "#eee9ff",
    "#7950ce",
    "07 Markov Analysis",
    19,
    "3–8, 19–24",
    "Picture a light that can be working or failed. Each condition is a state. An arrow describes a possible change. In a Markov model, once you know the present state, the path taken to reach it adds no information about the next change.",
    "P(failure in Δt | up) ≈ λ Δt",
    "For a short interval Δt, multiply the failure rate by the interval length. Use the same units. The repair rate μ (mu) works in the reverse direction. Rates can exceed 1 per hour. Probabilities cannot exceed 1.",
    "For one repairable light, probability flows from up to down at λP(up) and back at μP(down). At equilibrium these flows balance. Since the two probabilities sum to 1, P(up) = μ/(λ + μ).",
    "With two independent active units, either one can fail first, so the rate of leaving the both-working state is 2λ. If a spare is switched off until needed, consider standby failures and whether switching succeeds before using that rate.",
  ],
  [
    "Failure Mode & Effects Analysis",
    "Practice",
    "#def7ef",
    "#0b906b",
    "08 FMEA",
    5,
    "5, 9–17, 25, 29–30",
    "Start with one part and ask how it could go wrong. A loose connector is a cause. A lamp failing to light is a failure mode. A passenger missing a sign is an effect. This bottom-up approach is called FMEA.",
    "RPN = S × O × D",
    "The Risk Priority Number multiplies severity (how bad), occurrence (how often) and detection rating (how hard to catch before escape). On the usual 1–10 scales, higher is worse. A high detection score means weak detection.",
    "Suppose S = 8, O = 4 and D = 5. The score is 160. A test that reliably spots the loose connector might lower D to 2. The new score is 64. The effect is still just as serious if it gets through.",
    "Review the design or process, list modes and effects, identify causes and current controls, score and prioritize, assign corrective actions, then verify and rescore. Review severe effects even if RPN is low. An RPN is a ranking aid, never a probability.",
  ],
  [
    "Fault Tree Analysis",
    "tree",
    "#ffeddc",
    "#d96b21",
    "09 FTA",
    7,
    "2–7, 10–12, 17–19",
    "Start with an unwanted outcome, the top event, and trace backwards. For example, a display goes dark if its screen fails OR its power is lost. Power is lost if both the main supply AND its backup fail.",
    "AND = p × q &nbsp; · &nbsp; OR = p + q − pq",
    "Here p and q are probabilities of independent input events over the same period. AND requires both. OR includes either or both, so subtract the overlap once. For dependent events use the actual joint probability instead of pq.",
    "Let S be screen failure, M main loss and B backup loss. The top event is S OR (M AND B). Its minimal cut sets are {S} and {M, B}. Each set is enough to cause darkness, and removing any member makes that set insufficient.",
    "Draw the tree before calculating. If one event appears twice it still represents one event. A AND A is A. Multiplying its probability by itself would invent independence.",
  ],
  [
    "Common Cause Failures",
    "link",
    "#ffe5eb",
    "#cc4567",
    "10 Common Cause Failures",
    2,
    "1–3, 6–10, 12",
    "Two backup lights look reassuring. Now imagine both share one power cable. A single cable break can shut off both. That shared vulnerability is a common cause. The affected parts can even fail in different ways.",
    "P(all fail) = p<sup>N</sup>",
    "This lecture formula assumes N independent, identical channels, each with failure probability p, and any one working channel is enough. It gives a baseline for spotting how much shared dependencies matter.",
    "Two independent lights each fail with probability 0.1, so both fail with probability 0.01. Add a separate shared supply failure chance of 0.02. If the supply survives, the lights can still fail independently. Total loss becomes 0.02 + 0.98 × 0.01 = 2.98%.",
    "Look for shared power, software, environment and maintenance errors. Separate power feeds, route cables apart and diversify designs where appropriate. A cascade differs because one failure triggers the next, for example when the remaining unit becomes overloaded.",
  ],
];
const questions = [
  [
    "Which measure tells you the chance that a system works without failing for a given time?",
    "Reliability",
    "Availability",
    "Maintainability",
    0,
    "Reliability covers the whole mission without interruption. Availability can include a system that failed and was repaired.",
  ],
  [
    "A lamp fails during a flight but works again at landing. What is true?",
    "It never failed",
    "It is available at landing",
    "It cannot be repaired",
    1,
    "The repair restores service at the observation time. The mission still had an interruption.",
  ],
  [
    "With a constant failure rate of 0.002 per hour, what is MTTF?",
    "2 hours",
    "2,000 hours",
    "500 hours",
    2,
    "Take the reciprocal. 1 ÷ 0.002 = 500 hours.",
  ],
  [
    "Which information determines the next transition in a Markov model?",
    "The entire repair history",
    "The present state",
    "Only the original state",
    1,
    "The state must capture all relevant information. If age matters, you may need separate age states.",
  ],
  [
    "Two active independent units each fail at 0.01/h. What is the first failure rate?",
    "0.02/h",
    "0.0001/h",
    "0.01/h",
    0,
    "Either unit can fail first. Add their rates while both are working.",
  ],
  [
    "What is the most direct effect of better inspection in FMEA?",
    "Lower severity",
    "Higher occurrence",
    "Lower detection rating",
    2,
    "Inspection makes an existing fault easier to catch. It does not change the harm if missed.",
  ],
  [
    "S = 9, O = 2 and D = 3. What is the RPN?",
    "14",
    "54",
    "93",
    1,
    "Multiply 9 × 2 × 3 = 54. Review the high severity separately.",
  ],
  [
    "Which gate describes losing power only when both supplies fail?",
    "AND",
    "OR",
    "Neither",
    0,
    "Both failures are necessary. Either supply alone can maintain power.",
  ],
  [
    "Two independent faults have probabilities 0.1 and 0.2. What is their OR probability?",
    "0.02",
    "0.30",
    "0.28",
    2,
    "Add 0.1 and 0.2, then subtract their overlap of 0.02.",
  ],
  [
    "Two lights share one fuse. What could defeat both at once?",
    "One bulb aging",
    "The shared fuse opening",
    "Replacing a bulb",
    1,
    "A shared fuse can interrupt both paths at once, violating independence.",
  ],
  [
    "Which change best protects against a shared power outage?",
    "A third light on the same circuit",
    "Brighter bulbs",
    "An independent backup supply",
    2,
    "An independent supply removes the shared power source as a single point of failure.",
  ],
];
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem("ae6046-" + key)) ?? fallback;
  } catch {
    return fallback;
  }
};
function save(key, value) {
  try {
    localStorage.setItem("ae6046-" + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
let done = read("done", []),
  q = 0,
  answers = [],
  choice = -1,
  checked = false;
const main = $("main"),
  button = (s, action) =>
    `<button class="btn" onclick="${action}">${s} ${icon("arrow")}</button>`;
function go(page) {
  location.hash = page;
}
function header(page) {
  $("#bar").innerHTML =
    `<button class="brand" onclick="go('Overview')">${icon("shield")}SafetyLab</button><nav>${["Overview", "Lessons", "Practice", "Formulas", "Notes"].map((n) => `<button class="${n === page ? "active" : ""}" onclick="go('${n}')">${icon(n)}${n}</button>`).join("")}</nav><div class="progress flex"><div class="ring" style="--p:${done.length * 20}%"><div>${done.length * 20}%</div></div><span>My progress</span></div>`;
}
function list() {
  return `<section><div class="flex"><h2>Learning path</h2><span class="muted">${done.length} of 5 complete</span></div>${topics.map(([name, key, bg, fg], i) => `<button class="row" onclick="go('lesson${i}')"><span class="tile" style="--bg:${bg};--fg:${fg}">${icon(key)}</span><span><small style="color:${fg}">Lesson 0${i + 1}${done.includes(i) ? " · ✓ Complete" : ""}</small><b>${name}</b></span>${icon("next")}</button>`).join("")}</section>`;
}
function quiz(full = false) {
  let target = $(".quiz");
  if (q === questions.length) {
    target.innerHTML = `<h2>Practice complete</h2><p>You scored ${answers.filter(Boolean).length} out of ${q}.</p>${button("Try again", "restart()")}`;
    return;
  }
  let [question, a, b, c, right, why] = questions[q];
  target.innerHTML = `<div class="flex"><h2>${icon("bolt")}${full ? "Practice quiz" : "Quick check"}</h2><span class="muted">${q + 1} / ${questions.length}</span></div><h3>${question}</h3>${[a, b, c].map((s, i) => `<button class="option ${i === choice ? "selected" : ""} ${checked ? (i === right ? "good" : i === choice ? "bad" : "") : ""}" ${checked ? "disabled" : ""} onclick="choice=${i};quiz(${full})"><i></i>${s}</button>`).join("")}${checked ? `<p role="status"><b>${choice === right ? "Correct!" : "Answer: " + [a, b, c][right] + "."}</b> ${why}</p>` : ""}<button class="btn" ${choice < 0 ? "disabled" : ""} onclick="advance(${full})">${checked ? (q === questions.length - 1 ? "See score" : "Next question") : "Check answer"}</button>`;
}
function advance(full) {
  if (checked) {
    answers.push(choice === questions[q][4]);
    q++;
    choice = -1;
    checked = false;
  } else checked = true;
  quiz(full);
}
function restart() {
  q = 0;
  answers = [];
  choice = -1;
  checked = false;
  quiz(location.hash === "#Practice");
}
const inputs = [
  [
    ["Failure rate λ per 1,000 hours", 1, 10, 2],
    ["Mission hours", 0, 1000, 300, 10],
  ],
  [
    ["Failures per 100 hours", 1, 20, 2],
    ["Repairs per 100 hours", 1, 50, 8],
  ],
  [
    ["Severity", 1, 10, 8],
    ["Occurrence", 1, 10, 4],
    ["Detection", 1, 10, 5],
  ],
  [
    ["Fault A (%)", 0, 100, 10],
    ["Fault B (%)", 0, 100, 20],
  ],
  [
    ["Failure per channel if supply works (%)", 0, 100, 10],
    ["Shared supply failure (%)", 0, 100, 2],
    ["Number of channels", 1, 5, 2],
  ],
];
const pct = (x) => (100 * x).toFixed(2) + "%";
function lab(i) {
  let [a, b, c] = [...document.querySelectorAll("input")].map((el) => {
    el.previousElementSibling.textContent = el.value;
    return +el.value;
  });
  let chart = "",
    result = "";
  if (i === 0) {
    const y = (t) => 175 - 150 * Math.exp((-a * t) / 1000);
    chart = `<svg class="plot" viewBox="0 0 510 217" role="img" aria-label="Reliability declines with mission length"><g font-size="13" fill="#536885">${[0, 50, 100].map((v) => `<text x="2" y="${180 - v * 1.5}">${v}%</text><path stroke="#dce6f3" d="M46 ${175 - v * 1.5}h440"/>`).join("")}<text x="45" y="200">0 h</text><text x="248" y="200">500 h</text><text x="443" y="200">1000 h</text></g><polyline stroke="#1762d9" fill="none" stroke-width="3" points="${Array.from({ length: 101 }, (_, j) => [46 + 4.4 * j, y(j * 10)].join(",")).join(" ")}"/><path d="M${46 + 0.44 * b} 175V${y(b)}" stroke="orange" stroke-dasharray="5 4"/><circle cx="${46 + 0.44 * b}" cy="${y(b)}" r="6" fill="coral"/></svg>`;
    result = `R = e<sup>−${a / 1000} × ${b}</sup> = ${pct(Math.exp((-a * b) / 1000))}. MTTF ≈ ${(1000 / a).toFixed(1)} h.`;
  } else if (i === 1) {
    chart = `<svg class="plot" viewBox="0 0 420 130" role="img" aria-label="Working and failed states"><circle cx="61" cy="65" r="49" fill="#d8f7ed"/><circle cx="359" cy="65" r="49" fill="#ffe6de"/><g text-anchor="middle" fill="#19375b"><text x="61" y="70">Working</text><text x="359" y="70">Failed</text><text x="210" y="31">λ = ${a / 100}/h</text><text x="210" y="110">μ = ${b / 100}/h</text></g><path stroke="#2161cb" stroke-width="3" fill="none" d="M115 44H305l-10-7m10 7-10 7M305 85H115l10-7m-10 7 10 7"/></svg>`;
    result = `Long-run availability = ${b}/(${a} + ${b}) = ${pct(b / (a + b))}`;
  } else {
    const bars = (arr) =>
      arr
        .map(
          ([label, v, max]) =>
            `<div style="margin:16px 0">${label} · ${max ? v : pct(v)}<div style="background:#edf2fa;border-radius:8px"><div style="height:12px;background:#276cd9;border-radius:8px;width:${(100 * v) / (max || 1)}%"></div></div></div>`,
        )
        .join("");
    if (i === 2) {
      chart = bars([["RPN out of 1,000", a * b * c, 1000]]);
      result = `${a} × ${b} × ${c} = ${a * b * c}. Try lowering detection while keeping severity fixed.`;
    }
    if (i === 3) {
      a /= 100;
      b /= 100;
      chart = bars([
        ["AND · both faults", a * b],
        ["OR · at least one", a + b - a * b],
      ]);
      result =
        "Overlap = " +
        pct(a * b) +
        ". Subtract this once when adding the two probabilities.";
    }
    if (i === 4) {
      a /= 100;
      b /= 100;
      chart = bars([
        ["Independent channels only", a ** c],
        ["Including shared supply", b + (1 - b) * a ** c],
      ]);
      result = `Total = ${b} + (1 − ${b}) × ${a}<sup>${c}</sup>. Even perfect lights cannot overcome a supply outage.`;
    }
  }
  $("#out").innerHTML = chart + '<div class="result">' + result + "</div>";
}
function toggleDone(i) {
  done = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
  save("done", done);
  header("Lessons");
  $("#mark").textContent = done.includes(i)
    ? "✓ Completed · Undo"
    : "Mark complete";
}
function lesson(i) {
  const [name, , , , file, page, pages, intro, formula, detail, example, tip] =
    topics[i];
  main.innerHTML = `<article><button class="back" onclick="go('Lessons')">← All lessons</button><div class="tag">Lesson 0${i + 1} of 05</div><h1>${name}</h1><p>${intro}</p><div class="card"><h2>How it works</h2><div class="math">${formula}</div><p>${detail}</p><h3>Worked example</h3><p>${example}</p></div><div class="card"><h2>Try it yourself</h2>${inputs[i].map(([label, min, max, v, step]) => `<label>${label} · <output>${v}</output><input type="range" min="${min}" max="${max}" value="${v}" step="${step || 1}" oninput="lab(${i})"></label>`).join("")}<div id="out" aria-live="polite"></div></div><div class="card"><h3>Exam tip</h3><p>${tip}</p><a target="_blank" rel="noopener" href="https://github.com/abiellyuman/Final-Exam-Preparation---System-Safety-Engineering/blob/main/W08-14/W08-14/${encodeURIComponent(file)}.pdf#page=${page}">Lecture ${file.slice(0, 2)} · PDF pages ${pages} ↗</a></div><br><div class="flex wrap"><button id="mark" onclick="toggleDone(${i})">${done.includes(i) ? "✓ Completed · Undo" : "Mark complete"}</button>${button(i === 4 ? "Practice" : "Next lesson", i === 4 ? "go('Practice')" : "go('lesson" + (i + 1) + "')")}</div></article>`;
  lab(i);
}
function render() {
  let page = location.hash.slice(1) || "Overview",
    isLesson = /^lesson[0-4]$/.test(page);
  header(isLesson ? "Lessons" : page);
  if (isLesson) lesson(+page.at(-1));
  else if (page === "Lessons")
    main.innerHTML = "<article>" + list() + "</article>";
  else if (page === "Practice") {
    main.innerHTML = '<article><div class="card quiz"></div></article>';
    quiz(true);
  } else if (page === "Formulas")
    main.innerHTML = `<article><h1>Formula sheet</h1><p>Use probabilities between 0 and 1. Match the time units before substituting values.</p>${topics.map(([name, , , , , , , , f, d], i) => `<div class="card"><h2>${name}</h2><div class="math">${f}</div><p>${d}</p><button class="back" onclick="go('lesson${i}')">Open example →</button></div>`).join("")}</article>`;
  else if (page === "Notes") {
    main.innerHTML = `<article><h1>My notes</h1><p>Notes and lesson progress stay in this browser. Download a copy to keep or transfer your notes.</p><textarea aria-label="Study notes" placeholder="What did you learn? Which examples should you revisit?"></textarea><div class="flex"><span role="status" id="status"></span><button class="btn" id="download">Download notes</button></div></article>`;
    const box = $("textarea");
    box.value = read("notes", "");
    box.oninput = () =>
      ($("#status").textContent = save("notes", box.value)
        ? "Saved locally"
        : "Storage unavailable");
    $("#download").onclick = () => {
      let a = document.createElement("a");
      a.download = "SafetyLab-notes.txt";
      a.href = URL.createObjectURL(
        new Blob([box.value], { type: "text/plain" }),
      );
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
  } else {
    let next = topics.findIndex((_, i) => !done.includes(i));
    main.innerHTML = `<section class="hero"><img src="jet.svg" alt=""><div class="tag">AE6046 &nbsp; / &nbsp; Final exam prep</div><h1>System Safety<br>Engineering</h1><p>Learn the basics, explore interactive models, and test your understanding one lesson at a time.</p>${button(next < 0 ? "Start practice" : done.length ? "Continue learning" : "Start learning", next < 0 ? "go('Practice')" : "go('lesson" + next + "')")}</section><div class="grid">${list()}<section class="card quiz"></section></div>`;
    quiz();
  }
  window.scrollTo(0, 0);
}
window.onhashchange = render;
render();
