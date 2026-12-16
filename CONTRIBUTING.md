# Contributing

Thanks for helping make these career paths better! Every path is plain Markdown, so you can contribute right from GitHub's editor.

## Ways to help
- **Fix or improve a path:** open the file in [`paths/`](paths/), click the pencil icon, and propose a change. Or [open an issue](../../issues/new/choose).
- **Suggest a new path:** use the [new path issue form](../../issues/new/choose).
- **Report a bug in the website:** open an issue with your browser and steps to reproduce.

## How a path file is structured
Copy [`templates/career-path.md`](templates/career-path.md). Every path has, in this order:

1. `# Title` and a one-line `> summary`
2. An info table: **Builds on**, **Common job titles**, **Related paths**
3. `## 🟢 Beginner`, `## 🟡 Intermediate`, `## 🔴 Advanced`: each a `| Topic | What to master |` table, then a `**Build:**` project
4. `## 🤖 How AI is changing this role`
5. `## 🧰 Key tools`
6. `## ✅ You've mastered it when` with `- [ ]` items

The website reads these files directly, so keeping this structure is what makes the checkboxes and progress tracking work.

## Writing guidelines
- **Be specific.** Name real concepts, separated by commas: `Flexbox, CSS Grid, container queries`, not `learn layout`.
- **Levels mean:** Beginner = job-ready junior, Intermediate = independent mid-level, Advanced = senior or lead.
- **Prefer categories over single vendors** when several tools are common.
- **Avoid commas inside a single concept** unless they're in parentheses, because each comma-separated item becomes its own checkbox on the site.
- Editing a concept's wording resets that one checkbox for people who ticked it, so only reword when it really helps.

## Before you open a pull request
```bash
python3 scripts/validate.py          # checks structure and links
python3 scripts/build_skill_tree.py  # only if you changed README.md
```
Both also run automatically on every pull request.

## Running the website locally
```bash
python3 -m http.server 8000
# then open http://localhost:8000
```
There's no build step: `index.html` loads `site/app.js`, which reads `README.md` and `paths/*.md` in the browser.

## License
By contributing, you agree your contributions are licensed under [CC BY 4.0](LICENSE).
