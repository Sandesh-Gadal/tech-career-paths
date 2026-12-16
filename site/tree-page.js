import { renderTree } from "./tree.js";

const data = JSON.parse(document.getElementById("graph-data").textContent);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const area = new Map(data.areas.map((a) => [a.id, a]));
const byId = new Map(data.paths.map((p) => [p.id, p]));
const nodes = data.paths.map((p) => ({ id: p.id, num: p.num, name: p.name, group: p.group === "start-here" ? "foundations" : p.group, color: area.get(p.group).color }));
const list = (xs) => xs.length ? `<ul>${xs.map((x) => `<li><a href="${x.href}">${esc(x.name)}</a></li>`).join("")}</ul>` : `<p class="muted" style="margin:0">None. This is a starting point.</p>`;

const tree = renderTree(document.getElementById("tree"), {
  nodes, edges: data.edges,
  describe: (id) => {
    const p = byId.get(id), a = area.get(p.group);
    const before = data.edges.filter((e) => e.target === id).map((e) => byId.get(e.source));
    const after = data.edges.filter((e) => e.source === id).map((e) => byId.get(e.target));
    return `<span class="eyebrow"><span class="dot" style="--c:${a.color}"></span>${esc(a.name)}</span>
      <h3>${esc(p.name)}</h3><p class="muted" style="margin:0">${esc(p.focus)}</p>
      <h4>Learn first</h4>${list(before)}
      <h4>Leads to</h4>${list(after.slice(0, 10))}${after.length > 10 ? `<p class="muted" style="margin:6px 0 0;font-size:13px">and ${after.length - 10} more</p>` : ""}
      <p style="margin:16px 0 0"><a class="btn sm primary" href="${p.href}">Open roadmap</a></p>`;
  },
});
const fromHash = decodeURIComponent(location.hash.slice(1));
if (byId.has(fromHash)) requestAnimationFrame(() => tree.focusNode(fromHash));
