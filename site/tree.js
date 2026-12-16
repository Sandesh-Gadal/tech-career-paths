// Interactive skill-tree map: a deterministic force layout drawn as SVG,
// with pan, zoom, hover tracing and a details panel.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};

function rng(seed) { // mulberry32: same layout on every visit
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function layout(nodes, edges) {
  const rand = rng(42);
  const groups = [...new Set(nodes.map((n) => n.group).filter((g) => g !== "foundations"))];
  const R = 520, centers = {};
  groups.forEach((g, i) => { const a = (i / groups.length) * Math.PI * 2 - Math.PI / 2; centers[g] = { x: Math.cos(a) * R, y: Math.sin(a) * R }; });
  const byId = new Map();
  nodes.forEach((n) => {
    if (n.group === "foundations") { n.x = n.id.includes("digital") ? 70 : -70; n.y = 0; n.fixed = true; }
    else { const c = centers[n.group]; n.x = c.x + (rand() - .5) * 120; n.y = c.y + (rand() - .5) * 120; }
    n.vx = 0; n.vy = 0; byId.set(n.id, n);
  });
  const links = edges.map((e) => ({ s: byId.get(e.source), t: byId.get(e.target) })).filter((l) => l.s && l.t);
  for (let it = 0; it < 420; it++) {
    const alpha = 1 - it / 420;
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      let dx = b.x - a.x, dy = b.y - a.y; let d2 = dx * dx + dy * dy || 0.01;
      if (d2 > 250000) continue;
      const f = 4200 / d2, d = Math.sqrt(d2);
      dx = (dx / d) * f; dy = (dy / d) * f;
      a.vx -= dx; a.vy -= dy; b.vx += dx; b.vy += dy;
    }
    for (const l of links) {
      const fromRoot = l.s.fixed, len = fromRoot ? 330 : 110, k = fromRoot ? 0.004 : 0.03;
      const dx = l.t.x - l.s.x, dy = l.t.y - l.s.y, d = Math.hypot(dx, dy) || 1;
      const f = (d - len) * k; const fx = (dx / d) * f, fy = (dy / d) * f;
      l.s.vx += fx; l.s.vy += fy; l.t.vx -= fx; l.t.vy -= fy;
    }
    for (const n of nodes) {
      if (n.fixed) { n.vx = n.vy = 0; continue; }
      const c = centers[n.group];
      n.vx += (c.x - n.x) * 0.012; n.vy += (c.y - n.y) * 0.012;
      n.vx *= 0.6; n.vy *= 0.6;
      const max = 30 * alpha + 2;
      n.x += Math.max(-max, Math.min(max, n.vx)); n.y += Math.max(-max, Math.min(max, n.vy));
    }
  }
  return { links, byId };
}

export function renderTree(container, { nodes, edges, pctOf, describe }) {
  const { links, byId } = layout(nodes.map((n) => ({ ...n })), edges);
  const all = [...byId.values()];
  const pad = 70;
  const minX = Math.min(...all.map((n) => n.x)) - pad, maxX = Math.max(...all.map((n) => n.x)) + pad;
  const minY = Math.min(...all.map((n) => n.y)) - pad, maxY = Math.max(...all.map((n) => n.y)) + pad;

  const svg = el("svg", { role: "img", "aria-label": "Skill tree of career paths" });
  const defs = el("defs");
  const marker = el("marker", { id: "arrow", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse" });
  marker.appendChild(el("path", { d: "M0 0 L10 5 L0 10 z", style: "fill:var(--border-strong)" }));
  defs.appendChild(marker); svg.appendChild(defs);
  const vp = el("g"); svg.appendChild(vp);
  const gEdges = el("g"), gNodes = el("g"); vp.append(gEdges, gNodes);

  const edgeEls = links.map((l) => {
    const r = l.t.fixed ? 18 : 13;
    const dx = l.t.x - l.s.x, dy = l.t.y - l.s.y, d = Math.hypot(dx, dy) || 1;
    const sx = l.s.x + (dx / d) * (l.s.fixed ? 18 : 13), sy = l.s.y + (dy / d) * (l.s.fixed ? 18 : 13);
    const tx = l.t.x - (dx / d) * (r + 3), ty = l.t.y - (dy / d) * (r + 3);
    const mx = (sx + tx) / 2 - dy * 0.08, my = (sy + ty) / 2 + dx * 0.08;
    const p = el("path", { d: `M${sx},${sy} Q${mx},${my} ${tx},${ty}`, class: l.s.fixed ? "edge root" : "edge", "marker-end": "url(#arrow)" });
    p._l = l; gEdges.appendChild(p); return p;
  });

  const nodeEls = all.map((n) => {
    const r = n.fixed ? 18 : 13, pct = pctOf(n.id);
    const g = el("g", { class: "node", transform: `translate(${n.x},${n.y})`, tabindex: "0", role: "button", "aria-label": `${n.name}, ${pct}% complete` });
    const circ = 2 * Math.PI * (r + 3.5);
    if (pct) g.appendChild(el("circle", { r: r + 3.5, fill: "none", style: "stroke:var(--text)", "stroke-width": "2", "stroke-linecap": "round",
      "stroke-dasharray": `${(circ * pct) / 100} ${circ}`, transform: "rotate(-90)" }));
    g.appendChild(el("circle", { r, fill: n.color, class: "base" }));
    const num = el("text", { "text-anchor": "middle", dy: "3.2", class: "num" });
    num.textContent = n.num; g.appendChild(num);
    const label = el("text", { "text-anchor": "middle", y: r + 13 });
    label.textContent = n.name.length > 26 ? n.name.slice(0, 25) + "…" : n.name; g.appendChild(label);
    const title = el("title"); title.textContent = n.name; g.appendChild(title);
    g._n = n; gNodes.appendChild(g); return g;
  });

  const tools = document.createElement("div");
  tools.className = "tree-controls";
  const svgIcon = (d) => `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  tools.innerHTML = `<button class="icon-btn" type="button" data-z="in" aria-label="Zoom in" title="Zoom in">${svgIcon('<path d="M12 5v14M5 12h14"/>')}</button><button class="icon-btn" type="button" data-z="out" aria-label="Zoom out" title="Zoom out">${svgIcon('<path d="M5 12h14"/>')}</button><button class="icon-btn" type="button" data-z="reset" aria-label="Fit to screen" title="Fit to screen">${svgIcon('<path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"/>')}</button>`;
  const panel = document.createElement("div");
  panel.className = "tree-panel"; panel.hidden = true;
  container.append(svg, tools, panel);

  /* view transform */
  let view = { x: 0, y: 0, k: 1 };
  function fit(readable = false) {
    const w = container.clientWidth, h = container.clientHeight;
    let k = Math.min(w / (maxX - minX), h / (maxY - minY));
    if (readable) k = Math.max(k, Math.min(1, w / 900));
    view = { k, x: w / 2 - ((minX + maxX) / 2) * k, y: h / 2 - ((minY + maxY) / 2) * k };
    apply();
  }
  const apply = () => vp.setAttribute("transform", `translate(${view.x},${view.y}) scale(${view.k})`);
  function zoomAt(f, cx, cy) {
    const k = Math.max(0.2, Math.min(4, view.k * f)); f = k / view.k;
    view.x = cx - (cx - view.x) * f; view.y = cy - (cy - view.y) * f; view.k = k; apply();
  }
  fit(true); new ResizeObserver(() => fit(true)).observe(container);
  tools.addEventListener("click", (e) => {
    const z = e.target.closest("[data-z]")?.dataset.z; if (!z) return;
    const w = container.clientWidth / 2, h = container.clientHeight / 2;
    if (z === "in") zoomAt(1.3, w, h); else if (z === "out") zoomAt(1 / 1.3, w, h); else fit(false);
  });
  svg.addEventListener("wheel", (e) => { e.preventDefault(); const b = svg.getBoundingClientRect(); zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - b.left, e.clientY - b.top); }, { passive: false });

  /* pan + pinch */
  const ptrs = new Map(); let moved = 0, pinch = null;
  svg.addEventListener("pointerdown", (e) => { ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; svg.setPointerCapture(e.pointerId); svg.classList.add("dragging"); });
  svg.addEventListener("pointermove", (e) => {
    if (!ptrs.has(e.pointerId)) return;
    const prev = ptrs.get(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
      const r = svg.getBoundingClientRect();
      if (pinch) zoomAt(d / pinch, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      pinch = d; moved += 10; return;
    }
    view.x += e.clientX - prev.x; view.y += e.clientY - prev.y; moved += Math.abs(e.clientX - prev.x) + Math.abs(e.clientY - prev.y); apply();
  });
  const up = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; svg.classList.remove("dragging"); };
  svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);

  /* highlight */
  const ancestors = (id, acc = new Set()) => { links.forEach((l) => { if (l.t.id === id && !acc.has(l.s.id)) { acc.add(l.s.id); ancestors(l.s.id, acc); } }); return acc; };
  function highlight(id) {
    if (!id) { svg.classList.remove("dim"); nodeEls.forEach((g) => g.classList.remove("hl")); edgeEls.forEach((p) => p.classList.remove("hl")); return; }
    const anc = ancestors(id), keep = new Set(anc); keep.add(id);
    links.forEach((l) => { if (l.s.id === id) keep.add(l.t.id); });
    svg.classList.add("dim");
    nodeEls.forEach((g) => g.classList.toggle("hl", keep.has(g._n.id)));
    // Highlight the route that leads here (ancestor chain) and the direct next steps.
    edgeEls.forEach(({ _l: l, classList }) => classList.toggle("hl", l.s.id === id || (anc.has(l.s.id) && (l.t.id === id || anc.has(l.t.id)))));
  }
  let selected = null;
  function select(id) {
    selected = id; highlight(id);
    if (!id) { panel.hidden = true; return; }
    panel.innerHTML = `<button class="icon-btn close" type="button" data-close aria-label="Close details"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>` + describe(id);
    panel.hidden = false;
  }
  panel.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) select(null); });
  nodeEls.forEach((g) => {
    g.addEventListener("pointerenter", () => !selected && highlight(g._n.id));
    g.addEventListener("pointerleave", () => !selected && highlight(null));
    g.addEventListener("click", (e) => { e.stopPropagation(); if (moved < 6) select(g._n.id); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(g._n.id); } });
  });
  svg.addEventListener("click", () => { if (moved < 6) select(null); });

  /* legend filtering */
  document.querySelectorAll("[data-legend]").forEach((b) => b.addEventListener("click", () => {
    b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "false");
    const hidden = new Set([...document.querySelectorAll('[data-legend][aria-pressed="false"]')].map((x) => x.dataset.legend));
    nodeEls.forEach((g) => (g.style.display = hidden.has(g._n.group) ? "none" : ""));
    edgeEls.forEach((p) => (p.style.display = hidden.has(p._l.s.group) || hidden.has(p._l.t.group) ? "none" : ""));
  }));
}
