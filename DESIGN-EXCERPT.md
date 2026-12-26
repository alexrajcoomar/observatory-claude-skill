# Design excerpt: Observatory editorial

Condensed design system. Reference it from CLAUDE.md with `@DESIGN-EXCERPT.md`.

## Thesis

A museum label or a well-set annual report. Lines explain structure. Numbers are typography. Restraint comes first.

## Tokens

| Token | Obsidian (default) | Parchment (`data-theme="light"`) |
| --- | --- | --- |
| --bg | #0b0d10 | #f6f3ec |
| --surface | #11151b | #fcfaf5 |
| --surface-subtle | #161b23 | #efebe1 |
| --ink | #ece8df | #17191c |
| --ink-muted | #9aa3ad | #55524b |
| --border | rgba(255,255,255,0.11) | rgba(23,25,28,0.14) |
| --border-strong | rgba(255,255,255,0.28) | rgba(23,25,28,0.34) |
| --rule-heavy | #ece8df | #17191c |
| --accent | #d4a853 | #8a5a18 |
| --accent-ink | #0b0d10 | #fcfaf5 |
| --accent-soft | #1d1c17 | #efe6d3 |
| --positive | #8fc9a6 | #1f5a38 |
| --negative | #e8a08f | #8f2d1f |
| --indigo | #4a5590 | #2b3566 |

- One accent per view. Gold marks the single most important figure or control.
- Positive and negative are for financial deltas only, always with a sign or a word.
- Chart series in order: ink, gold, indigo, muted ink.
- Radius 2px. 1px hairlines. No drop shadows.

## Type scale

Titles: Iowan Old Style, Palatino, Georgia, serif. Body: system sans. Code: system monospace.

| Use | Size / line height |
| --- | --- |
| Hero headline | 56px / 1.05 (mobile 38px) |
| Page title | 40px / 1.1 (mobile 30px) |
| Section title | 28px / 1.2 |
| Exhibit title | 21px / 1.3 |
| Body | 17px / 1.6, 68 characters per line at most |
| Caption | 14px / 1.5 |
| Label | 12px / 1.4, uppercase, 0.08em spacing |

## Numeric rules

- `font-variant-numeric: tabular-nums lining-nums` on tables, KPIs, axes and prices.
- Right-align numeric columns. Keep decimals consistent.
- Units and currency in the header or label, not in every cell.
- Accounting negatives in parentheses: (1,240).
- Color a variance by its effect, not its sign. Pair color with Fav or Adv.
- Percent change on a zero base is "n/a".
- Totals must foot. If rounded figures do not add, say so. Never alter a figure to force a total.
- Never invent data. Label sample figures.
- Reserve width for values that update.

## Spacing

4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Separate sections with rules, not nested cards. Check 1440px and 390px with no horizontal scroll.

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
11. Em dashes in copy or UI text.
12. Low-contrast grey text, or text over busy line art.
13. Layouts that break or scroll sideways at 390px.
14. Decoration that competes with the content.
