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

export function renderQuiz(root, { paths: all, esc }) {
  const paths = all.filter((p) => p.num !== "00");
  const byId = new Map(all.map((p) => [p.id, p]));
  const LETTERS = "ABCDEFGHI";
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
  const progress = (n) => `<div class="quiz-bar bar accent" role="progressbar" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}" aria-valuenow="${n}"><span style="width:${(n / QUESTIONS.length) * 100}%"></span></div>`;

  function draw() {
    if (step === -1) {
      root.innerHTML = `
        <header class="page-head"><h1>Which tech career is right for you?</h1>
        <p>Eight short questions about what you enjoy and what you want from your career. You'll get your best-matching paths out of ${paths.length}, with the reasons for each.</p></header>
        <button class="btn primary" type="button" data-start>Start</button>`;
      return;
    }
    if (step >= QUESTIONS.length) return results();
    const Q = QUESTIONS[step];
    root.innerHTML = `
      <div class="quiz-top"><span>Question ${step + 1} of ${QUESTIONS.length}</span><span>Press a letter to answer</span></div>
      ${progress(step)}
      <h2>${esc(Q.q)}</h2>
      <div class="options">${Q.options.map(([, text], i) => `<button class="option" type="button" data-answer="${i}"><kbd>${LETTERS[i]}</kbd>${esc(text)}</button>`).join("")}</div>
      <div class="quiz-foot">${step > 0 ? `<button class="btn sm ghost" type="button" data-back>Back</button>` : "<span></span>"}<button class="btn sm ghost" type="button" data-restart>Start over</button></div>`;
  }

  function results() {
    localStorage.setItem("tcp:quiz", JSON.stringify({ answers }));
    const ranked = score();
    const top = ranked.slice(0, 3), more = ranked.slice(3, 9);
    const starts = [...new Set(top.map(({ p }) => (["design-and-creative", "marketing-content-and-community", "product-project-and-business"].includes(p.group) ? "00-digital-foundations" : "00-foundations")))];
    root.innerHTML = `
      ${progress(QUESTIONS.length)}
      <header class="page-head" style="margin-bottom:0"><h1>Your best matches</h1>
      <p>Based on your answers. Open a path to see exactly what to learn at each level.</p></header>
      <ol class="results">${top.map(({ p, why }, i) => `<li class="result">
        <span class="rank">${String(i + 1).padStart(2, "0")}</span>
        <div><h3>${esc(p.name)}</h3><p>${esc(p.focus)}</p><p class="why">Because you chose ${[...new Set(why)].slice(0, 3).map((x) => `“${esc(x)}”`).join(", ")}</p></div>
        <a class="btn sm" href="${p.href}">Open</a>
      </li>`).join("")}</ol>
      <h2 class="subhead">Also worth exploring</h2>
      <div class="more">${more.map(({ p }) => `<a href="${p.href}">${esc(p.name)}</a>`).join("")}</div>
      <p class="muted" style="margin-top:32px;font-size:14px">New to tech? Start with ${starts.map((s) => `<a class="link" href="${byId.get(s).href}">${esc(byId.get(s).name)}</a>`).join(" and ")}.</p>
      <div class="data-actions" style="margin-top:20px"><button class="btn sm" type="button" data-restart>Retake quiz</button><a class="btn sm ghost" href="../skill-tree/">View skill tree</a></div>`;
  }

  const answer = (i) => { answers[step] = i; step++; draw(); };
  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-start]") || e.target.closest("[data-restart]")) { localStorage.removeItem("tcp:quiz"); answers = []; step = 0; draw(); return; }
    const a = e.target.closest("[data-answer]");
    if (a) answer(+a.dataset.answer);
    if (e.target.closest("[data-back]")) { step--; draw(); }
  });
  const onKey = (e) => {
    if (!document.body.contains(root)) return document.removeEventListener("keydown", onKey);
    if (step < 0 || step >= QUESTIONS.length || e.metaKey || e.ctrlKey || e.altKey) return;
    const i = LETTERS.indexOf(e.key.toUpperCase());
    if (i >= 0 && i < QUESTIONS[step].options.length) answer(i);
  };
  document.addEventListener("keydown", onKey);
  draw();
}
