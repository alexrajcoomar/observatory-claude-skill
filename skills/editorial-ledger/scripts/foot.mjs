#!/usr/bin/env node
// Checks Ledger data: every "sum" names rows above it, and any stated values on a sum row equal the parts.
// Usage: node foot.mjs data.json
import fs from "node:fs";
const file = process.argv[2];
if (!file) { console.error("Usage: node foot.mjs data.json"); process.exit(2); }
const { rows } = JSON.parse(fs.readFileSync(file, "utf8"));
const seen = new Map();
let bad = 0;
const fail = (m) => { bad++; console.log("FAIL  " + m); };
for (const r of rows) {
  let v = r.values;
  if (r.sum) {
    const missing = r.sum.filter((l) => !seen.has(l));
    if (missing.length) { fail(`${r.label}: no row above called ${missing.join(", ")}`); continue; }
    const total = [0, 1].map((i) => r.sum.reduce((t, l) => t + seen.get(l)[i], 0));
    if (v) total.forEach((t, i) => { if (Math.abs(t - v[i]) > 1e-6) fail(`${r.label}, column ${i + 1}: stated ${v[i]}, parts add to ${t}, out by ${+(v[i] - t).toFixed(6)}`); });
    else console.log(`ok    ${r.label}: ${total.join(", ")}`);
    v = v ?? total;
  }
  if (!Array.isArray(v) || v.length !== 2 || !v.every(Number.isFinite)) { fail(`${r.label}: needs two numbers`); continue; }
  if (seen.has(r.label)) fail(`${r.label}: used twice`);
  seen.set(r.label, v);
}
console.log(bad ? `${bad} problem${bad > 1 ? "s" : ""} found` : "Everything foots.");
process.exit(bad ? 1 : 0);
