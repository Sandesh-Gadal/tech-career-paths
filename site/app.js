import { parseReadme, parsePath, itemsOf, LEVELS, prerequisites } from "./parser.js";
import { renderTree } from "./tree.js";
import { renderQuiz } from "./quiz.js";

const REPO = "https://github.com/Sandesh-Gadal/tech-career-paths";
const STORE = "tcp:progress:v1";
const COLORS = ["#6366f1", "#a855f7", "#0ea5e9", "#ef4444", "#14b8a6", "#64748b", "#eab308", "#84cc16", "#ec4899", "#f97316", "#a0714f", "#22c55e"];
const FOUNDATIONS = [
  { slug: "00-foundations", num: "00", name: "Foundations", focus: "The base for every engineering, data, AI and security path", buildsOn: "", group: "foundations" },
  { slug: "00-digital-foundations", num: "00", name: "Digital Foundations", focus: "The base for design, content, marketing, product and support paths", buildsOn: "", group: "foundations" },
];
const NON_CODE_GROUPS = ["design-and-creative", "marketing-content-and-community", "product-project-and-business"];

const S = {
  groups: [], meta: new Map(), parsed: new Map(), items: new Map(),
  done: new Set(JSON.parse(localStorage.getItem(STORE) || "[]")),
  q: "", group: "all", hideDone: localStorage.getItem("tcp:hideDone") === "1",
};
const $main = document.getElementById("main");

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function inline(md) {
  let s = esc(md);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
    const m = href.match(/(?:^|\/)(\d\d-[a-z0-9-]+)\.md$/);
    if (m) return `<a href="#/path/${m[1]}">${text}</a>`;
    return `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
  });
  return s;
}
const plain = (md) => md.replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const colorOf = (groupId) => {
  if (groupId === "foundations") return "#94a3b8";
  const i = S.groups.findIndex((g) => g.id === groupId);
  return COLORS[i % COLORS.length];
};
function save() { localStorage.setItem(STORE, JSON.stringify([...S.done])); }
function stats(slug, level) {
  const items = (S.items.get(slug) || []).filter((it) => !level || it.level === level);
  const done = items.filter((it) => S.done.has(it.id)).length;
  return { done, total: items.length, pct: items.length ? Math.round((done / items.length) * 100) : 0 };
}
function totals() {
  let done = 0, total = 0;
  for (const items of S.items.values()) { total += items.length; done += items.filter((i) => S.done.has(i.id)).length; }
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}
const ring = (pct, prog, extra = "") => `<div class="ring" style="--p:${pct}" data-prog-ring="${esc(prog)}" ${extra}><span>${pct}%</span></div>`;
const bar = (pct, cls = "", prog = "") => `<div class="bar ${cls}" ${prog ? `data-prog-bar="${esc(prog)}"` : ""} role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>`;
let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
function progKey(key) {
  if (key === "__all") return totals();
  if (key.startsWith("group:")) return groupStats(key.slice(6));
  const [slug, level] = key.split("|");
  return stats(slug, level);
}
function groupStats(id) {
  let done = 0, total = 0;
  const g = S.groups.find((x) => x.id === id);
  (g ? g.paths : []).forEach((p) => { const s = stats(p.slug); done += s.done; total += s.total; });
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}
function refreshProgress() {
  document.querySelectorAll("[data-prog-ring]").forEach((el) => {
    const { pct } = progKey(el.dataset.progRing);
    el.style.setProperty("--p", pct); el.querySelector("span").textContent = pct + "%";
  });
  document.querySelectorAll("[data-prog-bar]").forEach((el) => {
    const { pct } = progKey(el.dataset.progBar);
    el.firstElementChild.style.width = pct + "%"; el.setAttribute("aria-valuenow", pct);
  });
  document.querySelectorAll("[data-prog-text]").forEach((el) => {
    const s = progKey(el.dataset.progText);
    el.textContent = el.dataset.fmt === "count" ? `${s.done}/${s.total}` : `${s.pct}%`;
  });
}
function allPaths() { return [...FOUNDATIONS, ...S.groups.flatMap((g) => g.paths)]; }

/* ---------- loading ---------- */
async function load() {
  const readme = await fetch("README.md").then((r) => { if (!r.ok) throw new Error("README"); return r.text(); });
  S.groups = parseReadme(readme);
  allPaths().forEach((p) => S.meta.set(p.slug, p));
  await Promise.all(allPaths().map(async (p) => {
    const md = await fetch(`paths/${p.slug}.md`).then((r) => (r.ok ? r.text() : ""));
    const parsed = parsePath(md, p.slug);
    S.parsed.set(p.slug, parsed);
    S.items.set(p.slug, itemsOf(parsed));
  }));
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.replace(/^#\/?/, "");
  const [view, arg] = h.split("/");
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === (view || "home") || (view === "path" && a.dataset.nav === "home")));
  if (view === "path" && S.meta.has(arg)) renderPath(arg);
  else if (view === "tree") renderTreeView();
  else if (view === "quiz") renderQuizView();
  else if (view === "progress") renderProgress();
  else renderHome();
  window.scrollTo(0, 0);
}

/* ---------- home ---------- */
function pathCard(p, matchInfo = "") {
  const s = stats(p.slug);
  const lv = LEVELS.map((l) => bar(stats(p.slug, l.key).pct, l.key, `${p.slug}|${l.key}`)).join("");
  return `<a class="card path-card" href="#/path/${p.slug}" style="--g:${colorOf(p.group)}">
    <span class="num">${p.num === "00" ? "START HERE" : "#" + p.num}</span>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.focus || "")}</p>
    ${matchInfo ? `<span class="match">${matchInfo}</span>` : ""}
    <div class="levels" title="Beginner · Intermediate · Advanced">${lv}</div>
    <div class="meta"><span>${s.total} concepts</span><span data-prog-text="${p.slug}">${s.pct}%</span></div>
  </a>`;
}
function renderHome() {
  document.title = "Tech Career Paths · 90 roadmaps with progress tracking";
  const t = totals();
  const started = allPaths().filter((p) => stats(p.slug).done > 0).sort((a, b) => stats(b.slug).pct - stats(a.slug).pct);
  $main.innerHTML = `
    <section class="hero">
      <div>
        <h1>Find your path in tech.<br><em>Master it, level by level.</em></h1>
        <p>90 career roadmaps across software, AI, cybersecurity, design, marketing and product. Tick off concepts as you learn them and watch your progress grow.</p>
        <div class="hero-actions">
          <a class="btn primary" href="#/quiz">✨ Find my path</a>
          <a class="btn" href="#/tree">🌳 Explore the skill tree</a>
          <a class="btn" href="#/path/00-foundations">Start with Foundations</a>
        </div>
      </div>
      <div class="stats">
        <div class="card stat"><b>${S.groups.reduce((n, g) => n + g.paths.length, 0)}</b><span>career paths</span></div>
        <div class="card stat"><b>${t.total.toLocaleString()}</b><span>concepts to master</span></div>
        <div class="card stat"><b>${S.groups.length}</b><span>areas of tech</span></div>
        <div class="card stat"><b data-prog-text="__all">${t.pct}%</b><span>your overall progress</span></div>
      </div>
    </section>
    ${started.length ? `<h2 class="section-title">Continue learning <span class="count">${started.length} in progress</span></h2><div class="continue">${started.slice(0, 4).map((p) => pathCard(p)).join("")}</div>` : ""}
    <div class="toolbar">
      <label class="search"><span class="sr-only">Search paths and concepts</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="q" type="search" placeholder="Search 90 paths and ${t.total.toLocaleString()} concepts… try “Kubernetes”, “Figma” or “SEO”" value="${esc(S.q)}" autocomplete="off">
        <kbd>/</kbd>
      </label>
      <div class="chips" role="group" aria-label="Filter by area">
        <button class="chip" data-group="all" aria-pressed="${S.group === "all"}">All areas</button>
        ${S.groups.map((g) => `<button class="chip" data-group="${g.id}" aria-pressed="${S.group === g.id}">${g.emoji} ${esc(g.name)}</button>`).join("")}
      </div>
    </div>
    <div id="results"></div>`;
  renderResults();
  const q = document.getElementById("q");
  q.addEventListener("input", () => { S.q = q.value; renderResults(); });
}
function matchesFor(p, terms) {
  const parsed = S.parsed.get(p.slug);
  const hay = `${p.name} ${p.focus} ${parsed?.info["Common job titles"] || ""}`.toLowerCase();
  const inMeta = terms.every((t) => hay.includes(t));
  let conceptHits = 0;
  if (parsed) for (const l of LEVELS) (parsed.levels[l.key]?.topics || []).forEach((tp) => tp.concepts.concat(tp.name).forEach((c) => { const lc = c.toLowerCase(); if (terms.every((t) => lc.includes(t))) conceptHits++; }));
  return { inMeta, conceptHits };
}
function renderResults() {
  const box = document.getElementById("results");
  const terms = S.q.toLowerCase().split(/\s+/).filter(Boolean);
  const groups = [{ id: "foundations", emoji: "🧱", name: "Start here", paths: FOUNDATIONS }, ...S.groups]
    .filter((g) => S.group === "all" || g.id === S.group || (g.id === "foundations" && !terms.length && S.group === "all"));
  let html = "", shown = 0;
  for (const g of groups) {
    let list = g.paths.map((p) => ({ p, m: terms.length ? matchesFor(p, terms) : { inMeta: true, conceptHits: 0 } }))
      .filter(({ m }) => m.inMeta || m.conceptHits);
    if (terms.length) list.sort((a, b) => (b.m.inMeta - a.m.inMeta) || (b.m.conceptHits - a.m.conceptHits));
    if (!list.length) continue;
    shown += list.length;
    html += `<h2 class="section-title">${g.emoji} ${esc(g.name)} <span class="count">${list.length}</span></h2>
      <div class="grid">${list.map(({ p, m }) => pathCard(p, terms.length && m.conceptHits ? `${m.conceptHits} matching concept${m.conceptHits > 1 ? "s" : ""}` : "")).join("")}</div>`;
  }
  box.innerHTML = shown ? html : `<p class="empty">No paths or concepts match “${esc(S.q)}”. Try a broader word.</p>`;
}

/* ---------- path page ---------- */
function renderPath(slug) {
  const p = S.parsed.get(slug), m = S.meta.get(slug);
  if (!p || !p.title) { $main.innerHTML = `<p class="empty">Couldn't load this path. <a href="#/">Back to all paths</a></p>`; return; }
  document.title = `${plain(p.title)} · Tech Career Paths`;
  const color = colorOf(m.group);
  const list = allPaths(); const idx = list.findIndex((x) => x.slug === slug);
  const prev = list[idx - 1], next = list[idx + 1];
  const group = S.groups.find((g) => g.id === m.group);
  const info = Object.entries(p.info).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${inline(v)}</dd>`).join("");
  const s = stats(slug);

  const levelHtml = LEVELS.map((l) => {
    const lv = p.levels[l.key]; if (!lv) return "";
    const ls = stats(slug, l.key);
    const topics = lv.topics.map((t, ti) => {
      const ids = t.concepts.map((c) => `${slug}|${l.key}|${t.name}|${c}`);
      const complete = ids.every((id) => S.done.has(id));
      return `<div class="topic ${complete ? "complete" : ""}" data-topic="${l.key}-${ti}">
        <div class="topic-name"><strong>${inline(t.name)}</strong>
          <button class="topic-all" type="button" data-topic-all="${l.key}-${ti}">${complete ? "Clear all" : "Mark all"}</button></div>
        <div class="concepts">${t.concepts.map((c, ci) => chip(ids[ci], c)).join("")}</div>
      </div>`;
    }).join("");
    const buildId = `${slug}|${l.key}|__build`;
    return `<section class="level ${l.key}" id="lvl-${l.key}" aria-labelledby="h-${l.key}">
      <div class="level-head"><h2 id="h-${l.key}">${l.emoji} ${l.label}</h2>${bar(ls.pct, l.key, `${slug}|${l.key}`)}<span class="pct" data-prog-text="${slug}|${l.key}">${ls.pct}%</span></div>
      <div class="level-body">${topics}
        ${lv.build ? `<div class="build">${chip(buildId, "", "Project built")}<p><b>Build this to prove the level</b>${inline(lv.build)}</p></div>` : ""}
      </div></section>`;
  }).join("");

  const ai = p.aiImpact.length ? `<div class="card panel"><h2>🤖 How AI is changing this role</h2><div class="ai-rows">${p.aiImpact.map((a) => `<div><b>${esc(a.label)}</b>${inline(a.text)}</div>`).join("")}</div></div>` : "";
  const tools = p.tools.length ? `<div class="card panel"><h2>🧰 Key tools</h2>${p.tools.map((t) => `<div class="tool-cat"><b>${esc(t.category)}</b><div class="tags">${t.items.map((i) => `<span class="tag">${inline(i)}</span>`).join("")}</div></div>`).join("")}</div>` : "";
  const mastery = p.mastery.length ? `<div class="card panel"><h2>✅ You've mastered it when</h2><div class="mastery">${p.mastery.map((x) => chip(`${slug}|mastery|${x}`, x)).join("")}</div></div>` : "";

  $main.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">All paths</a><span>/</span><span>${group ? `${group.emoji} ${esc(group.name)}` : "Start here"}</span></nav>
    <header class="card path-head" style="--g:${color}">
      <div><h1>${esc(plain(p.title))}</h1><p class="summary">${inline(p.summary)}</p><dl class="info">${info}</dl></div>
      <div class="head-side">${ring(s.pct, slug)}<small><span data-prog-text="${slug}" data-fmt="count">${s.done}/${s.total}</span> done</small>
        <button class="btn small" type="button" data-copy-link>🔗 Copy link</button></div>
    </header>
    <div class="level-nav">
      ${LEVELS.filter((l) => p.levels[l.key]).map((l) => `<a href="#/path/${slug}" data-goto="lvl-${l.key}">${l.emoji} ${l.label} <span class="pct" data-prog-text="${slug}|${l.key}">${stats(slug, l.key).pct}%</span></a>`).join("")}
      <span class="spacer"></span>
      <label class="toggle"><input type="checkbox" id="hide-done" ${S.hideDone ? "checked" : ""}> Hide completed</label>
    </div>
    <div id="levels" class="${S.hideDone ? "hide-done" : ""}">${levelHtml}</div>
    <div class="two-col">${ai}${tools}</div>
    <div style="margin-top:16px">${mastery}</div>
    <nav class="path-foot" aria-label="More paths">
      ${prev ? `<a class="btn" href="#/path/${prev.slug}">← ${esc(prev.name)}</a>` : "<span></span>"}
      <a class="btn" href="${REPO}/blob/main/paths/${slug}.md" target="_blank" rel="noopener">Suggest an edit on GitHub</a>
      ${next ? `<a class="btn" href="#/path/${next.slug}">${esc(next.name)} →</a>` : "<span></span>"}
    </nav>`;
  document.getElementById("hide-done").addEventListener("change", (e) => {
    S.hideDone = e.target.checked; localStorage.setItem("tcp:hideDone", S.hideDone ? "1" : "0");
    document.getElementById("levels").classList.toggle("hide-done", S.hideDone);
  });
}
function chip(id, text, label) {
  const on = S.done.has(id);
  return `<button type="button" class="concept" role="checkbox" aria-checked="${on}" data-id="${esc(id)}" ${label ? `aria-label="${esc(label)}"` : ""}><span class="box" aria-hidden="true"></span>${text ? `<span class="txt">${inline(text)}</span>` : ""}</button>`;
}
function setDone(ids, on) {
  const touched = new Map();
  ids.forEach((id) => {
    const [slug, level] = id.split("|");
    if (!touched.has(slug + "|" + level)) touched.set(slug + "|" + level, stats(slug, level).pct);
    on ? S.done.add(id) : S.done.delete(id);
    document.querySelectorAll(`[data-id="${CSS.escape(id)}"]`).forEach((el) => el.setAttribute("aria-checked", on));
  });
  save();
  document.querySelectorAll(".topic").forEach((t) => {
    const chips = [...t.querySelectorAll(".concept")];
    const complete = chips.every((c) => c.getAttribute("aria-checked") === "true");
    t.classList.toggle("complete", complete);
    const btn = t.querySelector(".topic-all"); if (btn) btn.textContent = complete ? "Clear all" : "Mark all";
  });
  refreshProgress();
  for (const [key, before] of touched) {
    const [slug, level] = key.split("|");
    const after = stats(slug, level).pct;
    const lv = LEVELS.find((l) => l.key === level);
    if (before < 100 && after === 100 && lv) toast(`🎉 ${lv.label} level of ${S.meta.get(slug)?.name} complete!`);
    else if (level === "mastery" && before < 100 && after === 100) toast(`🏆 You've mastered ${S.meta.get(slug)?.name}!`);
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
  const legendGroups = [{ id: "foundations", name: "Foundations" }, ...S.groups];
  $main.innerHTML = `
    <h1 style="margin:0 0 4px;letter-spacing:-.02em">🌳 Skill tree</h1>
    <p class="muted" style="margin:0">How the 90 paths connect. Arrows point from what to learn first to where it leads. Hover to trace a route, click for details, drag to pan, scroll or pinch to zoom.</p>
    <div class="legend" role="group" aria-label="Show or hide areas">${legendGroups.map((g) => `<button type="button" data-legend="${g.id}" aria-pressed="true" style="--g:${colorOf(g.id)}"><i></i>${esc(g.name)}</button>`).join("")}</div>
    <div class="card tree-wrap" id="tree"></div>`;
  renderTree(document.getElementById("tree"), {
    nodes, edges,
    pctOf: (id) => stats(id).pct,
    describe: (id) => {
      const m = S.meta.get(id);
      const before = edges.filter((e) => e.target === id).map((e) => S.meta.get(e.source));
      const after = edges.filter((e) => e.source === id).map((e) => S.meta.get(e.target));
      const li = (arr) => arr.length ? `<ul>${arr.map((x) => `<li><a href="#/path/${x.slug}">${esc(x.name)}</a></li>`).join("")}</ul>` : `<p class="muted" style="margin:4px 0 10px;font-size:.9rem">Nothing. This is a starting point</p>`;
      return `<span class="pill" style="background:${colorOf(m.group)};color:#fff">${m.num === "00" ? "Start here" : "#" + m.num}</span>
        <h3>${esc(m.name)}</h3><p class="muted" style="margin:0 0 8px;font-size:.9rem">${esc(m.focus || "")}</p>
        ${bar(stats(id).pct)}<p style="font-size:.85rem;margin:6px 0 10px" class="muted">${stats(id).pct}% complete</p>
        <b style="font-size:.85rem">Learn first</b>${li(before)}<b style="font-size:.85rem">Leads to</b>${li(after.slice(0, 12))}${after.length > 12 ? `<p class="muted" style="font-size:.85rem">and ${after.length - 12} more…</p>` : ""}
        <a class="btn primary small" href="#/path/${id}">Open path →</a>`;
    },
  });
}

/* ---------- quiz ---------- */
function renderQuizView() {
  document.title = "Find your path · Tech Career Paths";
  $main.innerHTML = `<div class="quiz" id="quiz"></div>`;
  renderQuiz(document.getElementById("quiz"), { meta: S.meta, groups: S.groups, colorOf, esc });
}

/* ---------- progress ---------- */
function renderProgress() {
  document.title = "My progress · Tech Career Paths";
  const t = totals();
  const started = allPaths().filter((p) => stats(p.slug).done > 0).sort((a, b) => stats(b.slug).pct - stats(a.slug).pct);
  const done = allPaths().filter((p) => stats(p.slug).pct === 100).length;
  $main.innerHTML = `
    <section class="card dash">
      ${ring(t.pct, "__all")}
      <div><h1>My progress</h1>
        <p class="muted" style="margin:0 0 4px"><b data-prog-text="__all" data-fmt="count">${t.done}/${t.total}</b> concepts mastered · ${started.length} paths started · ${done} completed</p>
        <p class="muted" style="margin:0;font-size:.9rem">Progress is saved in this browser only. Export it to back it up or move it to another device.</p>
        <div class="actions-row">
          <button class="btn small" type="button" id="export">⬇️ Export progress</button>
          <label class="btn small" style="cursor:pointer">⬆️ Import progress<input type="file" id="import" accept="application/json" hidden></label>
          <button class="btn small danger" type="button" id="reset">Reset everything</button>
        </div></div>
    </section>
    <h2 class="section-title">By area</h2>
    <div class="card panel group-bars">${S.groups.map((g) => { const gs = groupStats(g.id); return `<div class="group-bar" style="--g:${colorOf(g.id)}"><span>${g.emoji} ${esc(g.name)}</span>${bar(gs.pct, "", "group:" + g.id)}<span class="pct" data-prog-text="group:${g.id}">${gs.pct}%</span></div>`; }).join("")}</div>
    <h2 class="section-title">Paths in progress <span class="count">${started.length}</span></h2>
    ${started.length ? `<div class="grid">${started.map((p) => pathCard(p)).join("")}</div>` : `<p class="empty">You haven't ticked anything yet. <a href="#/quiz">Find your path</a> or <a href="#/path/00-foundations">start with Foundations</a>.</p>`}`;
  document.getElementById("export").onclick = () => {
    const blob = new Blob([JSON.stringify({ app: "tech-career-paths", version: 1, exported: new Date().toISOString(), done: [...S.done] }, null, 2)], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `tech-career-progress-${new Date().toISOString().slice(0, 10)}.json` });
    a.click(); URL.revokeObjectURL(a.href);
  };
  document.getElementById("import").onchange = async (e) => {
    try {
      const data = JSON.parse(await e.target.files[0].text());
      if (!Array.isArray(data.done)) throw new Error();
      data.done.forEach((id) => S.done.add(String(id))); save(); toast(`Imported ${data.done.length} items`); renderProgress();
    } catch { toast("That file isn't a valid progress export"); }
  };
  document.getElementById("reset").onclick = () => {
    if (confirm("Clear all your progress in this browser? This can't be undone unless you exported it.")) { S.done.clear(); save(); renderProgress(); toast("Progress cleared"); }
  };
}

/* ---------- global events ---------- */
document.addEventListener("click", (e) => {
  const c = e.target.closest(".concept[data-id]");
  if (c) { setDone([c.dataset.id], c.getAttribute("aria-checked") !== "true"); return; }
  const ta = e.target.closest("[data-topic-all]");
  if (ta) {
    const topic = document.querySelector(`[data-topic="${ta.dataset.topicAll}"]`);
    const ids = [...topic.querySelectorAll(".concept")].map((x) => x.dataset.id);
    setDone(ids, !ids.every((id) => S.done.has(id))); return;
  }
  const go = e.target.closest("[data-goto]");
  if (go) { e.preventDefault(); document.getElementById(go.dataset.goto)?.scrollIntoView({ behavior: "smooth" }); return; }
  const g = e.target.closest("[data-group]");
  if (g) { S.group = g.dataset.group; document.querySelectorAll("[data-group]").forEach((b) => b.setAttribute("aria-pressed", b === g)); renderResults(); return; }
  if (e.target.closest("[data-copy-link]")) { navigator.clipboard?.writeText(location.href).then(() => toast("Link copied")); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) {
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
  $main.innerHTML = `<p class="empty">Couldn't load the career paths. If you opened this file directly, serve the folder over HTTP (for example <code>python3 -m http.server</code>) or read them on <a href="${REPO}">GitHub</a>.</p>`;
});
