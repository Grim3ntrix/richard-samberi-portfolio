#!/usr/bin/env node
/**
 * Colour contrast check for the design system.
 *
 * Reads the OKLCH palette straight out of `src/app/globals.css` so the check can
 * never validate a stale copy of the values: retune a token and this either
 * still passes or fails on the next run.
 *
 * Verifies, for both colour schemes:
 *
 * - text tokens reach WCAG 2.2 AA (1.4.3) on both surfaces
 * - the focus ring and interactive borders reach 3:1 (1.4.11 non-text contrast)
 * - every token resolves inside the sRGB gamut, so no colour is silently
 *   clipped to something other than the value written down
 * - the dark scheme overrides every colour the light scheme defines
 *
 * Run with `npm run check:contrast`.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const CSS_PATH = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "app", "globals.css");

/* -------------------------------------------------------------------------- */
/* Colour maths                                                               */
/* -------------------------------------------------------------------------- */

/** OKLCH -> linear sRGB, via OKLab (Björn Ottosson's matrices). */
function oklchToLinearSrgb(lightness, chroma, hueDegrees) {
  const hue = (hueDegrees * Math.PI) / 180;
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** WCAG relative luminance, plus whether the colour is representable in sRGB. */
function measure(token) {
  const rgb = oklchToLinearSrgb(...token);
  const inGamut = rgb.every((channel) => channel >= -0.001 && channel <= 1.001);
  const [r, g, b] = rgb.map((channel) => Math.min(1, Math.max(0, channel)));
  return { luminance: 0.2126 * r + 0.7152 * g + 0.0722 * b, inGamut };
}

/** WCAG 2.x contrast ratio between two colours. */
function contrastRatio(foreground, background) {
  const a = measure(foreground).luminance;
  const b = measure(background).luminance;
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/* -------------------------------------------------------------------------- */
/* Reading the palette out of the stylesheet                                  */
/* -------------------------------------------------------------------------- */

const OKLCH_DECLARATION = /--([a-z0-9-]+):\s*oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)/g;

/** The `:root { ... }` block starting at or after `fromIndex`. Root blocks hold
 *  only declarations, so the first `}` closes them. */
function rootBlockAfter(css, fromIndex) {
  const open = css.indexOf(":root {", fromIndex);
  if (open === -1) throw new Error("globals.css: expected a `:root {` block");
  const close = css.indexOf("}", open);
  if (close === -1) throw new Error("globals.css: unterminated `:root {` block");
  return css.slice(open, close);
}

function parseTokens(block) {
  const tokens = {};
  for (const [, name, l, c, h] of block.matchAll(OKLCH_DECLARATION)) {
    tokens[name] = [Number(l), Number(c), Number(h)];
  }
  return tokens;
}

const css = readFileSync(CSS_PATH, "utf8");

const darkMediaIndex = css.indexOf("@media (prefers-color-scheme: dark)");
if (darkMediaIndex === -1) {
  throw new Error("globals.css: no `prefers-color-scheme: dark` block found");
}

const light = parseTokens(rootBlockAfter(css, 0));
const dark = { ...light, ...parseTokens(rootBlockAfter(css, darkMediaIndex)) };

/* -------------------------------------------------------------------------- */
/* The requirements                                                           */
/* -------------------------------------------------------------------------- */

/**
 * `min` is the ratio the pair has to reach.
 *
 * 4.5 is AA for body-size text (1.4.3). 3.0 is AA for user interface components
 * and graphical objects (1.4.11) — it applies to the focus ring and to a border
 * that is the only thing delimiting an interactive control.
 *
 * `--line` and `--line-strong` are absent on purpose: they are decorative
 * hairlines between blocks of content, and WCAG sets no minimum for those. The
 * separate `--border-control` token exists so that exemption can never be
 * claimed for a control's boundary by reusing the wrong colour.
 */
const CHECKS = [
  { min: 4.5, on: ["canvas", "surface"], fg: "ink", role: "body text" },
  { min: 4.5, on: ["canvas", "surface"], fg: "ink-muted", role: "secondary text" },
  { min: 4.5, on: ["canvas", "surface"], fg: "ink-subtle", role: "metadata text" },
  { min: 4.5, on: ["canvas", "surface"], fg: "accent", role: "link" },
  { min: 4.5, on: ["canvas", "surface"], fg: "accent-strong", role: "link hover" },
  { min: 4.5, on: ["accent"], fg: "on-accent", role: "primary action label" },
  { min: 3.0, on: ["canvas", "surface"], fg: "accent", role: "focus ring (1.4.11)" },
  { min: 3.0, on: ["canvas", "surface"], fg: "border-control", role: "control border (1.4.11)" },
];

/** Tokens the dark scheme must restate. `--focus` is an alias of `--accent` and
 *  follows it automatically, so it is not listed. */
const MUST_OVERRIDE = [
  "canvas",
  "surface",
  "ink",
  "ink-muted",
  "ink-subtle",
  "line",
  "line-strong",
  "border-control",
  "accent",
  "accent-strong",
  "on-accent",
];

/* -------------------------------------------------------------------------- */
/* Run                                                                        */
/* -------------------------------------------------------------------------- */

const failures = [];

const lightBlock = parseTokens(rootBlockAfter(css, 0));
const darkBlock = parseTokens(rootBlockAfter(css, darkMediaIndex));
for (const token of MUST_OVERRIDE) {
  if (!(token in lightBlock)) failures.push(`light scheme does not define --${token}`);
  if (!(token in darkBlock)) failures.push(`dark scheme does not override --${token}`);
}

for (const [schemeName, scheme] of [
  ["light", light],
  ["dark", dark],
]) {
  console.log(`\n  ${schemeName}`);

  for (const [name, token] of Object.entries(scheme)) {
    if (!measure(token).inGamut) {
      failures.push(`${schemeName}: --${name} falls outside the sRGB gamut and will be clipped`);
    }
  }

  for (const { min, on, fg, role } of CHECKS) {
    for (const bg of on) {
      if (!scheme[fg] || !scheme[bg]) {
        failures.push(`${schemeName}: --${fg} on --${bg} — token missing`);
        continue;
      }
      const ratio = contrastRatio(scheme[fg], scheme[bg]);
      const ok = ratio >= min;
      if (!ok) {
        failures.push(
          `${schemeName}: --${fg} on --${bg} is ${ratio.toFixed(2)}:1, needs ${min.toFixed(1)}:1 (${role})`,
        );
      }
      console.log(
        `    ${ok ? "pass" : "FAIL"}  ${ratio.toFixed(2).padStart(6)}:1  min ${min.toFixed(1)}  ` +
          `${role} — ${fg} on ${bg}`,
      );
    }
  }
}

if (failures.length > 0) {
  console.error(`\n  ${failures.length} problem(s):`);
  for (const failure of failures) console.error(`    - ${failure}`);
  process.exit(1);
}

const tokenCount = Object.keys(light).length;
console.log(`\n  ${tokenCount} tokens per scheme, all contrast requirements met.\n`);
