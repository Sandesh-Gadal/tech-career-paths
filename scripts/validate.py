#!/usr/bin/env python3
"""Check that every career path follows the template and every link works.

Run: python3 scripts/validate.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PATHS = ROOT / "paths"
REQUIRED = ["## 🟢 Beginner", "## 🟡 Intermediate", "## 🔴 Advanced", "## ✅ You've mastered it when"]
PATH_ONLY = ["## 🤖 How AI is changing this role", "## 🧰 Key tools"]
errors = []


def err(where, msg):
    errors.append(f"{where}: {msg}")


files = sorted(PATHS.glob("*.md"))
nums = {}
for f in files:
    text = f.read_text(encoding="utf-8")
    name = f.relative_to(ROOT)
    if not re.match(r"^\d\d-[a-z0-9-]+\.md$", f.name):
        err(name, "file name must look like NN-slug.md")
    if not text.startswith("# "):
        err(name, "must start with a '# Title' line")
    if "\n> " not in text:
        err(name, "missing the '> summary' line")
    needed = REQUIRED + ([] if f.name.startswith("00-") else PATH_ONLY)
    positions = []
    for h in needed:
        i = text.find(h)
        if i < 0:
            err(name, f"missing section '{h}'")
        positions.append(i)
    if all(p >= 0 for p in positions[:3]) and positions[:3] != sorted(positions[:3]):
        err(name, "levels must appear in order Beginner, Intermediate, Advanced")
    if text.count("**Build:**") < 3:
        err(name, "each level needs a '**Build:**' project")
    for level in ("Beginner", "Intermediate", "Advanced"):
        block = re.search(rf"## .{{1,2}} {level}\n(.*?)(?=\n## )", text, re.S)
        if block and not re.search(r"^\| \*\*.+?\*\* \| .+ \|$", block.group(1), re.M):
            err(name, f"{level} table has no '| **Topic** | concepts |' rows")
    if "- [ ]" not in text:
        err(name, "mastery checklist needs '- [ ]' items")
    for target in re.findall(r"\]\(([^)#]+\.md)\)", text):
        if not (f.parent / target).resolve().exists():
            err(name, f"broken link to {target}")
    n = f.name[:2]
    if n != "00":
        if n in nums:
            err(name, f"number {n} already used by {nums[n]}")
        nums[n] = f.name

readme = (ROOT / "README.md").read_text(encoding="utf-8")
linked = set(re.findall(r"\(paths/([^)]+\.md)\)", readme))
for f in files:
    if f.name not in linked:
        err("README.md", f"does not link {f.name}")
for target in linked:
    if not (PATHS / target).exists():
        err("README.md", f"links missing file paths/{target}")
rows = re.findall(r"^\| (\d\d) \| \[", readme, re.M)
dupes = {r for r in rows if rows.count(r) > 1}
if dupes:
    err("README.md", f"duplicate rows for {sorted(dupes)}")

if errors:
    print(f"✗ {len(errors)} problem(s):")
    print("\n".join(f"  - {e}" for e in errors))
    sys.exit(1)
print(f"✓ {len(files)} files valid, {len(rows)} paths indexed, all links work")
