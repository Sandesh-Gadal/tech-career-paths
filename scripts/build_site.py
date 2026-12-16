#!/usr/bin/env python3
"""Build the static website into _site/ from README.md and paths/*.md.

Every career path gets its own pre-rendered page (good for search engines and
fast to load), plus a home page, skill tree, quiz, sitemap and 404 page.

    python3 scripts/build_site.py            # build into _site/
    python3 -m http.server -d _site 8000     # preview at http://localhost:8000
"""
import html
import json
import re
import shutil
import subprocess
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "_site"
ASSETS = ROOT / "site"

SITE_URL = "https://sandesh-gadal.github.io/tech-career-paths/"
REPO = "https://github.com/Sandesh-Gadal/tech-career-paths"
NAME = "Tech Career Paths"
AUTHOR = {"@type": "Person", "name": "Sandesh Gadal", "url": "https://github.com/Sandesh-Gadal"}
# Paste the codes from Google Search Console / Bing Webmaster Tools here to verify ownership.
VERIFY = {"google-site-verification": "", "msvalidate.01": ""}

LEVELS = [
    ("beginner", "Beginner", "Job-ready junior: you can do real work with guidance."),
    ("intermediate", "Intermediate", "Independent mid-level: you own projects end to end."),
    ("advanced", "Advanced", "Senior depth: you design, scale and lead."),
]
COLORS = ["#6366f1", "#a855f7", "#0ea5e9", "#ef4444", "#14b8a6", "#64748b",
          "#eab308", "#84cc16", "#ec4899", "#f97316", "#a0714f", "#22c55e"]
NON_CODE = {"design-and-creative", "marketing-content-and-community", "product-project-and-business"}
FOUNDATIONS = [
    {"md": "00-foundations", "num": "00", "name": "Foundations", "url": "foundations",
     "focus": "The base for every engineering, data, AI and security path", "buildsOn": "",
     "seo": "Programming Foundations Roadmap: Learn Before Any Tech Career"},
    {"md": "00-digital-foundations", "num": "00", "name": "Digital Foundations", "url": "digital-foundations",
     "focus": "The base for design, content, marketing, product and support paths", "buildsOn": "",
     "seo": "Digital Foundations Roadmap for Design, Marketing and Product"},
]

ICON = {
    "github": '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
    "moon": '<svg class="i-moon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    "sun": '<svg class="i-sun" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    "chev": '<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    "search": '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    "edit": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    "tree": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 6 16.5M12 11.5l6 5"/></svg>',
    "quiz": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.2-2.4 3.7"/><path d="M12 17h.01"/></svg>',
    "file": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg>',
}
LOGO = '<svg class="logo" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><rect x="2" y="11" width="4" height="7" rx="1.2"/><rect x="8" y="7" width="4" height="11" rx="1.2"/><rect x="14" y="3" width="4" height="15" rx="1.2"/></svg>'

esc = lambda s: html.escape(str(s or ""), quote=True)


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def is_row(line):
    return line.strip().startswith("|") and not re.match(r"^\|\s*:?-{3,}", line.strip())


def split_concepts(text):
    out, depth, cur = [], 0, ""
    for ch in text:
        if ch in "([{":
            depth += 1
        if ch in ")]}":
            depth = max(0, depth - 1)
        if ch in ",;" and depth == 0:
            if cur.strip():
                out.append(cur.strip())
            cur = ""
        else:
            cur += ch
    if cur.strip():
        out.append(cur.strip())
    return out


def strip_md(s):
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    return s.replace("`", "").strip()


# ---------- content ----------

def parse_readme():
    groups, group = [], None
    for line in (ROOT / "README.md").read_text().splitlines():
        h = re.match(r"^##\s+(.+)$", line)
        if h:
            parts = h.group(1).strip().split(" ", 1)
            name = parts[1] if len(parts) > 1 else parts[0]
            group = {"id": slugify(name), "name": name, "paths": []}
            groups.append(group)
            continue
        if not group or not is_row(line):
            continue
        c = cells(line)
        m = re.match(r"\[(.+?)\]\(paths/(.+?)\.md\)", c[1] if len(c) > 1 else "")
        if re.fullmatch(r"\d\d", c[0]) and m:
            group["paths"].append({"num": c[0], "name": m.group(1), "md": m.group(2), "url": slugify(m.group(1)),
                                   "focus": c[2], "buildsOn": c[3], "group": group["id"]})
    return [g for g in groups if g["paths"]]


def parse_path(md):
    p = {"title": "", "summary": "", "info": [], "levels": {}, "ai": [], "tools": [], "mastery": []}
    section = None
    for line in md.splitlines():
        if line.startswith("# "):
            p["title"] = line[2:].strip()
            continue
        if line.startswith("> ") and not p["summary"]:
            p["summary"] = line[2:].strip()
            continue
        h = re.match(r"^##\s+(.+)$", line)
        if h:
            t = h.group(1)
            lvl = next((k for k, label, _ in LEVELS if label in t), None)
            if lvl:
                section = lvl
                p["levels"][lvl] = {"topics": [], "build": ""}
            elif re.search("How AI", t, re.I):
                section = "ai"
            elif re.search("Key tools", t, re.I):
                section = "tools"
            elif re.search("mastered", t, re.I):
                section = "mastery"
            else:
                section = "other"
            continue
        if section is None and is_row(line):
            c = cells(line)
            if c[0].startswith("**"):
                p["info"].append((strip_md(c[0]), c[1] if len(c) > 1 else ""))
        elif section in p["levels"]:
            lv = p["levels"][section]
            if is_row(line):
                c = cells(line)
                if c[0] != "Topic":
                    lv["topics"].append({"name": strip_md(c[0]), "concepts": split_concepts(c[1] if len(c) > 1 else "")})
            elif line.startswith("**Build:**"):
                lv["build"] = line.replace("**Build:**", "").strip()
        elif section == "ai" and is_row(line):
            c = cells(line)
            if c[0]:
                p["ai"].append((strip_md(c[0]), c[1] if len(c) > 1 else ""))
        elif section == "tools" and is_row(line):
            c = cells(line)
            if c[0] != "Category":
                p["tools"].append((strip_md(c[0]), c[1] if len(c) > 1 else ""))
        elif section == "mastery":
            m = re.match(r"^- \[[ x]\]\s+(.+)$", line)
            if m:
                p["mastery"].append(m.group(1).strip())
    return p


def prerequisites(builds_on, num_to_md, fallback):
    out = []
    for n in re.findall(r"\b\d\d\b", builds_on or ""):
        if n in num_to_md and num_to_md[n] not in out:
            out.append(num_to_md[n])
    if re.search("digital foundations", builds_on or "", re.I):
        out.append("00-digital-foundations")
    elif re.search("foundations", builds_on or "", re.I):
        out.append("00-foundations")
    return out or [fallback]


def last_modified(rel):
    try:
        out = subprocess.run(["git", "log", "-1", "--format=%cI", "--", rel], cwd=ROOT,
                             capture_output=True, text=True, check=True).stdout.strip()
        if out:
            return out
    except (OSError, subprocess.CalledProcessError):
        pass
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


# ---------- rendering ----------

class Site:
    def __init__(self):
        self.groups = parse_readme()
        start = {"id": "start-here", "name": "Start here", "paths": []}
        for f in FOUNDATIONS:
            start["paths"].append({**f, "group": "start-here"})
        self.areas = [start] + self.groups
        for i, g in enumerate(self.areas):
            g["color"] = "#a1a1aa" if g["id"] == "start-here" else COLORS[(i - 1) % len(COLORS)]
        self.paths = [p for g in self.areas for p in g["paths"]]
        self.by_md = {p["md"]: p for p in self.paths}
        self.area_of = {g["id"]: g for g in self.areas}
        urls = [p["url"] for p in self.paths]
        dupes = {u for u in urls if urls.count(u) > 1}
        if dupes:
            raise SystemExit(f"Duplicate page URLs: {dupes}")
        for p in self.paths:
            p["data"] = parse_path((ROOT / "paths" / f"{p['md']}.md").read_text())
            p["lastmod"] = last_modified(f"paths/{p['md']}.md")
            p["concepts"] = sum(len(t["concepts"]) for lv in p["data"]["levels"].values() for t in lv["topics"])
        num_to_md = {p["num"]: p["md"] for g in self.groups for p in g["paths"]}
        self.edges = []
        for g in self.groups:
            fb = "00-digital-foundations" if g["id"] in NON_CODE else "00-foundations"
            for p in g["paths"]:
                for src in prerequisites(p["buildsOn"], num_to_md, fb):
                    if src != p["md"]:
                        self.edges.append((src, p["md"]))
        self.total_concepts = sum(p["concepts"] for p in self.paths)
        self.role_count = sum(len(g["paths"]) for g in self.groups)

    def href(self, p, depth):
        return f"{'../' * depth}roadmaps/{p['url']}/"

    def inline(self, md, depth):
        s = esc(md)
        s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
        s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)

        def link(m):
            text, target = m.group(1), html.unescape(m.group(2))
            md_name = re.search(r"(\d\d-[a-z0-9-]+)\.md$", target)
            if md_name and md_name.group(1) in self.by_md:
                return f'<a href="{self.href(self.by_md[md_name.group(1)], depth)}">{text}</a>'
            if target.startswith("http"):
                return f'<a href="{esc(target)}" rel="noopener">{text}</a>'
            return f'<a href="{REPO}/blob/main/{esc(target.lstrip("./"))}" rel="noopener">{text}</a>'

        return re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, s)

    def layout(self, *, title, description, path, body, depth, active="", jsonld=None,
               scripts="", noindex=False, og_type="website"):
        pre = "../" * depth
        url = SITE_URL + path
        verify = "".join(f'\n  <meta name="{k}" content="{esc(v)}">' for k, v in VERIFY.items() if v)
        ld = ""
        if jsonld:
            ld = '\n  <script type="application/ld+json">' + json.dumps(jsonld, ensure_ascii=False).replace("</", "<\\/") + "</script>"
        nav = "".join(
            f'<a href="{pre}{href}"{" aria-current=\"page\"" if key == active else ""}>{label}</a>'
            for key, href, label in [("home", "", "Roadmaps"), ("tree", "skill-tree/", "Skill tree"), ("quiz", "quiz/", "Quiz")]
        )
        return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(description)}">
  {'<meta name="robots" content="noindex">' if noindex else f'<link rel="canonical" href="{url}">'}
  <meta name="author" content="{AUTHOR['name']}">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#09090b" media="(prefers-color-scheme: dark)">
  <meta property="og:site_name" content="{NAME}">
  <meta property="og:type" content="{og_type}">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(description)}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITE_URL}assets/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Tech Career Paths: roadmaps for 90 tech careers">
  <meta property="og:locale" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{esc(title)}">
  <meta name="twitter:description" content="{esc(description)}">
  <meta name="twitter:image" content="{SITE_URL}assets/og.png">{verify}
  <link rel="icon" href="{pre}assets/logo.svg" type="image/svg+xml">
  <link rel="sitemap" type="application/xml" href="{pre}sitemap.xml">
  <link rel="stylesheet" href="{pre}assets/style.css">
  <script>document.documentElement.dataset.theme=localStorage.getItem("tcp:theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")</script>{ld}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="{pre or './'}">{LOGO}<span>{NAME}</span></a>
      <nav class="nav" aria-label="Main">{nav}</nav>
      <div class="topbar-actions">
        <a class="icon-btn gh" href="{REPO}" rel="noopener" aria-label="GitHub repository" title="GitHub repository">{ICON['github']}</a>
        <button class="icon-btn" id="theme-toggle" type="button" aria-label="Toggle colour theme" title="Toggle colour theme">{ICON['moon']}{ICON['sun']}</button>
      </div>
    </div>
  </header>
  <main id="main" tabindex="-1">
{body}
  </main>
  <footer class="footer">
    <div class="footer-inner">
      <span>Free and open source. Content licensed <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener license">CC BY 4.0</a>.</span>
      <nav aria-label="Footer"><a href="{pre or './'}">All roadmaps</a><a href="{pre}skill-tree/">Skill tree</a><a href="{pre}quiz/">Career quiz</a><a href="{REPO}" rel="noopener">GitHub</a></nav>
    </div>
  </footer>
  <script src="{pre}assets/main.js" defer></script>{scripts}
</body>
</html>
"""

    # ----- pages -----

    def home(self):
        rows = []
        for g in self.areas:
            items = "".join(
                f"""<li data-search="{esc((p['name'] + ' ' + p['focus'] + ' ' + dict(p['data']['info']).get('Common job titles', '')).lower())}" data-md="{p['md']}"><a class="row" href="roadmaps/{p['url']}/">
          <span class="num">{p['num']}</span>
          <span class="title"><b>{esc(p['name'])}</b><span class="focus">{esc(p['focus'])}</span><span class="hits" hidden></span></span>
          <span class="meta-r">{p['concepts']} concepts</span>{ICON['chev']}
        </a></li>"""
                for p in g["paths"])
            rows.append(f"""<section class="group" id="{g['id']}" data-group="{g['id']}">
        <h2 class="group-h"><span class="dot" style="--c:{g['color']}"></span>{esc(g['name'])} <span class="count">{len(g['paths'])}</span></h2>
        <ul class="rows">{items}</ul>
      </section>""")
        areas = "".join(
            f'<li><a class="area-btn" href="#{g["id"]}" data-area="{g["id"]}"><span class="dot" style="--c:{g["color"]}"></span><span class="name">{esc(g["name"])}</span><span class="count">{len(g["paths"])}</span></a></li>'
            for g in self.areas)
        levels = "".join(f'<div><h3><span class="dot {k}"></span>{label}</h3><p>{desc}</p></div>' for k, label, desc in LEVELS)
        n, c = self.role_count, f"{self.total_concepts:,}"
        body = f"""    <section class="intro">
      <div>
        <h1>Roadmaps for {n} tech careers</h1>
        <p>Free, structured roadmaps for software, AI, cybersecurity, data, design, marketing and product roles. Each one lists exactly what to learn at beginner, intermediate and advanced level, with a project to build at every stage.</p>
        <div class="figures">
          <div class="figure"><b>{n}</b><span>Career roadmaps</span></div>
          <div class="figure"><b>{c}</b><span>Concepts</span></div>
          <div class="figure"><b>{len(self.groups)}</b><span>Areas</span></div>
          <div class="figure"><b>3</b><span>Levels each</span></div>
        </div>
      </div>
      <div class="intro-actions">
        <a class="btn primary" href="quiz/">Find your path</a>
        <a class="btn" href="skill-tree/">Skill tree</a>
      </div>
    </section>
    <div class="browse">
      <aside class="sidebar" aria-label="Areas">
        <h2>Areas</h2>
        <ul class="area-list">
          <li><a class="area-btn" href="#" data-area="all" aria-current="true"><span class="name">All roadmaps</span><span class="count">{len(self.paths)}</span></a></li>
          {areas}
        </ul>
      </aside>
      <div>
        <div class="search">{ICON['search']}
          <label class="sr-only" for="q">Search roadmaps and concepts</label>
          <input id="q" type="search" placeholder="Search {n} roadmaps and {c} concepts" autocomplete="off" spellcheck="false">
          <kbd>/</kbd>
        </div>
        <div id="results">
      {''.join(rows)}
        </div>
        <p class="empty" id="no-results" hidden></p>
      </div>
    </div>
    <section class="how" aria-labelledby="how-h">
      <h2 id="how-h">How each roadmap works</h2>
      <p>Every roadmap splits a role into three levels. Each level is a table of topics and the specific concepts to master, followed by a project that proves you can apply them. Roadmaps also cover how AI is changing the role, the key tools, and a checklist for knowing when you've mastered it.</p>
      <div class="levels-3">{levels}</div>
      <p>New to tech? Start with <a href="roadmaps/foundations/">Foundations</a> for engineering, data, AI and security, or <a href="roadmaps/digital-foundations/">Digital Foundations</a> for design, content, marketing, product and support. Not sure which role fits? <a href="quiz/">Take the career quiz</a>.</p>
    </section>"""
        jsonld = {"@context": "https://schema.org", "@graph": [
            {"@type": "WebSite", "@id": SITE_URL + "#website", "url": SITE_URL, "name": NAME,
             "description": "Free roadmaps for 90 tech careers, from beginner to advanced.", "inLanguage": "en", "publisher": AUTHOR},
            {"@type": "ItemList", "name": "Tech career roadmaps", "numberOfItems": len(self.paths),
             "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": f"{p['name']} Roadmap",
                                  "url": SITE_URL + f"roadmaps/{p['url']}/"} for i, p in enumerate(self.paths)]},
        ]}
        return self.layout(
            title=f"Tech Career Roadmaps: {n} Free Paths from Beginner to Advanced",
            description=f"Free roadmaps for {n} tech careers in software, AI, cybersecurity, data, design, marketing and product. What to learn from beginner to advanced.",
            path="", body=body, depth=0, active="home", jsonld=jsonld)

    def roadmap(self, p):
        d, depth, g = p["data"], 2, self.area_of[p["group"]]
        url = SITE_URL + f"roadmaps/{p['url']}/"
        il = lambda s: self.inline(s, depth)
        info = "".join(f"<dt>{esc(k)}</dt><dd>{il(v)}</dd>" for k, v in d["info"])
        levels, toc = [], []
        for key, label, desc in LEVELS:
            lv = d["levels"].get(key)
            if not lv:
                continue
            count = sum(len(t["concepts"]) for t in lv["topics"])
            topics = "".join(
                f'<div class="topic"><h3>{il(t["name"])}</h3><ul class="concepts">{"".join(f"<li>{il(c)}</li>" for c in t["concepts"])}</ul></div>'
                for t in lv["topics"])
            build = f'<div class="project"><h3>Project</h3><p>{il(lv["build"])}</p></div>' if lv["build"] else ""
            levels.append(f"""<section class="level" id="{key}" aria-labelledby="h-{key}">
          <div class="level-h"><span class="dot {key}"></span><h2 id="h-{key}">{label}</h2><span class="tally">{count} concepts</span></div>
          <p class="level-desc">{desc}</p>
          {topics}{build}
        </section>""")
            toc.append((key, label))
        sections = []
        if d["ai"]:
            sections.append(("ai", "How AI is changing this role",
                             '<div class="ai-grid">' + "".join(f"<div><h3>{esc(k)}</h3><p>{il(v)}</p></div>" for k, v in d["ai"]) + "</div>"))
        if d["tools"]:
            sections.append(("tools", "Key tools",
                             '<dl class="tools">' + "".join(f"<div><dt>{esc(k)}</dt><dd>{il(v)}</dd></div>" for k, v in d["tools"]) + "</dl>"))
        if d["mastery"]:
            sections.append(("mastery", "You've mastered it when",
                             '<ul class="checklist">' + "".join(f"<li>{il(m)}</li>" for m in d["mastery"]) + "</ul>"))
        before = [self.by_md[s] for s, t in self.edges if t == p["md"]]
        after = [self.by_md[t] for s, t in self.edges if s == p["md"]]
        link_list = lambda xs: ('<ul class="link-list">' + "".join(
            f'<li><a href="{self.href(x, depth)}"><b>{esc(x["name"])}</b><span>{esc(x["focus"])}</span></a></li>' for x in xs) + "</ul>") if xs else '<p class="muted">This is a starting point.</p>'
        sections.append(("next", "Where this path fits",
                         f'<div class="fits"><div><h3>Learn first</h3>{link_list(before)}</div><div><h3>Leads to</h3>{link_list(after) if after else "<p class=muted>A specialist path. See related paths above.</p>"}</div></div>'))
        toc += [(i, t) for i, t, _ in sections]
        name = p["name"]
        h1 = f"{name} Roadmap"
        body = f"""    <nav class="crumbs" aria-label="Breadcrumb"><a href="../../">Roadmaps</a><span class="sep">/</span><a href="../../#{g['id']}">{esc(g['name'])}</a></nav>
    <div class="doc">
      <header class="doc-head">
        <span class="eyebrow"><span class="dot" style="--c:{g['color']}"></span>{'Start here' if p['num'] == '00' else f"Path {p['num']}"} · {p['concepts']} concepts · 3 levels</span>
        <h1>{esc(h1)}</h1>
        <p class="summary">{il(d['summary'])}</p>
        <dl class="meta">{info}</dl>
      </header>
      <article class="doc-body">
        {''.join(levels)}
        {''.join(f'<section class="doc-section" id="{i}" aria-labelledby="h-{i}"><h2 id="h-{i}">{t}</h2>{b}</section>' for i, t, b in sections)}
        <p class="updated">Last updated <time datetime="{p['lastmod']}">{datetime.fromisoformat(p['lastmod']).strftime('%-d %B %Y')}</time>. Spotted something missing or out of date? <a href="{REPO}/blob/main/paths/{p['md']}.md" rel="noopener">Suggest an edit on GitHub</a>.</p>
      </article>
      <aside class="aside" aria-label="On this page">
        <div class="toc-block">
          <h2>On this page</h2>
          <ul class="toc">{''.join(f'<li><a href="#{i}">{t}</a></li>' for i, t in toc)}</ul>
        </div>
        <div class="aside-actions">
          <a class="btn sm ghost" href="../../skill-tree/#{p['md']}">{ICON['tree']} See it on the skill tree</a>
          <a class="btn sm ghost" href="../../quiz/">{ICON['quiz']} Not sure? Take the quiz</a>
          <a class="btn sm ghost" href="{REPO}/blob/main/paths/{p['md']}.md" rel="noopener">{ICON['file']} View as Markdown</a>
          <a class="btn sm ghost" href="{REPO}/edit/main/paths/{p['md']}.md" rel="noopener">{ICON['edit']} Suggest an edit</a>
        </div>
      </aside>
    </div>"""
        title = p.get("seo") or next(t for t in (f"{name} Roadmap: Beginner to Advanced Skills", f"{name} Roadmap and Skills", f"{name} Roadmap") if len(t) <= 62 or t.endswith("Roadmap"))
        topics = [t["name"] for lv in d["levels"].values() for t in lv["topics"]]
        summary = strip_md(d["summary"]).rstrip(".")
        for k in (4, 3, 2, 1):
            desc = f"{summary}. Learn {', '.join(topics[:k])} and more, beginner to advanced."
            if len(desc) <= 158:
                break
        else:
            desc = f"{summary}. A free roadmap from beginner to advanced."
        jobs = dict(d["info"]).get("Common job titles", "")
        jsonld = {"@context": "https://schema.org", "@graph": [
            {"@type": "Article", "@id": url + "#article", "headline": h1, "description": desc, "url": url,
             "mainEntityOfPage": url, "image": SITE_URL + "assets/og.png", "inLanguage": "en",
             "dateModified": p["lastmod"], "author": AUTHOR, "publisher": AUTHOR,
             "isPartOf": {"@id": SITE_URL + "#website"}, "license": "https://creativecommons.org/licenses/by/4.0/",
             "about": {"@type": "Occupation", "name": name, "description": strip_md(d["summary"]),
                       "skills": ", ".join(topics),
                       **({"alternateName": [j.strip() for j in strip_md(jobs).split(",") if j.strip()]} if jobs else {})}},
            {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Roadmaps", "item": SITE_URL},
                {"@type": "ListItem", "position": 2, "name": g["name"], "item": SITE_URL + "#" + g["id"]},
                {"@type": "ListItem", "position": 3, "name": h1, "item": url}]},
        ]}
        return self.layout(title=title, description=desc, path=f"roadmaps/{p['url']}/", body=body, depth=depth,
                           active="home", jsonld=jsonld, og_type="article")

    def graph_json(self, depth):
        data = {
            "areas": [{"id": g["id"], "name": g["name"], "color": g["color"]} for g in self.areas],
            "paths": [{"id": p["md"], "num": p["num"], "name": p["name"], "focus": p["focus"], "group": p["group"],
                       "href": self.href(p, depth)} for p in self.paths],
            "edges": [{"source": s, "target": t} for s, t in self.edges],
        }
        return json.dumps(data, ensure_ascii=False).replace("</", "<\\/")

    def tree(self):
        legend = "".join(f'<button type="button" data-legend="{"foundations" if g["id"] == "start-here" else g["id"]}" aria-pressed="true"><span class="dot" style="--c:{g["color"]}"></span>{esc(g["name"])}</button>' for g in self.areas)
        body = f"""    <header class="page-head"><h1>Tech career skill tree</h1><p>How all {self.role_count} roadmaps connect. Each arrow points from what to learn first to where it leads. Hover a path to trace its route, or select it for details.</p></header>
    <div class="legend" role="group" aria-label="Show or hide areas">{legend}</div>
    <div class="tree-wrap" id="tree"><span class="tree-hint">Scroll to zoom · Drag to pan</span><noscript><p class="empty">The interactive map needs JavaScript. Browse <a href="../">all roadmaps</a> instead.</p></noscript></div>
    <script type="application/json" id="graph-data">{self.graph_json(1)}</script>"""
        return self.layout(
            title="Tech Career Skill Tree: How 90 Tech Roles Connect",
            description="An interactive map of how 90 tech careers connect. See what to learn first and where each role can lead, from software and AI to security, design and marketing.",
            path="skill-tree/", body=body, depth=1, active="tree",
            scripts='\n  <script type="module" src="../assets/tree-page.js"></script>')

    def quiz(self):
        body = f"""    <div class="quiz" id="quiz"><header class="page-head"><h1>Which tech career is right for you?</h1><p>Eight short questions about what you enjoy and what you want from your career. You'll get your best-matching roadmaps out of {self.role_count}, with the reasons for each.</p></header><noscript><p>The quiz needs JavaScript. Browse <a href="../">all roadmaps</a> instead.</p></noscript></div>
    <script type="application/json" id="graph-data">{self.graph_json(1)}</script>"""
        return self.layout(
            title="Tech Career Quiz: Find the Right Tech Role for You",
            description=f"Answer eight quick questions and get matched with the tech careers that fit you best out of {self.role_count}, with a free roadmap for each.",
            path="quiz/", body=body, depth=1, active="quiz",
            scripts='\n  <script type="module" src="../assets/quiz-page.js"></script>')

    def not_found(self):
        body = """    <div class="notfound"><p class="eyebrow">404</p><h1>Page not found</h1><p class="muted">That page doesn't exist or has moved.</p><p><a class="btn primary" href="/tech-career-paths/">Browse all roadmaps</a></p></div>"""
        page = self.layout(title=f"Page not found · {NAME}", description="Page not found.", path="404.html",
                           body=body, depth=0, noindex=True)
        # 404.html is served at any depth, so use absolute asset URLs.
        return re.sub(r'(href|src)="(assets/|skill-tree/|quiz/|sitemap\.xml|\./)', lambda m: f'{m.group(1)}="/tech-career-paths/{"" if m.group(2) == "./" else m.group(2)}', page)

    def search_index(self):
        idx = {}
        for p in self.paths:
            idx[p["md"]] = sorted({strip_md(c) for lv in p["data"]["levels"].values() for t in lv["topics"] for c in [t["name"], *t["concepts"]]})
        return json.dumps(idx, ensure_ascii=False, separators=(",", ":"))

    def sitemap(self):
        newest = max(p["lastmod"] for p in self.paths)
        urls = [("", newest, "1.0"), ("skill-tree/", newest, "0.6"), ("quiz/", newest, "0.6")]
        urls += [(f"roadmaps/{p['url']}/", p["lastmod"], "0.8") for p in self.paths]
        body = "".join(f"  <url><loc>{SITE_URL}{u}</loc><lastmod>{m}</lastmod><priority>{pr}</priority></url>\n" for u, m, pr in urls)
        return f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{body}</urlset>\n'

    def llms(self):
        lines = [f"# {NAME}", "", f"> Free roadmaps for {self.role_count} tech careers. Each lists the concepts to master at beginner, intermediate and advanced level, a project per level, key tools and how AI is changing the role. Licensed CC BY 4.0.", ""]
        for g in self.areas:
            lines.append(f"## {g['name']}")
            lines += [f"- [{p['name']} Roadmap]({SITE_URL}roadmaps/{p['url']}/): {p['focus']}" for p in g["paths"]]
            lines.append("")
        return "\n".join(lines)

    def security_txt(self):
        # RFC 9116. Expires is renewed on every deploy, so it never lapses while the site is maintained.
        expires = (datetime.now(timezone.utc) + timedelta(days=365)).strftime("%Y-%m-%dT00:00:00Z")
        return (f"Contact: {REPO}/security/advisories/new\n"
                f"Expires: {expires}\n"
                f"Policy: {REPO}/blob/main/SECURITY.md\n"
                f"Canonical: {SITE_URL}.well-known/security.txt\n"
                "Preferred-Languages: en\n")

    def build(self):
        if OUT.exists():
            shutil.rmtree(OUT)
        (OUT / "assets").mkdir(parents=True)
        for f in ASSETS.iterdir():
            if f.is_file():
                shutil.copy2(f, OUT / "assets" / f.name)
        write = lambda rel, text: ((OUT / rel).parent.mkdir(parents=True, exist_ok=True), (OUT / rel).write_text(text))
        write("index.html", self.home())
        write("skill-tree/index.html", self.tree())
        write("quiz/index.html", self.quiz())
        write("404.html", self.not_found())
        for p in self.paths:
            write(f"roadmaps/{p['url']}/index.html", self.roadmap(p))
        write("assets/search-index.json", self.search_index())
        write("sitemap.xml", self.sitemap())
        write("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {SITE_URL}sitemap.xml\n")
        write(".well-known/security.txt", self.security_txt())
        # Files that must sit at the site root as-is (search engine verification files etc.).
        shutil.copytree(ASSETS / "root", OUT, dirs_exist_ok=True)
        write("llms.txt", self.llms())
        write(".nojekyll", "")
        print(f"✓ Built {len(self.paths)} roadmap pages + home, skill tree, quiz, 404 and sitemap into {OUT.relative_to(ROOT)}/")


if __name__ == "__main__":
    Site().build()
