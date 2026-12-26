# Observatory Claude Skill

Two free Claude skills for financial and analytical interfaces that read like a well-set annual report.

`Claude Code skills` | `Plain HTML and CSS` | `No dependencies` | `MIT`

Made by [Observatory Studio](https://observatory-studio.pages.dev/), which also sells [Exhibit Studio](https://observatory-studio.pages.dev/#exhibit-studio) and [Observatory UI Kit](https://observatory-studio.pages.dev/#ui-kit).

The paid component set, Observatory UI Kit, one-time payment: [Solo, $29](https://buy.polar.sh/polar_cl_afnQG1UmCvf1w4081MVVP06mndC8hQfHbQp8h2QjEyy) or [Studio, $49](https://buy.polar.sh/polar_cl_ZLHTiAEI6zRo3X5F1WQW1wwsdoNuvP4uqcEkM478rRL)

![Observatory editorial skill: a KPI strip in Obsidian](docs/hero-obsidian.png)

## What it does

The repository has two skills. Use either one alone, or both together.

| Skill | What it does | What it carries |
| --- | --- | --- |
| `observatory-editorial` | Sets the house style for a whole page: dashboards, KPI strips, exhibits, reports | Rules, design tokens and a list of 14 bans |
| `editorial-ledger` | Sets financial tables properly, above all actual against budget | Rules, design tokens, the Ledger component from Observatory UI Kit, and a script that checks totals equal their parts |

`observatory-editorial` teaches Claude Code to build financial and analytical interfaces in a museum-grade editorial style: Obsidian and Parchment themes, hairline rules, serif titles and tabular numerals. It gives Claude concrete bans and numbers, so the output avoids the usual AI slop of gradients, glows and oversized rounded cards. Cursor and Codex can use the same rules through a short manual step.

`editorial-ledger` gives Claude a finished component, so the table is not redrawn from scratch each time. Totals are added up from their rows, and every variance is marked in words as well as color.

## What is in the repo

```text
observatory-claude-skill/
├── .gitignore
├── README.md
├── DESIGN-EXCERPT.md
├── LICENSE                      (MIT)
├── docs/
│   ├── .gitkeep
│   └── hero-obsidian.png
├── skills/
│   ├── observatory-editorial/
│   │   ├── SKILL.md             instructions Claude loads
│   │   ├── tokens.css           Obsidian and Parchment tokens
│   │   └── NEVER-DO.md          the 14 bans
│   └── editorial-ledger/
│       ├── SKILL.md             instructions Claude loads
│       ├── assets/
│       │   ├── obs-ledger.js    the Ledger component, one file
│       │   └── tokens.css       Obsidian and Parchment tokens
│       ├── references/
│       │   └── component.md     data shape, attributes, React usage
│       └── scripts/
│           └── foot.mjs         checks that totals equal their parts
└── examples/
    ├── kpi-strip.html
    ├── variance-table.html
    └── exhibit-plate.html
```

Each example is a single HTML file. Open it in a browser. There is nothing to build.

## Install

### Claude Code: personal (all your projects)

This installs both skills.

```bash
git clone "https://github.com/alexrajcoomar/observatory-claude-skill" && mkdir -p ~/.claude/skills && cp -R observatory-claude-skill/skills/observatory-editorial observatory-claude-skill/skills/editorial-ledger ~/.claude/skills/
```

For one skill only, leave the other folder out of the last command.

### Claude Code: one project

Run this from your project root. It installs both skills.

```bash
src="$(mktemp -d)" && git clone "https://github.com/alexrajcoomar/observatory-claude-skill" "$src" && mkdir -p .claude/skills && cp -R "$src/skills/observatory-editorial" "$src/skills/editorial-ledger" .claude/skills/ && cp "$src/DESIGN-EXCERPT.md" .
```

Claude loads a skill when your request matches its description. You can also call one by name with `/observatory-editorial` or `/editorial-ledger`.

### Optional: one line for CLAUDE.md

Copy `DESIGN-EXCERPT.md` into your project root (the project install above already does), then add this line to `CLAUDE.md`:

```text
Design system: read @DESIGN-EXCERPT.md before any visual work. Where a generic design skill conflicts with it, DESIGN-EXCERPT.md wins.
```

### Cursor (manual step)

This is not a skill install. You copy the rules by hand.

1. Create `.cursor/rules/observatory-editorial.mdc` in your project.
2. Paste in the contents of `tokens.css` and `NEVER-DO.md`.
3. In the rule settings, apply it to your UI files.

These steps cover `observatory-editorial`. To use Ledger in any editor, or with no AI at all, copy `skills/editorial-ledger/assets/obs-ledger.js` into your page and follow `skills/editorial-ledger/references/component.md`.

### Codex (manual step)

1. Open or create `AGENTS.md` in your project root.
2. Add a "Design system" heading.
3. Paste the contents of `tokens.css` and `NEVER-DO.md` under it.

## Usage

Four prompts that should trigger a skill. Output varies from run to run, so review it as you would any draft.

**1. KPI strip**

> Build a KPI strip for monthly revenue, gross margin, operating expense and cash. Use the figures in kpis.csv.

Expect one HTML file: four cells divided by hairlines, small uppercase labels, tabular numerals, a stated comparison basis under each value, and a source line.

**2. Variance table**

> Make a budget vs actual variance table for Q3 operating expenses, with amount and percent variance.

Expect right-aligned columns, units in the headers, negatives in parentheses, variances marked Fav or Adv in words as well as color, and totals that foot.

**3. Exhibit plate**

> Turn this profit bridge into an exhibit for a board pack. It needs to print well on light paper.

Expect a framed plate in Parchment: exhibit number, serif title, labeled chart, one gold highlight and a source line.

**4. Ledger**

> Set this budget report as an editorial ledger. Use the figures in budget.csv.

Expect the Ledger component with your figures in it: parentheses for negatives, F or U beside each variance, and totals added up from their rows. If a total you gave does not equal its parts, Claude should tell you the difference.

## The observatory-editorial skill, in full

This is `skills/observatory-editorial/SKILL.md`. It is useful on its own. The other skill is in `skills/editorial-ledger/SKILL.md`.

```markdown
---
name: observatory-editorial
description: Editorial design system for financial and analytical interfaces (Obsidian dark and Parchment light, hairlines, serif titles, tabular numerals). Use when building or restyling financial dashboards, KPI strips, variance tables, budget vs actual views, finance exhibits, charts for reports, or any editorial UI.
---

# Observatory editorial

The look: a museum label or a well-set annual report. Lines explain structure. Restraint comes first.

Read tokens.css in this folder and use its variables. Do not invent new colors.
Read NEVER-DO.md for the full ban list.

## Tokens in brief
- Obsidian (default): ground #0b0d10, ink #ece8df, gold #d4a853.
- Parchment ([data-theme="light"]): paper #f6f3ec, ink #17191c, bronze #8a5a18.
- Radius 2px. 1px hairlines. No drop shadows.
- Spacing: 4, 8, 12, 16, 24, 32, 48, 64.
- One accent per view. Gold marks the single most important figure or control.
- Chart series in order: ink, gold, indigo, muted ink. Label series directly.

## Type
- Titles: Iowan Old Style, Palatino, Georgia, serif.
- Body and controls: system sans.
- File names and code: system monospace.
- Sizes: page title 40px (mobile 30px), section 28px, exhibit 21px, body 17px, caption 14px, label 12px uppercase with 0.08em spacing.
- Body lines: 68 characters at most.

## Numbers
- font-variant-numeric: tabular-nums lining-nums on every table, KPI, axis and price.
- Right-align numeric columns. Keep decimals consistent.
- Put units and currency in the column header or label, not in every cell.
- Accounting negatives in parentheses: (1,240).
- Color variances by effect, not by sign: a cost overrun is adverse. Pair color with Fav or Adv.
- Percent change on a zero base is "n/a".
- Check that totals foot. If rounded figures do not add, say so in a note. Never alter a figure to force a total.
- Never invent data. Label sample figures as sample figures.
- Reserve width for values that update, so nothing shifts.

## Structure by component
- KPI strip: label, value, comparison with its basis. Hairline dividers, not cards.
- Variance table: line item, budget, actual, variance, variance %, Fav or Adv. Heavier rule above totals.
- Exhibit plate: exhibit number, serif title, hairline frame, body, source line.

## Motion
- 120ms hover and press, 220ms toggles, 480ms panel changes.
- Ease out: cubic-bezier(0.22, 1, 0.36, 1). No bounce. No infinite loops.
- Animate transform and opacity. Honor prefers-reduced-motion.
- Visible 2px focus outline in the accent color.

## Never do
1. Neon or multi-hue gradients.
2. Glows, glass blur or frosted panels.
3. Generic hero with a gradient blob, two pill buttons and a floating mockup.
4. Emoji as icons, cartoons, mascots or clay 3D.
5. Sparkle icons, robot imagery or AI badges.
6. Inter, Poppins or Montserrat as the display face, or more than three font families.
7. Corners of 8px or more, pill-shaped everything, heavy shadows.
8. Rainbow charts, 3D pies, chart junk or unlabeled axes.
9. Bouncy motion, parallax on body text, auto-playing carousels.
10. Lorem ipsum, placeholder logos, invented metrics or testimonials.
11. Em dashes in copy or UI text. Use a colon, comma, period or parentheses.
12. Low-contrast grey text, or text over busy line art.
13. Layouts that break or scroll sideways at 390px.
14. Decoration that competes with the content.

## Self-check before you finish
- Both themes readable? Body contrast at least 4.5:1.
- No horizontal scroll at 390px?
- Numbers tabular, right-aligned and footing?
- Keyboard focus visible? Reduced motion handled?
- Source or sample label present?
- Walk the Never do list, item by item.
```

## Tokens

```css
:root,
[data-theme="dark"] {                 /* Obsidian (default) */
  --bg: #0b0d10;
  --surface: #11151b;
  --surface-subtle: #161b23;
  --ink: #ece8df;
  --ink-muted: #9aa3ad;
  --border: rgba(255, 255, 255, 0.11);
  --border-strong: rgba(255, 255, 255, 0.28);
  --rule-heavy: #ece8df;
  --accent: #d4a853;
  --accent-ink: #0b0d10;
  --accent-soft: #1d1c17;
  --positive: #8fc9a6;
  --negative: #e8a08f;
  --indigo: #4a5590;
  color-scheme: dark;

  --radius: 2px;
  --dur-fast: 120ms;
  --dur-base: 220ms;
  --dur-slow: 480ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --font-display: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  --font-body: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

[data-theme="light"] {                /* Parchment */
  --bg: #f6f3ec;
  --surface: #fcfaf5;
  --surface-subtle: #efebe1;
  --ink: #17191c;
  --ink-muted: #55524b;
  --border: rgba(23, 25, 28, 0.14);
  --border-strong: rgba(23, 25, 28, 0.34);
  --rule-heavy: #17191c;
  --accent: #8a5a18;
  --accent-ink: #fcfaf5;
  --accent-soft: #efe6d3;
  --positive: #1f5a38;
  --negative: #8f2d1f;
  --indigo: #2b3566;
  color-scheme: light;
}
```

## Free skills and Observatory UI Kit

The skills teach Claude the rules, and one component, Ledger, comes with them. The kit gives you the finished set.

| | Free skills | Solo | Studio |
| --- | --- | --- | --- |
| Price | $0 | $29 one-time | $49 one-time |
| Contents | 2 skills, the Ledger component and 3 examples | 8 components, including Ledger | All 9 components, adding Dither Field |
| Design tokens | Yes | Yes | Yes |
| Component code | Ledger only | All 8 | All 9 |
| A prompt for each component | No | Yes | Yes |
| Catalog with live controls | No | Yes | Yes |
| Claude skill for the whole kit | No | Yes | Yes |
| License | MIT | One person | One company |

If the free skills cover your needs, use them and stop there. If you want the finished set with code and prompts ready to copy: [Solo, $29](https://buy.polar.sh/polar_cl_afnQG1UmCvf1w4081MVVP06mndC8hQfHbQp8h2QjEyy) or [Studio, $49](https://buy.polar.sh/polar_cl_ZLHTiAEI6zRo3X5F1WQW1wwsdoNuvP4uqcEkM478rRL). To see all nine components working first, open the [free UI Kit demo](https://observatory-studio.pages.dev/demos/ui-kit/).

## Exhibit Studio

A separate paid product for making finance exhibits rather than interfaces. It includes a page that opens in your browser and saves PNG, SVG and Excel, plus 3 Excel workbooks, 6 Python scripts and 1 AI skill file. One-time payment: [Pro, $24, for one person](https://buy.polar.sh/polar_cl_QApxKniRWfBBrCgHqtdszWry1XMXAVYzkdDH64aXXyD) or [Team, $49, for up to 5 people](https://buy.polar.sh/polar_cl_sGg2jLWY2jHWpLoDO6xJFQOtzWegWw47Wqps82srF1F).

Try the [free Exhibit Studio demo](https://observatory-studio.pages.dev/demos/exhibit-studio/): drag, type or paste figures and the exhibit redraws. Saving files comes with the paid version.

## FAQ

**Do I need the paid kit to use these skills?**
No. Both skills, the Ledger component, the tokens and the examples work on their own.

**Can I use the free skills in client or commercial work?**
Yes. This repo is MIT licensed, Ledger included. The paid kit is licensed separately.

**Is the paid kit a subscription?**
No. Both tiers are a single payment.

**Claude did not use a skill. What now?**
Check that the file is at `~/.claude/skills/observatory-editorial/SKILL.md` or `.claude/skills/observatory-editorial/SKILL.md`, or the same path with `editorial-ledger`. Start a new session, then call `/observatory-editorial` or `/editorial-ledger` by name.

**Does it require React or a build step?**
No. The examples and Ledger are plain HTML, CSS and JavaScript. If your project uses a framework, ask Claude to follow the same tokens inside it. `references/component.md` shows Ledger in React.

**Will it check my accounting?**
No. The skills ask Claude to keep totals footing and not to invent figures, and `foot.mjs` checks that Ledger totals equal their parts. You still need to verify every number.

## Contributing

Issues are welcome: a case where the skill did not trigger, a layout that broke at 390px, a rule that produced poor output. Please include the prompt and a screenshot with no private data in it.

Pull requests should keep the Never Do list intact and pass the self-check above.

## License

The contents of this repository are released under the MIT License. See `LICENSE`.

That includes the Ledger component in `skills/editorial-ledger`. Observatory UI Kit (Solo and Studio) and Exhibit Studio (Pro and Team) are separate paid products with their own licenses. The MIT license here does not extend to the rest of either one.

Maintained by Observatory UI Kit.
