// "Find your path" quiz: each answer adds weight to paths (by number) or whole areas (by group id).

const G = {
  web: "web-and-application-development", ai: "ai-and-machine-learning", data: "data", cyber: "cybersecurity",
  infra: "infrastructure-and-operations", low: "low-level-and-systems", games: "games-graphics-and-media-engineering",
  industry: "industry-and-domain-specific", design: "design-and-creative", marketing: "marketing-content-and-community",
  product: "product-project-and-business", quality: "quality-documentation-and-leadership",
};
const w = (paths = "", groups = [], weight = 2, groupWeight = 2) => ({ paths: paths.split(" ").filter(Boolean), weight, groups: groups.map((g) => G[g]), groupWeight });

const QUESTIONS = [
  { q: "Which of these sounds the most fun?", options: [
    ["🧑‍💻", "Building apps and websites people use", w("01 02 03 04", ["web"], 2, 3)],
    ["🤖", "Building things with AI", w("12 56", ["ai"], 2, 3)],
    ["📊", "Finding patterns and answers in data", w("10 40", ["data"], 1, 3)],
    ["🛡️", "Hacking, defending and investigating", w("", ["cyber"], 0, 3)],
    ["🎨", "Making things look and feel great", w("70 01", ["design"], 1, 3)],
    ["📣", "Creating content and growing an audience", w("", ["marketing"], 0, 3)],
    ["🧩", "Deciding what to build and organising people", w("35", ["product"], 1, 3)],
    ["🔧", "Hardware, robots and things that move", w("17 18 27 46", [], 3)],
    ["☁️", "Keeping big systems running smoothly", w("", ["infra"], 0, 3)],
  ] },
  { q: "How do you feel about writing code?", options: [
    ["💚", "I love it", w("19 37 28", ["web", "ai", "data", "cyber", "infra", "low", "games", "industry"], 1, 1)],
    ["🙂", "Some code is fine", w("10 40 21 05 43 59 77 83 89 90 88", ["data"], 2, 1)],
    ["🙅", "I'd rather not code", w("59 62 89", ["design", "marketing", "product"], 2, 3)],
  ] },
  { q: "Which part of a project excites you most?", options: [
    ["🎯", "Figuring out what users really need", w("70 71 85 86 88 76", [], 3)],
    ["🏗️", "Designing how the whole system fits together", w("26 37 07 08 02", [], 3)],
    ["🐛", "Hunting down a tricky problem", w("06 32 19 63 64 90", [], 3)],
    ["🚀", "Shipping it and seeing people use it", w("03 01 04 83 79", [], 3)],
    ["🔬", "Researching and experimenting", w("54 57 10 11 31", [], 3)],
  ] },
  { q: "How do you feel about maths?", options: [
    ["📐", "The more the better", w("54 11 30 31 10 29 69 27 52", [], 3)],
    ["👌", "It's okay in small doses", w("09 39 44 47", [], 1)],
    ["😅", "Not really my thing", w("", ["design", "marketing", "product", "web"], 0, 1)],
  ] },
  { q: "Something breaks at 2am. How do you feel?", options: [
    ["⚡", "Excited. I thrive under pressure", w("06 42 64 15 90 89", [], 2)],
    ["🧘", "I prefer calm, planned work", w("26 48 62 70 22 33", [], 2)],
    ["🤷", "Somewhere in between", w()],
  ] },
  { q: "Which world would you most like to work in?", options: [
    ["🎮", "Games and entertainment", w("16 23 29 74 73 47", [], 3)],
    ["💳", "Finance and money", w("45 20 62", [], 3)],
    ["🧬", "Health and science", w("53 30", [], 3)],
    ["🚗", "Cars, robots and factories", w("46 27 68 17", [], 3)],
    ["🌍", "Startups and internet products", w("03 83 85 12", ["web"], 2, 1)],
    ["🏢", "Big companies and enterprise", w("33 07 25 49 22", [], 2)],
  ] },
  { q: "What matters most in your career right now?", options: [
    ["💼", "Getting hired as fast as possible", w("01 21 89 78 50 59 03 72", [], 2)],
    ["📈", "The highest long-term ceiling", w("12 56 07 37 06 26 54 61", [], 2)],
    ["🏝️", "Freelance or remote freedom", w("50 79 72 75 77 80 03 70 73", [], 2)],
    ["🛡️", "Stability and long-term demand", w("22 43 33 62 14 07", [], 2)],
  ] },
  { q: "How do you like to work?", options: [
    ["🎧", "Deep focus on hard problems", w("19 28 37 54 63 69 29", [], 2)],
    ["🤝", "With people: teaching, presenting, collaborating", w("34 49 84 35 85 87 79", [], 2)],
    ["🔀", "A mix of both", w()],
  ] },
];

export function renderQuiz(root, { meta, groups, colorOf, esc }) {
  const paths = groups.flatMap((g) => g.paths);
  let answers = [], step = -1;
  const saved = JSON.parse(localStorage.getItem("tcp:quiz") || "null");
  if (saved && saved.answers?.length === QUESTIONS.length) { answers = saved.answers; step = QUESTIONS.length; }

  function score() {
    const s = new Map(paths.map((p) => [p.num, { p, score: 0, why: [] }]));
    answers.forEach((ai, qi) => {
      const [, text, wt] = QUESTIONS[qi].options[ai];
      paths.forEach((p) => {
        let add = 0;
        if (wt.paths.includes(p.num)) add += wt.weight;
        if (wt.groups.includes(p.group)) add += wt.groupWeight;
        if (add) { const e = s.get(p.num); e.score += add; e.why.push(text); }
      });
    });
    return [...s.values()].sort((a, b) => b.score - a.score || a.p.num.localeCompare(b.p.num));
  }

  function draw() {
    if (step === -1) {
      root.innerHTML = `<div class="card quiz-card">
        <span class="pill">8 quick questions · about 1 minute</span>
        <h1 style="margin-top:12px">✨ Find your path in tech</h1>
        <p class="muted">Answer honestly. There are no wrong answers. You'll get your top matches out of 90 career paths, with the reasons why.</p>
        <button class="btn primary" type="button" data-start>Start the quiz →</button></div>`;
      return;
    }
    if (step >= QUESTIONS.length) return results();
    const Q = QUESTIONS[step];
    root.innerHTML = `<div class="card quiz-card">
      <div class="quiz-progress" aria-hidden="true">${QUESTIONS.map((_, i) => `<span class="${i <= step ? "on" : ""}"></span>`).join("")}</div>
      <p class="muted" style="margin:0 0 4px;font-size:.88rem">Question ${step + 1} of ${QUESTIONS.length}</p>
      <h1>${esc(Q.q)}</h1>
      <div class="options">${Q.options.map(([emo, text], i) => `<button class="option" type="button" data-answer="${i}"><span class="emo" aria-hidden="true">${emo}</span>${esc(text)}</button>`).join("")}</div>
      ${step > 0 ? `<button class="btn small" type="button" data-back style="margin-top:16px">← Back</button>` : ""}
    </div>`;
    root.querySelector(".option")?.focus();
  }

  function results() {
    localStorage.setItem("tcp:quiz", JSON.stringify({ answers }));
    const ranked = score();
    const labels = ["Best match", "Great fit", "Strong fit"];
    const top = ranked.slice(0, 3), more = ranked.slice(3, 9);
    const starts = new Set(top.map(({ p }) => (["design-and-creative", "marketing-content-and-community", "product-project-and-business"].includes(p.group) ? "00-digital-foundations" : "00-foundations")));
    root.innerHTML = `<div class="card quiz-card">
      <span class="pill">Your results</span>
      <h1 style="margin-top:12px">Your top career paths</h1>
      <p class="muted" style="margin:0">Based on your answers. Open one to see exactly what to learn at each level.</p>
      ${top.map(({ p, why }, i) => `<div class="card result" style="border-left:4px solid ${colorOf(p.group)}">
        <span class="rank">${i + 1}</span>
        <div><h3>${esc(p.name)}</h3><p>${esc(p.focus)}</p><p style="font-size:.82rem">Because you chose: ${[...new Set(why)].slice(0, 3).map((x) => `“${esc(x)}”`).join(", ")}</p></div>
        <span class="match-badge">${labels[i]}</span>
        <a class="btn primary small" href="#/path/${p.slug}" style="grid-column:1/-1;justify-self:start">Start this path →</a>
      </div>`).join("")}
      <h2 class="section-title" style="margin-top:28px">Also worth exploring</h2>
      <div style="display:flex;flex-wrap:wrap;gap:8px">${more.map(({ p }) => `<a class="chip" href="#/path/${p.slug}">${esc(p.name)}</a>`).join("")}</div>
      <p class="muted" style="margin-top:22px">New to all of this? Begin with ${[...starts].map((s) => `<a href="#/path/${s}">${esc(meta.get(s).name)}</a>`).join(" and ")}.</p>
      <div class="actions-row"><button class="btn" type="button" data-retake>↺ Retake the quiz</button><a class="btn" href="#/tree">See them on the skill tree</a></div>
    </div>`;
  }

  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-start]")) { step = 0; answers = []; draw(); }
    const a = e.target.closest("[data-answer]");
    if (a) { answers[step] = +a.dataset.answer; step++; draw(); }
    if (e.target.closest("[data-back]")) { step--; draw(); }
    if (e.target.closest("[data-retake]")) { localStorage.removeItem("tcp:quiz"); answers = []; step = 0; draw(); }
  });
  draw();
}
