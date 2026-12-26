/* Observatory UI Kit: Ledger. <obs-ledger> sets an actual-against-budget table the way an annual report does.
   Values are signed (costs are negative), so a positive variance is always favourable.
   Give a total row "sum": [labels] and it is added up here, so it cannot fail to foot. */
(() => {
// Shared base: tokens, number formatting, data loading. Inlined in every file so each one stands alone.
const TOKENS = `
:host{display:block;box-sizing:border-box;container-type:inline-size;
--bg:var(--obs-bg,light-dark(#f6f3ec,#0b0d10));--surface:var(--obs-surface,light-dark(#fcfaf5,#11151b));
--ink:var(--obs-ink,light-dark(#17191c,#ece8df));--muted:var(--obs-muted,light-dark(#55524b,#9aa3ad));
--line:var(--obs-line,light-dark(rgba(23,25,28,.16),rgba(255,255,255,.13)));
--line-strong:var(--obs-line-strong,light-dark(rgba(23,25,28,.5),rgba(255,255,255,.42)));
--accent:var(--obs-accent,light-dark(#8a5a18,#d4a853));--indigo:var(--obs-indigo,light-dark(#2b3566,#4a5590));
--positive:var(--obs-positive,light-dark(#1f5a38,#8fc9a6));--negative:var(--obs-negative,light-dark(#8f2d1f,#e8a08f));
--serif:var(--obs-serif,"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif);
--sans:var(--obs-sans,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif);
--u:1;background:var(--bg);color:var(--ink);font:400 15px/1.45 var(--sans);font-variant-numeric:tabular-nums lining-nums}
:host([hidden]){display:none}
:host([theme=obsidian]){color-scheme:dark}:host([theme=parchment]){color-scheme:light}
:host([accent=gold]){--accent:light-dark(#8a5a18,#d4a853)}
:host([accent=verdigris]){--accent:light-dark(#2a6455,#7fb5a2)}
:host([accent=slate]){--accent:light-dark(#3d5270,#9db0c8)}
:host([accent=ink]){--accent:light-dark(#17191c,#ece8df)}
:host([density=compact]){--u:.6}:host([density=open]){--u:1.45}
*{box-sizing:border-box}
.head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding-bottom:calc(10px*var(--u));border-bottom:1px solid var(--ink)}
.cap{font:400 21px/1.3 var(--serif);text-align:left;text-wrap:balance}.unit{color:var(--muted);font-size:13px;white-space:nowrap}
.foot{color:var(--muted);font-size:13px;line-height:1.5;padding-top:calc(10px*var(--u));margin:0}
.err{color:var(--negative);margin:0;padding:12px 0}
@container (max-width:479px){.cap{font-size:19px}}
`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n, d = 0, neg = "parentheses") => {
  const s = Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  if (!(Number(n.toFixed(d)) < 0)) return s;
  return neg === "minus" ? "\u2212" + s : `(${s})`;
};
class ObsElement extends (globalThis.HTMLElement ?? class {}) {
  connectedCallback() {
    // A framework may set data or value before this file loads. Hand those over to the real properties.
    for (const k of ["data", "value"]) if (Object.hasOwn(this, k) && k in Object.getPrototypeOf(this)) { const v = this[k]; delete this[k]; if (k === "data") this._data = v; else this[k] = v; }
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._mo ??= new MutationObserver(() => this.update());
    this._mo.observe(this, { childList: true, subtree: true, characterData: true });
    this.update();
  }
  disconnectedCallback() { this._mo?.disconnect(); }
  attributeChangedCallback() { if (this.isConnected && this.shadowRoot) this.update(); }
  // Pass data as a property, or as a child <script type="application/json">.
  get data() {
    if (this._data) return this._data;
    const s = this.querySelector('script[type="application/json"]');
    return s ? JSON.parse(s.textContent) : null;
  }
  set data(v) { this._data = v; if (this.isConnected && this.shadowRoot) this.update(); }
  str(name, fallback = "") { return this.getAttribute(name) ?? fallback; }
  num(name, fallback) { const v = parseFloat(this.getAttribute(name)); return Number.isFinite(v) ? v : fallback; }
  get places() { return Math.min(4, Math.max(0, Math.round(this.num("decimals", 0)))); }
  head() {
    return `<div class="head"><span class="cap" id="cap">${esc(this.str("caption"))}</span><span class="unit">${esc(this.str("unit"))}</span></div>`;
  }
  foot(extra = "") {
    const s = this.str("source");
    return extra || s ? `<p class="foot">${extra}${extra && s ? " " : ""}${s ? "Source: " + esc(s) : ""}</p>` : "";
  }
  update() {
    try { this.render(); } catch (e) {
      this.shadowRoot.innerHTML = `<style>${TOKENS}</style><p class="err" role="alert">${esc(this.localName)}: ${esc(e.message)}</p>`;
    }
  }
}
const define = (name, cls) => { if (globalThis.customElements && !customElements.get(name)) customElements.define(name, cls); };
class ObsLedger extends ObsElement {
  static observedAttributes = ["caption", "unit", "source", "variance", "negatives", "decimals", "marks"];
  render() {
    const d = this.data;
    if (!d?.rows || d.columns?.length !== 2) throw new Error('expects {"columns": [two names], "rows": [...]}');
    const neg = this.str("negatives", "parentheses"), dp = this.places;
    const mode = this.str("variance", "both"), marks = this.str("marks", "on") !== "off";
    const seen = new Map();
    const rows = d.rows.map((r) => {
      let v = r.values;
      if (r.sum) v = [0, 1].map((i) => r.sum.reduce((t, l) => {
        if (!seen.has(l)) throw new Error(`"${r.label}" sums "${l}", which is not a row above it`);
        return t + seen.get(l)[i];
      }, 0));
      if (v?.length !== 2) throw new Error(`"${r.label}" needs two values or a sum`);
      seen.set(r.label, v);
      return { ...r, v, diff: r.better === "lower" ? v[1] - v[0] : v[0] - v[1] };
    });
    // A hidden closing bracket keeps digits aligned between (1,240) and 1,240.
    const cell = (n, p = dp, suffix = "") => {
      const s = fmt(n, p, neg);
      return s.startsWith("(") ? s.slice(0, -1) + suffix + ")" : s + suffix + (neg === "minus" ? "" : '<i aria-hidden="true">)</i>');
    };
    const varCells = (r) => {
      if (mode === "none") return "";
      const flat = Number(r.diff.toFixed(dp)) === 0;
      const good = r.diff > 0;
      const cls = flat ? "" : good ? "f" : "u";
      const mark = !marks ? "" : flat ? '<b></b>' : `<b title="${good ? "Favourable" : "Unfavourable"}">${good ? "F" : "U"}</b>`;
      const pct = r.v[1] === 0 ? "n/a" : cell((r.diff / Math.abs(r.v[1])) * 100, 1, "%");
      return `<td class="${cls} gap">${cell(r.diff)}${mark}</td>` + (mode === "both" ? `<td class="${cls}">${pct}</td>` : "");
    };
    this.shadowRoot.innerHTML = `<style>${TOKENS}
table{width:100%;border-collapse:collapse}
th,td{padding:calc(9px*var(--u)) 0 calc(9px*var(--u)) 20px;border-bottom:1px solid var(--line);text-align:right;font-weight:400;white-space:nowrap}
th:first-child{text-align:left;padding-left:0;white-space:normal}
thead th{color:var(--muted);font-size:13px;vertical-align:bottom;border-color:var(--line-strong)}
thead .h i,td i{visibility:hidden;font-style:normal}
tbody tr:not(.total):hover{background:color-mix(in srgb,var(--ink) 4%,transparent)}
.total th,.total td{font-weight:600;border-top:1px solid var(--line-strong)}
.grand th,.grand td{border-bottom:3px double var(--ink);border-top:1px solid var(--ink)}
.grand td:nth-child(2){color:var(--accent)}
.f{color:var(--positive)}.u{color:var(--negative)}
b{display:inline-block;width:1.3em;font:600 11px/1 var(--sans);text-align:right}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@container (max-width:479px){table{font-size:13px}thead th{font-size:12px}th,td{padding-left:8px}b{width:1em}}
</style>${this.head()}<table aria-labelledby="cap"><thead><tr><th scope="col"><span class="sr">Line</span></th>
${d.columns.map((c) => `<th scope="col">${esc(c)}${neg === "minus" ? "" : "<i>)</i>"}</th>`).join("").replaceAll("<i>", '<i aria-hidden="true" style="visibility:hidden">')}
${mode === "none" ? "" : `<th scope="col">Variance${marks ? "<b></b>" : ""}</th>`}${mode === "both" ? '<th scope="col">%</th>' : ""}</tr></thead>
<tbody>${rows.map((r, i) => `<tr class="${r.sum || r.total ? "total" : ""}${i === rows.length - 1 && (r.sum || r.total) ? " grand" : ""}"><th scope="row">${esc(r.label)}</th><td>${cell(r.v[0])}</td><td>${cell(r.v[1])}</td>${varCells(r)}</tr>`).join("")}</tbody></table>
${this.foot(marks && mode !== "none" ? "F favourable, U unfavourable." : "")}`;
  }
}
define("obs-ledger", ObsLedger);
})();
