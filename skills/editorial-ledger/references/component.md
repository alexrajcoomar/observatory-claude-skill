# The Ledger component

`assets/obs-ledger.js` defines one custom element, `<obs-ledger>`. It has no dependencies and needs no build step.

## Plain HTML

```html
<script defer src="obs-ledger.js"></script>

<obs-ledger caption="Operating profit against budget" unit="$ thousands" source="sample data" theme="obsidian">
  <script type="application/json">
  {
    "columns": ["Actual", "Budget"],
    "rows": [
      {"label": "Revenue", "values": [6185, 6050]},
      {"label": "Cost of sales", "values": [-2474, -2360]},
      {"label": "Gross profit", "sum": ["Revenue", "Cost of sales"]}
    ]
  }
  </script>
</obs-ledger>
```

## React and Next.js

```jsx
"use client";
import { useEffect, useRef } from "react";

export function Ledger({ data, ...attributes }) {
  const ref = useRef(null);
  useEffect(() => { import("./obs-ledger.js"); }, []);
  useEffect(() => { ref.current.data = data; }, [data]);
  return <obs-ledger ref={ref} {...attributes} />;
}
```

## Data

- Values are **signed**. Enter costs as negatives, so a positive variance is always favourable.
- A row with `"sum": ["label", "label"]` is added up from rows above it. It throws a visible error if a label is missing.
- For counts where less is better (days to close, defects), add `"better": "lower"` to the row. Its variance is then worked out as second minus first, so positive still means favourable.

## Attributes

| Attribute | Values | Default |
| --- | --- | --- |
| `caption`, `unit`, `source` | text | empty |
| `variance` | `both`, `amount`, `none` | `both` |
| `negatives` | `parentheses`, `minus` | `parentheses` |
| `marks` | `on`, `off` (the F and U letters) | `on` |
| `decimals` | 0 to 4 | 0 |
| `theme` | `obsidian`, `parchment` | follows the page's `color-scheme` |
| `accent` | `gold`, `verdigris`, `slate`, `ink` | `gold` |
| `density` | `compact`, `regular`, `open` | `regular` |

To use the project's own colours, set any of `--obs-bg`, `--obs-ink`, `--obs-muted`, `--obs-line`, `--obs-line-strong`, `--obs-accent`, `--obs-positive`, `--obs-negative`, `--obs-serif`, `--obs-sans` on an ancestor.

Needs a browser with `light-dark()`: Chrome 123, Safari 17.5 or Firefox 120, or later.
