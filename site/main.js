// Shared behaviour: theme toggle, old-link redirects, and home page search and filters.
(() => {
  const root = document.documentElement;
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("tcp:theme", next);
  });

  const results = document.getElementById("results");
  if (!results) return;

  // Links from the old single-page site (#/path/01-frontend, #/tree, #/quiz) still work.
  const old = location.hash.match(/^#\/(path\/([\w-]+)|tree|quiz|progress)/);
  if (old) {
    if (old[2]) {
      const row = document.querySelector(`[data-md="${CSS.escape(old[2])}"] a`);
      if (row) return location.replace(row.href);
    } else if (old[1] !== "progress") return location.replace(old[1] === "tree" ? "skill-tree/" : "quiz/");
    history.replaceState(null, "", location.pathname);
  }

  const q = document.getElementById("q");
  const empty = document.getElementById("no-results");
  const groups = [...document.querySelectorAll(".group")];
  const areaLinks = [...document.querySelectorAll("[data-area]")];
  let area = "all", index = null, loading = null;

  const loadIndex = () => loading ||= fetch("assets/search-index.json").then((r) => r.json()).then((d) => (index = d)).catch(() => (index = {}));
  const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function apply() {
    const terms = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const g of groups) {
      let inGroup = 0;
      const visibleArea = area === "all" || g.dataset.group === area;
      for (const li of g.querySelectorAll("li[data-md]")) {
        const hits = li.querySelector(".hits"), focus = li.querySelector(".focus");
        let show = visibleArea, matched = [];
        if (show && terms.length) {
          const inMeta = terms.every((t) => li.dataset.search.includes(t));
          matched = (index?.[li.dataset.md] || []).filter((c) => { const lc = c.toLowerCase(); return terms.every((t) => lc.includes(t)); });
          show = inMeta || matched.length > 0;
          if (!inMeta && matched.length) {
            hits.innerHTML = `<em>${matched.length} matching concept${matched.length > 1 ? "s" : ""}</em> · ${escape(matched.slice(0, 3).join(", "))}`;
          }
        }
        const showHits = show && terms.length && matched.length && !terms.every((t) => li.dataset.search.includes(t));
        hits.hidden = !showHits; focus.hidden = !!showHits;
        li.hidden = !show;
        if (show) inGroup++;
      }
      g.hidden = inGroup === 0;
      shown += inGroup;
    }
    empty.hidden = shown > 0;
    if (!shown) empty.textContent = `Nothing matches “${q.value}”. Try a broader term.`;
  }

  q.addEventListener("focus", loadIndex, { once: true });
  q.addEventListener("input", async () => { if (!index) await loadIndex(); apply(); });

  for (const a of areaLinks) a.addEventListener("click", (e) => {
    e.preventDefault();
    area = a.dataset.area;
    areaLinks.forEach((x) => (x === a ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current")));
    apply();
    document.querySelector(".browse").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
  });
})();
