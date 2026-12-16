// Parses this repository's Markdown into data the site uses.
// Works in the browser and in Node (for tests).

export const LEVELS = [
  { key: "beginner", label: "Beginner", emoji: "🟢" },
  { key: "intermediate", label: "Intermediate", emoji: "🟡" },
  { key: "advanced", label: "Advanced", emoji: "🔴" },
];

const cells = (line) =>
  line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

const isTableRow = (l) => l.trim().startsWith("|");
const isDivider = (l) => /^\|\s*:?-{3,}/.test(l.trim());

/** Split on commas/semicolons that are not inside parentheses or brackets. */
export function splitConcepts(text) {
  const out = [];
  let depth = 0, cur = "";
  for (const ch of text) {
    if ("([{".includes(ch)) depth++;
    if (")]}".includes(ch)) depth = Math.max(0, depth - 1);
    if ((ch === "," || ch === ";") && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const stripBold = (s) => s.replace(/\*\*(.+?)\*\*/g, "$1").trim();

/** Parse README.md into groups of path entries plus the foundations. */
export function parseReadme(md) {
  const lines = md.split("\n");
  const groups = [];
  let group = null;
  for (const line of lines) {
    const h = line.match(/^##\s+(.+)$/);
    if (h) {
      const title = h[1].trim();
      if (/license/i.test(title)) { group = null; continue; }
      const [emoji, ...rest] = title.split(" ");
      group = { id: slugify(rest.join(" ")), emoji, name: rest.join(" "), paths: [] };
      groups.push(group);
      continue;
    }
    if (!group || !isTableRow(line) || isDivider(line)) continue;
    const c = cells(line);
    const link = c[1] && c[1].match(/\[(.+?)\]\(paths\/(.+?)\.md\)/);
    if (!/^\d\d$/.test(c[0]) || !link) continue;
    group.paths.push({ num: c[0], name: link[1], slug: link[2], focus: c[2], buildsOn: c[3], group: group.id });
  }
  return groups.filter((g) => g.paths.length);
}

export function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Parse one path file. */
export function parsePath(md, slug) {
  const lines = md.split("\n");
  const p = {
    slug, title: "", summary: "", info: {}, levels: {}, aiImpact: [],
    tools: [], mastery: [],
  };
  let section = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("# ")) { p.title = line.slice(2).trim(); continue; }
    if (line.startsWith("> ") && !p.summary) { p.summary = line.slice(2).trim(); continue; }
    const h = line.match(/^##\s+(.+)$/);
    if (h) {
      const t = h[1];
      const lvl = LEVELS.find((l) => t.includes(l.label));
      if (lvl) { section = lvl.key; p.levels[lvl.key] = { topics: [], build: "" }; }
      else if (/How AI/i.test(t)) section = "ai";
      else if (/Key tools/i.test(t)) section = "tools";
      else if (/mastered/i.test(t)) section = "mastery";
      else section = "other";
      continue;
    }
    if (section === null && isTableRow(line) && !isDivider(line)) {
      const c = cells(line);
      if (c[0] && c[0].startsWith("**")) p.info[stripBold(c[0])] = c[1] || "";
      continue;
    }
    if (p.levels[section]) {
      const lv = p.levels[section];
      if (isTableRow(line) && !isDivider(line)) {
        const c = cells(line);
        if (c[0] === "Topic") continue;
        const name = stripBold(c[0]);
        lv.topics.push({ name, raw: c[1] || "", concepts: splitConcepts(c[1] || "") });
      } else if (line.startsWith("**Build:**")) {
        lv.build = line.replace("**Build:**", "").trim();
      }
      continue;
    }
    if (section === "ai" && isTableRow(line) && !isDivider(line)) {
      const c = cells(line);
      if (c[0]) p.aiImpact.push({ label: stripBold(c[0]), text: c[1] || "" });
      continue;
    }
    if (section === "tools" && isTableRow(line) && !isDivider(line)) {
      const c = cells(line);
      if (c[0] === "Category") continue;
      p.tools.push({ category: stripBold(c[0]), items: splitConcepts(c[1] || "") });
      continue;
    }
    if (section === "mastery") {
      const m = line.match(/^- \[[ x]\]\s+(.+)$/);
      if (m) p.mastery.push(m[1].trim());
    }
  }
  return p;
}

/** Extract prerequisite slugs from a "Builds on" text, given all known paths. */
export function prerequisites(buildsOn, numToSlug, fallback) {
  const out = new Set();
  const nums = (buildsOn || "").match(/\b\d\d\b/g) || [];
  nums.forEach((n) => numToSlug[n] && out.add(numToSlug[n]));
  if (/digital foundations/i.test(buildsOn)) out.add("00-digital-foundations");
  else if (/foundations/i.test(buildsOn)) out.add("00-foundations");
  if (!out.size && fallback) out.add(fallback);
  return [...out];
}

/** Every checkable item in a parsed path, with stable ids. */
export function itemsOf(p) {
  const items = [];
  for (const l of LEVELS) {
    const lv = p.levels[l.key];
    if (!lv) continue;
    lv.topics.forEach((t) =>
      t.concepts.forEach((c) => items.push({ id: `${p.slug}|${l.key}|${t.name}|${c}`, level: l.key }))
    );
    if (lv.build) items.push({ id: `${p.slug}|${l.key}|__build`, level: l.key });
  }
  p.mastery.forEach((m) => items.push({ id: `${p.slug}|mastery|${m}`, level: "mastery" }));
  return items;
}
