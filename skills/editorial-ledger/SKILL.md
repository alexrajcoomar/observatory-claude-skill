---
name: editorial-ledger
description: Set financial tables the way a well-made annual report does. Use when building or restyling any interface that shows money or measured figures in rows, such as actual against budget, income statements, variance reports, KPI tables, pricing or forecast tables, in HTML, React, Vue or Svelte. Also use when the user says a table or dashboard looks generic, or asks for an editorial or print look for numbers.
---

# Editorial Ledger

A reader trusts a table that is easy to check. Every rule here makes the figures easier to check.

## Steps

1. **Read the data first.** Find the unit, the period, the sign convention and which rows are totals. If a stated total does not equal its parts, tell the user the difference. Do not adjust a figure to make it fit.
2. **Choose the build.**
   - Actual against budget (or any two columns with a variance): use the component in `assets/obs-ledger.js`. Copy it into the project unchanged. Read `references/component.md` for its data shape and attributes.
   - Any other table: write a plain HTML table that follows the rules below, with the tokens in `assets/tokens.css`.
3. **Set the table** by the rules.
4. **Check it** with the list at the end. Fix what fails before you say it is done.

## Rules for figures

- Use `font-variant-numeric: tabular-nums lining-nums` on every figure.
- Right-align numbers and their column headings. Left-align row labels.
- Give every figure in a column the same number of decimals. Fewer is better: thousands with no decimals beat dollars and cents.
- State the unit once, in the header ("$ thousands"). Do not repeat it in cells.
- Put negatives in parentheses: `(1,240)`. Keep the digits aligned by reserving the width of the closing bracket on positive figures.
- Mark a variance with a sign or bracket and a letter: F for favourable, U for unfavourable. Colour alone is not enough.
- Work out favourable from the meaning, not the sign. Higher revenue is favourable; higher cost is not.
- Show "n/a" when a percentage has a zero base.
- Compute totals from their rows in code. Do not type them in.

## Rules for the page

- One serif title, a hairline under it, then the table. No card, shadow, zebra stripes or rounded box.
- Hairlines between rows. A single rule above a total. A double rule under the last total only.
- One accent colour, used for the one figure the reader came for.
- Use a real `<table>` with `scope` on its headings.
- At 390px wide, tighten the padding and drop to 13px before you think about hiding a column. Never hide a column without saying so.
- Name the source under the table. If the figures are made up, write "sample data".

## Never

- Gradients, glow, glass blur, pill badges, emoji or coloured cell fills to show status.
- Invented figures presented as real.
- Em dashes. Use a colon, a comma or a full stop.

## Check before finishing

- [ ] Every total equals its parts (run `node scripts/foot.mjs data.json` on component data).
- [ ] Digits line up in every column, including negatives.
- [ ] The unit appears once and the source is named.
- [ ] The table reads correctly in greyscale.
- [ ] No sideways scroll at 390px, in dark and light.
