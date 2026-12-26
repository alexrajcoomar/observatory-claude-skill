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
