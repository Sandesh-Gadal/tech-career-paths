import { parseReadme, parsePath, itemsOf, LEVELS, prerequisites } from "./parser.js";
import { renderTree } from "./tree.js";
import { renderQuiz } from "./quiz.js";

const REPO = "https://github.com/Sandesh-Gadal/tech-career-paths";
const STORE = "tcp:progress:v1";
const COLORS = ["#6366f1", "#a855f7", "#0ea5e9", "#ef4444", "#14b8a6", "#64748b", "#eab308", "#84cc16", "#ec4899", "#f97316", "#a0714f", "#22c55e"];
const LEVEL_DESC = { beginner: "Job-ready junior", intermediate: "Independent mid-level", advanced: "Senior depth" };
const FOUNDATIONS = [
  { slug: "00-foundations", num: "00", name: "Foundations", focus: "The base for every engineering, data, AI and security path", buildsOn: "", group: "foundations" },
  { slug: "00-digital-foundations", num: "00", name: "Digital Foundations", focus: "The base for design, content, marketing, product and support paths", buildsOn: "", group: "foundations" },
];
const START = { id: "foundations", name: "Start here", paths: FOUNDATIONS };
const NON_CODE_GROUPS = ["design-and-creative", "marketing-content-and-community", "product-project-and-business"];

const S = {
  groups: [], meta: new Map(), parsed: new Map(), items: new Map(),
  done: new Set(JSON.parse(localStorage.getItem(STORE) || "[]")),
  q: "", area: "all", hideDone: localStorage.getItem("tcp:hideDone") === "1",
};
const $main = document.getElementById("main");

/* ---------- helpers ---------- */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function inline(md) {
  let s = esc(md);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
    const m = href.match(/(?:^|\/)(\d\d-[a-z0-9-]+)\.md$/);
    return m ? `<a href="#/path/${m[1]}">${text}</a>` : `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
  });
  return s;
}
const plain = (md) => String(md).replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const colorOf = (id) => (id === "foundations" ? "#a1a1aa" : COLORS[Math.max(0, S.groups.findIndex((g) => g.id === id)) % COLORS.length]);
const groupOf = (id) => (id === "foundations" ? START : S.groups.find((g) => g.id === id));
const allPaths = () => [...FOUNDATIONS, ...S.groups.flatMap((g) => g.paths)];
const save = () => localStorage.setItem(STORE, JSON.stringify([...S.done]));
const fmt = (n) => n.toLocaleString("en-US");

function tally(items) {
  const done = items.filter((i) => S.done.has(i.id)).length;
  return { done, total: items.length, pct: items.length ? Math.round((done / items.length) * 100) : 0 };
}
const stats = (slug, level) => tally((S.items.get(slug) || []).filter((i) => !level || i.level === level));
const totals = () => tally([...S.items.values()].flat());
const groupStats = (id) => tally((groupOf(id)?.paths || []).flatMap((p) => S.items.get(p.slug) || []));
function progOf(key) {
  if (key === "__all") return totals();
  if (key.startsWith("group:")) return groupStats(key.slice(6));
  const [slug, level] = key.split("|");
  return stats(slug, level);
}

const ICON = {
  chev: `<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  link: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>`,
  edit: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  print: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/></svg>`,
};

const bar = (pct, cls = "", key = "") =>
  `<div class="bar ${cls}" ${key ? `data-prog-bar="${esc(key)}"` : ""} role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>`;
const pctText = (key, pct) => `<span data-prog-text="${esc(key)}">${pct}%</span>`;
const countText = (key, s) => `<span data-prog-text="${esc(key)}" data-fmt="count">${s.done}/${s.total}</span>`;

function refreshProgress() {
  document.querySelectorAll("[data-prog-bar]").forEach((el) => {
    const { pct } = progOf(el.dataset.progBar);
    el.firstElementChild.style.width = pct + "%"; el.setAttribute("aria-valuenow", pct);
  });
  document.querySelectorAll("[data-prog-text]").forEach((el) => {
    const s = progOf(el.dataset.progText);
    el.textContent = el.dataset.fmt === "count" ? `${s.done}/${s.total}` : el.dataset.fmt === "long" ? `${fmt(s.done)} of ${fmt(s.total)}` : `${s.pct}%`;
  });
}
let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ---------- data ---------- */
async function load() {
  const res = await fetch("README.md");
  if (!res.ok) throw new Error("README.md not found");
  S.groups = parseReadme(await res.text()).map((g) => ({ ...g, name: g.name.trim() }));
  allPaths().forEach((p) => S.meta.set(p.slug, p));
  await Promise.all(allPaths().map(async (p) => {
    const r = await fetch(`paths/${p.slug}.md`);
    const parsed = parsePath(r.ok ? await r.text() : "", p.slug);
    S.parsed.set(p.slug, parsed);
    S.items.set(p.slug, itemsOf(parsed));
  }));
}

/* ---------- router ---------- */
function route() {
  const [view, arg] = location.hash.replace(/^#\/?/, "").split("/");
  const nav = view === "path" ? "home" : view || "home";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const on = a.dataset.nav === nav;
    a.classList.toggle("active", on);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  if (view === "path" && S.meta.has(arg)) renderPath(arg);
  else if (view === "tree") renderTreeView();
  else if (view === "quiz") renderQuizView();
  else if (view === "progress") renderProgress();
  else renderHome();
  window.scrollTo(0, 0);
}

/* ---------- home ---------- */
function row(p, sub) {
  const s = stats(p.slug);
  return `<li><a class="row" href="#/path/${p.slug}">
    <span class="num">${p.num}</span>
    <span class="title"><b>${esc(p.name)}</b><span>${sub || esc(p.focus)}</span></span>
    <span class="row-prog">${bar(s.pct, "", p.slug)}<small>${pctText(p.slug, s.pct)}</small></span>
    ${ICON.chev}
  </a></li>`;
}
function renderHome() {
  document.title = "Tech Career Paths";
  const t = totals();
  const pathCount = S.groups.reduce((n, g) => n + g.paths.length, 0);
  const areas = [START, ...S.groups];
  $main.innerHTML = `
    <section class="intro">
      <div>
        <h1>Tech Career Paths</h1>
        <p>Structured roadmaps for ${pathCount} roles in software, AI, security, design, marketing and product. Each one lists what to learn at beginner, intermediate and advanced level, and tracks your progress as you go.</p>
        <div class="figures">
          <div class="figure"><b>${pathCount}</b><span>Career paths</span></div>
          <div class="figure"><b>${fmt(t.total)}</b><span>Concepts</span></div>
          <div class="figure"><b>${S.groups.length}</b><span>Areas</span></div>
          <div class="figure"><b>${pctText("__all", t.pct)}</b><span>Your progress</span></div>
        </div>
      </div>
      <div class="intro-actions">
        <a class="btn primary" href="#/quiz">Find your path</a>
        <a class="btn" href="#/tree">Skill tree</a>
      </div>
    </section>
    <div class="browse">
      <aside class="sidebar" aria-label="Areas">
        <h2>Areas</h2>
        <ul class="area-list">
          <li><button class="area-btn" type="button" data-area="all" aria-pressed="${S.area === "all"}"><span class="name">All paths</span><span class="count">${pathCount + 2}</span></button></li>
          ${areas.map((g) => `<li><button class="area-btn" type="button" data-area="${g.id}" aria-pressed="${S.area === g.id}"><span class="dot" style="--c:${colorOf(g.id)}"></span><span class="name">${esc(g.name)}</span><span class="count">${g.paths.length}</span></button></li>`).join("")}
        </ul>
      </aside>
      <div>
        <label class="sr-only" for="area-select">Area</label>
        <select class="area-select" id="area-select">
          <option value="all">All areas</option>
          ${areas.map((g) => `<option value="${g.id}" ${S.area === g.id ? "selected" : ""}>${esc(g.name)}</option>`).join("")}
        </select>
        <div class="search">${ICON.search}
          <label class="sr-only" for="q">Search paths and concepts</label>
          <input id="q" type="search" placeholder="Search ${pathCount} paths and ${fmt(t.total)} concepts" value="${esc(S.q)}" autocomplete="off" spellcheck="false">
          <kbd>/</kbd>
        </div>
        <div id="results"></div>
      </div>
    </div>`;
  renderResults();
  const q = document.getElementById("q");
  q.addEventListener("input", () => { S.q = q.value; renderResults(); });
  document.getElementById("area-select").addEventListener("change", (e) => setArea(e.target.value));
}
function setArea(id) {
  S.area = id;
  document.querySelectorAll("[data-area]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.area === id));
  const sel = document.getElementById("area-select"); if (sel) sel.value = id;
  renderResults();
}
function search(p, terms) {
  const parsed = S.parsed.get(p.slug);
  const meta = `${p.name} ${p.focus} ${parsed?.info["Common job titles"] || ""}`.toLowerCase();
  const hits = [];
  if (parsed) for (const l of LEVELS) for (const t of parsed.levels[l.key]?.topics || []) for (const c of [t.name, ...t.concepts]) {
    const lc = plain(c).toLowerCase();
    if (terms.every((x) => lc.includes(x))) hits.push(plain(c));
  }
  return { inMeta: terms.every((x) => meta.includes(x)), hits: [...new Set(hits)] };
}
function renderResults() {
  const box = document.getElementById("results");
  const terms = S.q.toLowerCase().split(/\s+/).filter(Boolean);
  const areas = [START, ...S.groups].filter((g) => S.area === "all" || g.id === S.area);
  let html = "";
  if (!terms.length && S.area === "all") {
    const started = allPaths().filter((p) => stats(p.slug).done > 0).sort((a, b) => stats(b.slug).pct - stats(a.slug).pct).slice(0, 5);
    if (started.length) html += `<section class="group continue"><h2 class="group-h">Continue learning <span class="count">${started.length}</span></h2><ul class="rows">${started.map((p) => row(p)).join("")}</ul></section>`;
  }
  let shown = 0;
  for (const g of areas) {
    let list = g.paths.map((p) => ({ p, m: terms.length ? search(p, terms) : { inMeta: true, hits: [] } })).filter(({ m }) => m.inMeta || m.hits.length);
    if (terms.length) list.sort((a, b) => b.m.inMeta - a.m.inMeta || b.m.hits.length - a.m.hits.length);
    if (!list.length) continue;
    shown += list.length;
    html += `<section class="group"><h2 class="group-h">${esc(g.name)} <span class="count">${list.length}</span></h2><ul class="rows">${list.map(({ p, m }) => {
      const sub = !m.inMeta && m.hits.length ? `<span class="hit">${m.hits.length} matching concept${m.hits.length > 1 ? "s" : ""}</span> · ${esc(m.hits.slice(0, 3).join(", "))}` : "";
      return row(p, sub);
    }).join("")}</ul></section>`;
  }
  box.innerHTML = shown ? html : `<p class="empty">Nothing matches “${esc(S.q)}”. Try a broader term.</p>`;
}

/* ---------- path page ---------- */
function check(id, text, label) {
  const on = S.done.has(id);
  return `<button type="button" class="concept" role="checkbox" aria-checked="${on}" data-id="${esc(id)}"${label ? ` aria-label="${esc(label)}"` : ""}><span class="box" aria-hidden="true"></span>${text ? `<span>${inline(text)}</span>` : ""}</button>`;
}
function renderPath(slug) {
  const p = S.parsed.get(slug), m = S.meta.get(slug);
  if (!p?.title) { $main.innerHTML = `<p class="empty">This path couldn't be loaded. <a class="link" href="#/">Back to all paths</a></p>`; return; }
  document.title = `${plain(p.title)} · Tech Career Paths`;
  const g = groupOf(m.group);
  const list = allPaths(), idx = list.findIndex((x) => x.slug === slug);
  const prev = list[idx - 1], next = list[idx + 1];
  const s = stats(slug);
  const levels = LEVELS.filter((l) => p.levels[l.key]);

  const levelHtml = levels.map((l) => {
    const lv = p.levels[l.key], key = `${slug}|${l.key}`;
    const topics = lv.topics.map((t, ti) => {
      const ids = t.concepts.map((c) => `${slug}|${l.key}|${t.name}|${c}`);
      const complete = ids.every((id) => S.done.has(id));
      return `<div class="topic${complete ? " complete" : ""}" data-topic="${l.key}-${ti}">
        <div class="topic-h"><h3>${inline(t.name)}</h3><button class="topic-all" type="button" data-topic-all="${l.key}-${ti}">${complete ? "Clear" : "Mark all"}</button></div>
        <div class="concepts">${t.concepts.map((c, ci) => check(ids[ci], c)).join("")}</div>
      </div>`;
    }).join("");
    return `<section class="level" id="lvl-${l.key}" aria-labelledby="h-${l.key}">
      <div class="level-h"><span class="dot ${l.key}"></span><h2 id="h-${l.key}">${l.label}</h2><span class="desc">${LEVEL_DESC[l.key]}</span><span class="tally">${countText(key, stats(slug, l.key))}</span></div>
      ${bar(stats(slug, l.key).pct, l.key, key)}
      ${topics}
      ${lv.build ? `<div class="project"><span class="label">Project</span>${check(`${slug}|${l.key}|__build`, lv.build)}</div>` : ""}
    </section>`;
  }).join("");

  const sections = [];
  if (p.aiImpact.length) sections.push(["sec-ai", "How AI is changing this role", `<div class="ai-grid">${p.aiImpact.map((a) => `<div><b>${esc(a.label)}</b>${inline(a.text)}</div>`).join("")}</div>`]);
  if (p.tools.length) sections.push(["sec-tools", "Key tools", `<dl class="tools">${p.tools.map((t) => `<div><dt>${esc(t.category)}</dt><dd>${t.items.map(inline).join(", ")}</dd></div>`).join("")}</dl>`]);
  if (p.mastery.length) sections.push(["sec-mastery", "You've mastered it when", `<div class="mastery">${p.mastery.map((x) => check(`${slug}|mastery|${x}`, x)).join("")}</div>`]);

  $main.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Paths</a><span class="sep">/</span><span>${esc(g?.name || "")}</span></nav>
    <div class="doc">
      <header class="doc-head">
          <span class="eyebrow"><span class="dot" style="--c:${colorOf(m.group)}"></span>${m.num === "00" ? "Start here" : `Path ${m.num}`}</span>
          <h1>${esc(plain(p.title))}</h1>
          <p class="summary">${inline(p.summary)}</p>
          <dl class="meta">${Object.entries(p.info).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${inline(v)}</dd>`).join("")}</dl>
      </header>
      <article class="doc-body">
        <div id="levels" class="${S.hideDone ? "hide-done" : ""}">${levelHtml}</div>
        ${sections.map(([id, title, body]) => `<section class="doc-section" id="${id}"><h2>${title}</h2>${body}</section>`).join("")}
        <nav class="pager" aria-label="More paths">
          ${prev ? `<a href="#/path/${prev.slug}"><small>Previous</small><b>${esc(prev.name)}</b></a>` : ""}
          ${next ? `<a class="next" href="#/path/${next.slug}"><small>Next</small><b>${esc(next.name)}</b></a>` : ""}
        </nav>
      </article>
      <aside class="aside" aria-label="Your progress">
        <div>
          <h2>Progress</h2>
          <div class="big-pct">${pctText(slug, s.pct)}</div>
          <p class="sub"><span data-prog-text="${slug}" data-fmt="long">${fmt(s.done)} of ${fmt(s.total)}</span> items</p>
          <div class="lvl-prog">${levels.map((l) => `<a href="#/path/${slug}" data-goto="lvl-${l.key}"><span>${l.label}</span><small>${pctText(`${slug}|${l.key}`, stats(slug, l.key).pct)}</small>${bar(stats(slug, l.key).pct, l.key, `${slug}|${l.key}`)}</a>`).join("")}</div>
        </div>
        <div class="toc-block">
          <h2>On this page</h2>
          <ul class="toc">${levels.map((l) => `<li><a href="#/path/${slug}" data-goto="lvl-${l.key}">${l.label}</a></li>`).join("")}${sections.map(([id, title]) => `<li><a href="#/path/${slug}" data-goto="${id}">${title}</a></li>`).join("")}</ul>
        </div>
        <div class="aside-actions">
          <label class="toggle"><input type="checkbox" id="hide-done" ${S.hideDone ? "checked" : ""}> Hide completed</label>
          <button class="btn sm ghost" type="button" data-copy-link>${ICON.link} Copy link</button>
          <button class="btn sm ghost" type="button" data-print>${ICON.print} Print checklist</button>
          <a class="btn sm ghost" href="${REPO}/blob/main/paths/${slug}.md" target="_blank" rel="noopener">${ICON.edit} Suggest an edit</a>
        </div>
      </aside>
    </div>`;
  document.getElementById("hide-done").addEventListener("change", (e) => {
    S.hideDone = e.target.checked; localStorage.setItem("tcp:hideDone", S.hideDone ? "1" : "0");
    document.getElementById("levels").classList.toggle("hide-done", S.hideDone);
  });
}
function setDone(ids, on) {
  const before = new Map();
  ids.forEach((id) => { const [slug, level] = id.split("|"); const k = `${slug}|${level}`; if (!before.has(k)) before.set(k, stats(slug, level).pct); });
  ids.forEach((id) => {
    on ? S.done.add(id) : S.done.delete(id);
    document.querySelectorAll(`[data-id="${CSS.escape(id)}"]`).forEach((el) => el.setAttribute("aria-checked", on));
  });
  save();
  document.querySelectorAll(".topic").forEach((t) => {
    const complete = [...t.querySelectorAll(".concept")].every((c) => c.getAttribute("aria-checked") === "true");
    t.classList.toggle("complete", complete);
    const b = t.querySelector(".topic-all"); if (b) b.textContent = complete ? "Clear" : "Mark all";
  });
  refreshProgress();
  for (const [k, was] of before) {
    const [slug, level] = k.split("|");
    if (was < 100 && stats(slug, level).pct === 100) {
      const name = S.meta.get(slug)?.name, lv = LEVELS.find((l) => l.key === level);
      toast(lv ? `${lv.label} level complete · ${name}` : `Mastery checklist complete · ${name}`);
    }
  }
}

/* ---------- tree ---------- */
function graphData() {
  const numToSlug = {};
  S.groups.forEach((g) => g.paths.forEach((p) => (numToSlug[p.num] = p.slug)));
  const nodes = allPaths().map((p) => ({ id: p.slug, num: p.num, name: p.name, group: p.group, color: colorOf(p.group) }));
  const edges = [];
  S.groups.forEach((g) => g.paths.forEach((p) => {
    const fallback = NON_CODE_GROUPS.includes(g.id) ? "00-digital-foundations" : "00-foundations";
    prerequisites(p.buildsOn, numToSlug, fallback).forEach((src) => src !== p.slug && edges.push({ source: src, target: p.slug }));
  }));
  return { nodes, edges };
}
function renderTreeView() {
  document.title = "Skill tree · Tech Career Paths";
  const { nodes, edges } = graphData();
  $main.innerHTML = `
    <header class="page-head"><h1>Skill tree</h1><p>How the paths connect. Each arrow points from what to learn first to where it leads. Hover a path to trace its route, or select it for details.</p></header>
    <div class="legend" role="group" aria-label="Show or hide areas">${[START, ...S.groups].map((g) => `<button type="button" data-legend="${g.id}" aria-pressed="true"><span class="dot" style="--c:${colorOf(g.id)}"></span>${esc(g.name)}</button>`).join("")}</div>
    <div class="tree-wrap" id="tree"><span class="tree-hint">Scroll to zoom · Drag to pan</span></div>`;
  const li = (arr) => arr.length ? `<ul>${arr.map((x) => `<li><a href="#/path/${x.slug}">${esc(x.name)}</a></li>`).join("")}</ul>` : `<p class="muted" style="margin:0">None. This is a starting point.</p>`;
  renderTree(document.getElementById("tree"), {
    nodes, edges,
    pctOf: (id) => stats(id).pct,
    describe: (id) => {
      const m = S.meta.get(id), st = stats(id);
      const before = edges.filter((e) => e.target === id).map((e) => S.meta.get(e.source));
      const after = edges.filter((e) => e.source === id).map((e) => S.meta.get(e.target));
      return `<span class="eyebrow"><span class="dot" style="--c:${colorOf(m.group)}"></span>${esc(groupOf(m.group)?.name || "")}</span>
        <h3>${esc(m.name)}</h3><p class="muted" style="margin:0 0 12px">${esc(m.focus)}</p>
        ${bar(st.pct, "accent")}<p class="muted" style="margin:6px 0 0;font-size:13px">${st.pct}% complete</p>
        <h4>Learn first</h4>${li(before)}
        <h4>Leads to</h4>${li(after.slice(0, 10))}${after.length > 10 ? `<p class="muted" style="margin:6px 0 0;font-size:13px">and ${after.length - 10} more</p>` : ""}
        <p style="margin:16px 0 0"><a class="btn sm primary" href="#/path/${id}">Open path</a></p>`;
    },
  });
}

/* ---------- quiz ---------- */
function renderQuizView() {
  document.title = "Find your path · Tech Career Paths";
  $main.innerHTML = `<div class="quiz" id="quiz"></div>`;
  renderQuiz(document.getElementById("quiz"), { meta: S.meta, groups: S.groups, esc });
}

/* ---------- progress ---------- */
function renderProgress() {
  document.title = "Progress · Tech Career Paths";
  const t = totals();
  const started = allPaths().filter((p) => stats(p.slug).done > 0).sort((a, b) => stats(b.slug).pct - stats(a.slug).pct);
  const completed = allPaths().filter((p) => stats(p.slug).pct === 100).length;
  $main.innerHTML = `
    <header class="page-head"><h1>Progress</h1><p>Saved in this browser only. Export a backup to keep it safe or move it to another device.</p>
      <div class="data-actions">
        <button class="btn sm" type="button" id="export">Export</button>
        <label class="btn sm" style="cursor:pointer">Import<input type="file" id="import" accept="application/json" hidden></label>
        <button class="btn sm danger" type="button" id="reset">Reset</button>
      </div></header>
    <div class="stats-row">
      <div><b>${pctText("__all", t.pct)}</b><span>Overall</span></div>
      <div><b><span data-prog-text="__all" data-fmt="long">${fmt(t.done)} of ${fmt(t.total)}</span></b><span>Items done</span></div>
      <div><b>${started.length}</b><span>Paths started</span></div>
      <div><b>${completed}</b><span>Paths completed</span></div>
    </div>
    <h2 class="section-h">By area</h2>
    <table class="area-table"><tbody>${[START, ...S.groups].map((g) => { const gs = groupStats(g.id); return `<tr><td><span class="area-name"><span class="dot" style="--c:${colorOf(g.id)}"></span>${esc(g.name)}</span></td><td>${bar(gs.pct, "", "group:" + g.id)}</td><td>${pctText("group:" + g.id, gs.pct)}</td></tr>`; }).join("")}</tbody></table>
    <h2 class="section-h">In progress</h2>
    ${started.length ? `<ul class="rows">${started.map((p) => row(p)).join("")}</ul>` : `<p class="empty">Nothing yet. <a class="link" href="#/quiz">Take the quiz</a> or <a class="link" href="#/path/00-foundations">start with Foundations</a>.</p>`}`;
  document.getElementById("export").onclick = () => {
    const blob = new Blob([JSON.stringify({ app: "tech-career-paths", version: 1, exported: new Date().toISOString(), done: [...S.done] }, null, 2)], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `tech-career-progress-${new Date().toISOString().slice(0, 10)}.json` });
    a.click(); URL.revokeObjectURL(a.href);
  };
  document.getElementById("import").onchange = async (e) => {
    try {
      const data = JSON.parse(await e.target.files[0].text());
      if (!Array.isArray(data.done)) throw new Error("bad file");
      data.done.forEach((id) => S.done.add(String(id))); save(); renderProgress(); toast(`Imported ${fmt(data.done.length)} items`);
    } catch { toast("That file isn't a valid progress export"); }
  };
  document.getElementById("reset").onclick = () => {
    if (confirm("Clear all progress in this browser? This can't be undone unless you've exported it.")) { S.done.clear(); save(); renderProgress(); toast("Progress cleared"); }
  };
}

/* ---------- events ---------- */
document.addEventListener("click", (e) => {
  const c = e.target.closest(".concept[data-id]");
  if (c) { setDone([c.dataset.id], c.getAttribute("aria-checked") !== "true"); return; }
  const ta = e.target.closest("[data-topic-all]");
  if (ta) {
    const ids = [...document.querySelector(`[data-topic="${ta.dataset.topicAll}"]`).querySelectorAll(".concept")].map((x) => x.dataset.id);
    setDone(ids, !ids.every((id) => S.done.has(id))); return;
  }
  const go = e.target.closest("[data-goto]");
  if (go) { e.preventDefault(); document.getElementById(go.dataset.goto)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
  const ar = e.target.closest("[data-area]");
  if (ar) { setArea(ar.dataset.area); return; }
  if (e.target.closest("[data-copy-link]")) navigator.clipboard?.writeText(location.href).then(() => toast("Link copied"));
  if (e.target.closest("[data-print]")) window.print();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) {
    const q = document.getElementById("q"); if (q) { e.preventDefault(); q.focus(); }
  }
});
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next; localStorage.setItem("tcp:theme", next);
});
window.addEventListener("storage", (e) => { if (e.key === STORE) { S.done = new Set(JSON.parse(e.newValue || "[]")); route(); } });
window.addEventListener("hashchange", route);

load().then(route).catch((err) => {
  console.error(err);
  $main.innerHTML = `<p class="empty">The career paths couldn't be loaded. If you opened this file directly, serve the folder over HTTP (for example <code>python3 -m http.server</code>), or read them on <a class="link" href="${REPO}">GitHub</a>.</p>`;
});
