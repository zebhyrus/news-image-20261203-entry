// THE WORLD, Thursday 3 December 2026.
// A one page newspaper image built from stories.ts.
// Node 22, standard library only, no network, no subprocess,
// no timestamp, no random. Output is deterministic.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  LEADS,
  ILLUSTRATED,
  BRIEFS,
  TIMELINE,
  EXCLUDED,
  NOTYET,
  NUMBERS,
  REGIONS,
  PINS,
  STATUS_COLORS,
  DATE_LINE,
  SUBHEAD,
  PROOF_LINE,
  FOOTER_SOURCES,
} from "./stories.ts";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const W = 1024;
const H = 1024;
const M = 20;
const CW = W - M * 2;
const PAPER = "#f7f1e3";
const INK = "#111111";
const RED = "#b91c1c";
const SERIF = "Liberation Serif, DejaVu Serif, Georgia, serif";
const SANS = "Liberation Sans, DejaVu Sans, Arial, sans-serif";

// Glyph width estimates as a fraction of font size.
const F_SERIF_BOLD = 0.54;
const F_SERIF = 0.5;
const F_SANS_BOLD = 0.56;
const F_SANS = 0.51;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tw(s: string, size: number, f: number): number {
  return s.length * size * f;
}

function wrap(text: string, maxW: number, size: number, f: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const wd of words) {
    const t = cur ? cur + " " + wd : wd;
    if (tw(t, size, f) <= maxW) {
      cur = t;
    } else {
      if (cur) lines.push(cur);
      cur = wd;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function num(n: number): string {
  return String(Math.round(n * 100) / 100);
}

// ---------------------------------------------------------------- scenes
// Every scene is drawn in a 300 by 100 space. The key subject sits in the
// middle band (x 60 to 240) so a cropped thumbnail still shows it.

function sceneTanker(): string {
  return [
    `<rect x="0" y="0" width="300" height="58" fill="#e9a558"/>`,
    `<rect x="0" y="58" width="300" height="42" fill="#274b63"/>`,
    `<circle cx="252" cy="18" r="12" fill="#f7d774"/>`,
    `<rect x="40" y="62" width="190" height="18" fill="#1f2937"/>`,
    `<rect x="58" y="50" width="140" height="12" fill="#374151"/>`,
    `<rect x="198" y="40" width="18" height="22" fill="#b91c1c"/>`,
    `<rect x="70" y="42" width="30" height="10" fill="#e5e7eb"/>`,
    `<path d="M150 52 C138 34 158 30 148 12 C164 26 170 36 158 52 Z" fill="#f97316"/>`,
    `<path d="M150 52 C144 40 156 38 150 26 C158 36 160 44 154 52 Z" fill="#fde047"/>`,
    `<circle cx="140" cy="16" r="8" fill="#6b7280" opacity="0.75"/>`,
    `<circle cx="156" cy="8" r="9" fill="#6b7280" opacity="0.6"/>`,
    `<circle cx="128" cy="6" r="6" fill="#6b7280" opacity="0.6"/>`,
    `<polygon points="245,74 286,74 279,83 252,83" fill="#f8fafc"/>`,
    `<rect x="258" y="66" width="12" height="8" fill="#1e40af"/>`,
    `<polygon points="238,10 272,13 240,17 234,13" fill="#111827"/>`,
    `<rect x="0" y="58" width="300" height="2" fill="#f7d774" opacity="0.5"/>`,
  ].join("");
}

function sceneMall(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#dbe7f3"/>`,
    `<rect x="20" y="32" width="260" height="68" fill="#cbb89a"/>`,
    `<polygon points="20,32 90,16 130,32 180,14 230,32 280,32 280,40 20,40" fill="#5d4a33"/>`,
    `<polygon points="120,32 150,20 180,32" fill="#111111"/>`,
    `<circle cx="110" cy="12" r="9" fill="#9ca3af" opacity="0.8"/>`,
    `<circle cx="150" cy="8" r="11" fill="#9ca3af" opacity="0.7"/>`,
    `<circle cx="190" cy="12" r="8" fill="#9ca3af" opacity="0.8"/>`,
    `<rect x="40" y="52" width="34" height="22" fill="#7c6a4f"/>`,
    `<rect x="90" y="52" width="34" height="22" fill="#7c6a4f"/>`,
    `<rect x="200" y="52" width="34" height="22" fill="#7c6a4f"/>`,
    `<polygon points="60,86 78,78 92,90 70,96" fill="#a5d3f0"/>`,
    `<polygon points="150,88 168,80 182,92 160,97" fill="#a5d3f0"/>`,
    `<polygon points="230,88 246,82 258,92 240,96" fill="#a5d3f0"/>`,
    `<ellipse cx="150" cy="96" rx="70" ry="4" fill="#7fb3d5" opacity="0.7"/>`,
    `<circle cx="120" cy="66" r="5" fill="#111111"/>`,
    `<rect x="112" y="70" width="16" height="14" fill="#b91c1c"/>`,
    `<rect x="128" y="76" width="34" height="6" fill="#e5e7eb"/>`,
    `<circle cx="168" cy="70" r="5" fill="#111111"/>`,
    `<rect x="162" y="74" width="14" height="16" fill="#166534"/>`,
    `<circle cx="210" cy="70" r="6" fill="#f7d774"/>`,
    `<rect x="196" y="76" width="28" height="4" fill="#8a7a63"/>`,
  ].join("");
}

function sceneSenate(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#8a6d4b"/>`,
    `<rect x="0" y="0" width="300" height="34" fill="#6d4c41"/>`,
    `<rect x="24" y="6" width="16" height="24" fill="#b91c1c"/>`,
    `<rect x="24" y="6" width="16" height="4" fill="#f8fafc"/>`,
    `<rect x="24" y="13" width="16" height="4" fill="#f8fafc"/>`,
    `<rect x="24" y="20" width="16" height="4" fill="#f8fafc"/>`,
    `<rect x="260" y="6" width="16" height="24" fill="#b91c1c"/>`,
    `<rect x="260" y="6" width="16" height="4" fill="#f8fafc"/>`,
    `<rect x="260" y="13" width="16" height="4" fill="#f8fafc"/>`,
    `<rect x="260" y="20" width="16" height="4" fill="#f8fafc"/>`,
    `<rect x="20" y="36" width="260" height="12" fill="#5d4037"/>`,
    `<circle cx="50" cy="32" r="6" fill="#f2c9a0"/>`,
    `<circle cx="90" cy="32" r="6" fill="#e8b88a"/>`,
    `<circle cx="130" cy="32" r="6" fill="#f2c9a0"/>`,
    `<circle cx="170" cy="32" r="6" fill="#d9a06b"/>`,
    `<circle cx="210" cy="32" r="6" fill="#f2c9a0"/>`,
    `<circle cx="250" cy="32" r="6" fill="#e8b88a"/>`,
    `<rect x="110" y="58" width="80" height="10" fill="#4a3525"/>`,
    `<rect x="118" y="68" width="64" height="26" fill="#3a2a1c"/>`,
    `<circle cx="150" cy="50" r="8" fill="#f2c9a0"/>`,
    `<rect x="138" y="58" width="24" height="12" fill="#1e3a5f"/>`,
    `<line x1="168" y1="58" x2="176" y2="48" stroke="#111111" stroke-width="2"/>`,
    `<rect x="120" y="60" width="18" height="5" fill="#f7f1e3"/>`,
    `<rect x="162" y="60" width="18" height="5" fill="#f7f1e3"/>`,
    `<rect x="238" y="62" width="14" height="10" fill="#111111"/>`,
    `<line x1="245" y1="72" x2="238" y2="90" stroke="#111111" stroke-width="2"/>`,
    `<line x1="245" y1="72" x2="252" y2="90" stroke="#111111" stroke-width="2"/>`,
    `<rect x="60" y="86" width="180" height="4" fill="#5d4037"/>`,
  ].join("");
}

function sceneNavalBase(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#1b3258"/>`,
    `<circle cx="40" cy="10" r="1.6" fill="#ffffff"/>`,
    `<circle cx="90" cy="18" r="1.4" fill="#ffffff"/>`,
    `<circle cx="200" cy="8" r="1.6" fill="#ffffff"/>`,
    `<circle cx="260" cy="16" r="1.4" fill="#ffffff"/>`,
    `<polygon points="30,0 44,34 16,34" fill="#f7d774" opacity="0.5"/>`,
    `<polygon points="270,0 284,34 256,34" fill="#f7d774" opacity="0.5"/>`,
    `<rect x="60" y="36" width="180" height="56" fill="#3a4f78"/>`,
    `<polygon points="150,36 170,52 150,66 130,52" fill="#111111"/>`,
    `<rect x="80" y="56" width="26" height="36" fill="#1e293b"/>`,
    `<rect x="196" y="56" width="26" height="36" fill="#1e293b"/>`,
    `<rect x="30" y="72" width="34" height="16" fill="#f8fafc"/>`,
    `<rect x="42" y="76" width="10" height="3" fill="#b91c1c"/>`,
    `<rect x="45" y="73" width="3" height="10" fill="#b91c1c"/>`,
    `<circle cx="38" cy="90" r="4" fill="#111111"/>`,
    `<circle cx="56" cy="90" r="4" fill="#111111"/>`,
    `<rect x="238" y="72" width="34" height="16" fill="#f8fafc"/>`,
    `<rect x="250" y="76" width="10" height="3" fill="#b91c1c"/>`,
    `<rect x="253" y="73" width="3" height="10" fill="#b91c1c"/>`,
    `<circle cx="246" cy="90" r="4" fill="#111111"/>`,
    `<circle cx="264" cy="90" r="4" fill="#111111"/>`,
    `<line x1="232" y1="20" x2="232" y2="52" stroke="#e5e7eb" stroke-width="2"/>`,
    `<rect x="232" y="20" width="26" height="6" fill="#b91c1c"/>`,
    `<rect x="232" y="26" width="26" height="6" fill="#f8fafc"/>`,
    `<rect x="232" y="32" width="26" height="6" fill="#111111"/>`,
    `<circle cx="120" cy="70" r="5" fill="#f2c9a0"/>`,
    `<rect x="114" y="74" width="12" height="18" fill="#d9a06b"/>`,
    `<circle cx="180" cy="70" r="5" fill="#e8b88a"/>`,
    `<rect x="174" y="74" width="12" height="18" fill="#d9a06b"/>`,
  ].join("");
}

function sceneRafah(): string {
  return [
    `<rect x="0" y="0" width="300" height="42" fill="#f2e3c0"/>`,
    `<rect x="0" y="42" width="300" height="58" fill="#d9c08a"/>`,
    `<polygon points="30,78 60,52 90,78" fill="#b59a6a"/>`,
    `<polygon points="90,78 115,58 140,78" fill="#a88a58"/>`,
    `<rect x="180" y="60" width="70" height="18" fill="#7a6a45"/>`,
    `<rect x="188" y="52" width="22" height="10" fill="#7a6a45"/>`,
    `<circle cx="196" cy="80" r="5" fill="#111111"/>`,
    `<circle cx="232" cy="80" r="5" fill="#111111"/>`,
    `<circle cx="52" cy="86" r="5" fill="#e8b88a"/>`,
    `<rect x="46" y="90" width="12" height="10" fill="#8a7a4a"/>`,
    `<circle cx="110" cy="86" r="5" fill="#f2c9a0"/>`,
    `<rect x="104" y="90" width="12" height="10" fill="#8a7a4a"/>`,
    `<rect x="150" y="58" width="46" height="6" fill="#6b4f2a"/>`,
    `<rect x="154" y="64" width="38" height="4" fill="#6b4f2a"/>`,
    `<rect x="160" y="52" width="26" height="8" fill="#f8fafc"/>`,
    `<line x1="168" y1="54" x2="180" y2="54" stroke="#1e40af" stroke-width="1.4"/>`,
    `<line x1="168" y1="57" x2="176" y2="57" stroke="#b91c1c" stroke-width="1.4"/>`,
    `<circle cx="196" cy="44" r="5" fill="#e8b88a"/>`,
    `<rect x="190" y="48" width="12" height="12" fill="#166534"/>`,
    `<line x1="200" y1="52" x2="212" y2="46" stroke="#e8b88a" stroke-width="2.4"/>`,
  ].join("");
}

function sceneNepal(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#cfe3ee"/>`,
    `<polygon points="20,66 80,10 140,66" fill="#6b7f5e"/>`,
    `<polygon points="60,26 80,10 100,26 90,30 80,24 70,30" fill="#ffffff"/>`,
    `<polygon points="120,66 190,22 260,66" fill="#8a9a7a"/>`,
    `<polygon points="172,36 190,22 208,36 198,40 190,34 182,40" fill="#ffffff"/>`,
    `<rect x="0" y="66" width="300" height="34" fill="#7fb3d5"/>`,
    `<polygon points="60,66 78,54 96,66" fill="#9a7a55"/>`,
    `<polygon points="150,66 170,58 190,66" fill="#8a6a48"/>`,
    `<rect x="100" y="58" width="22" height="10" fill="#9a7a55" transform="rotate(12 111 63)"/>`,
    `<polyline points="20,96 90,84 150,90 230,80" stroke="#8a6a48" stroke-width="4" fill="none"/>`,
    `<circle cx="120" cy="80" r="5" fill="#e8b88a"/>`,
    `<rect x="114" y="84" width="12" height="12" fill="#b91c1c"/>`,
    `<rect x="228" y="40" width="52" height="30" fill="#6b4f2a"/>`,
    `<rect x="232" y="44" width="44" height="22" fill="#f8fafc"/>`,
    `<line x1="236" y1="50" x2="272" y2="50" stroke="#111111" stroke-width="1.4"/>`,
    `<line x1="236" y1="56" x2="272" y2="56" stroke="#111111" stroke-width="1.4"/>`,
    `<line x1="236" y1="62" x2="262" y2="62" stroke="#111111" stroke-width="1.4"/>`,
  ].join("");
}

function sceneParliament(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#7a5c3e"/>`,
    `<rect x="120" y="4" width="10" height="26" fill="#078930"/>`,
    `<rect x="130" y="4" width="10" height="26" fill="#fcdd09"/>`,
    `<rect x="140" y="4" width="10" height="26" fill="#da121a"/>`,
    `<ellipse cx="150" cy="48" rx="120" ry="14" fill="#5d4037"/>`,
    `<ellipse cx="150" cy="66" rx="135" ry="14" fill="#4a3525"/>`,
    `<circle cx="60" cy="42" r="6" fill="#f2c9a0"/>`,
    `<circle cx="110" cy="40" r="6" fill="#e8b88a"/>`,
    `<circle cx="190" cy="40" r="6" fill="#d9a06b"/>`,
    `<circle cx="240" cy="42" r="6" fill="#f2c9a0"/>`,
    `<line x1="60" y1="36" x2="60" y2="24" stroke="#f2c9a0" stroke-width="3"/>`,
    `<line x1="110" y1="34" x2="110" y2="22" stroke="#e8b88a" stroke-width="3"/>`,
    `<line x1="190" y1="34" x2="190" y2="22" stroke="#d9a06b" stroke-width="3"/>`,
    `<line x1="240" y1="36" x2="240" y2="24" stroke="#f2c9a0" stroke-width="3"/>`,
    `<circle cx="80" cy="60" r="6" fill="#f2c9a0"/>`,
    `<circle cx="130" cy="62" r="6" fill="#e8b88a"/>`,
    `<circle cx="180" cy="62" r="6" fill="#d9a06b"/>`,
    `<circle cx="220" cy="60" r="6" fill="#f2c9a0"/>`,
    `<rect x="130" y="72" width="40" height="28" fill="#3a2a1c"/>`,
    `<circle cx="150" cy="64" r="7" fill="#e8b88a"/>`,
    `<rect x="142" y="70" width="16" height="8" fill="#1e3a5f"/>`,
    `<line x1="162" y1="72" x2="168" y2="64" stroke="#111111" stroke-width="2"/>`,
  ].join("");
}

function sceneIndia(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#5d4037"/>`,
    `<ellipse cx="150" cy="40" rx="120" ry="12" fill="#4a3525"/>`,
    `<ellipse cx="150" cy="58" rx="135" ry="12" fill="#3a2a1c"/>`,
    `<circle cx="60" cy="36" r="5" fill="#f2c9a0"/>`,
    `<circle cx="110" cy="34" r="5" fill="#e8b88a"/>`,
    `<circle cx="190" cy="34" r="5" fill="#d9a06b"/>`,
    `<circle cx="240" cy="36" r="5" fill="#f2c9a0"/>`,
    `<circle cx="85" cy="54" r="5" fill="#f2c9a0"/>`,
    `<circle cx="150" cy="54" r="5" fill="#e8b88a"/>`,
    `<circle cx="215" cy="54" r="5" fill="#f2c9a0"/>`,
    `<rect x="70" y="70" width="160" height="26" fill="#f7f1e3"/>`,
    `<rect x="80" y="86" width="24" height="8" fill="#1e40af"/>`,
    `<rect x="112" y="80" width="24" height="14" fill="#1e40af"/>`,
    `<rect x="144" y="76" width="24" height="18" fill="#1e40af"/>`,
    `<rect x="176" y="72" width="24" height="22" fill="#b91c1c"/>`,
    `<text x="212" y="70" font-family="${SANS}" font-size="15" font-weight="bold" fill="#b91c1c">850</text>`,
    `<line x1="76" y1="94" x2="224" y2="94" stroke="#111111" stroke-width="1.6"/>`,
  ].join("");
}

function sceneElNino(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#1d4e89"/>`,
    `<ellipse cx="52" cy="46" rx="34" ry="26" fill="#3f7a4e"/>`,
    `<ellipse cx="238" cy="40" rx="42" ry="30" fill="#4a7a3f"/>`,
    `<ellipse cx="150" cy="52" rx="62" ry="30" fill="#e11d48" opacity="0.55"/>`,
    `<ellipse cx="150" cy="52" rx="34" ry="18" fill="#f97316" opacity="0.6"/>`,
    `<rect x="0" y="82" width="110" height="18" fill="#2f6fb2"/>`,
    `<path d="M0 86 Q14 80 28 86 T56 86 T84 86 T110 86" stroke="#bfe3ff" stroke-width="2" fill="none"/>`,
    `<rect x="190" y="82" width="110" height="18" fill="#b08954"/>`,
    `<path d="M210 84 L224 94 M240 84 L236 96 M268 84 L280 92" stroke="#7a5c2e" stroke-width="2"/>`,
    `<rect x="272" y="14" width="10" height="52" fill="#e5e7eb" stroke="#111111" stroke-width="1"/>`,
    `<rect x="274" y="30" width="6" height="34" fill="#b91c1c"/>`,
    `<circle cx="277" cy="70" r="9" fill="#b91c1c"/>`,
  ].join("");
}

function sceneBitcoin(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#101418"/>`,
    `<line x1="0" y1="25" x2="300" y2="25" stroke="#1f2937" stroke-width="1"/>`,
    `<line x1="0" y1="50" x2="300" y2="50" stroke="#1f2937" stroke-width="1"/>`,
    `<line x1="0" y1="75" x2="300" y2="75" stroke="#1f2937" stroke-width="1"/>`,
    `<polyline points="20,18 80,28 140,44 200,58 260,84 292,94" stroke="#ef4444" stroke-width="4" fill="none"/>`,
    `<text x="24" y="16" font-family="${SANS}" font-size="15" font-weight="bold" fill="#f8fafc">BTC</text>`,
    `<text x="222" y="26" font-family="${SANS}" font-size="15" font-weight="bold" fill="#ef4444">14%</text>`,
    `<polygon points="252,32 262,32 257,42" fill="#ef4444"/>`,
    `<rect x="24" y="34" width="26" height="8" fill="#ef4444"/>`,
    `<rect x="56" y="34" width="26" height="8" fill="#ef4444"/>`,
    `<circle cx="120" cy="88" r="6" fill="#f2c9a0"/>`,
    `<rect x="112" y="93" width="16" height="7" fill="#374151"/>`,
    `<circle cx="180" cy="88" r="6" fill="#e8b88a"/>`,
    `<rect x="172" y="93" width="16" height="7" fill="#374151"/>`,
  ].join("");
}

function sceneEncryption(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#0f172a"/>`,
    `<rect x="20" y="22" width="52" height="66" fill="#1e293b"/>`,
    `<rect x="80" y="22" width="52" height="66" fill="#1e293b"/>`,
    `<circle cx="32" cy="34" r="3" fill="#22c55e"/>`,
    `<circle cx="48" cy="34" r="3" fill="#eab308"/>`,
    `<circle cx="64" cy="34" r="3" fill="#ef4444"/>`,
    `<circle cx="92" cy="34" r="3" fill="#22c55e"/>`,
    `<circle cx="108" cy="34" r="3" fill="#eab308"/>`,
    `<circle cx="124" cy="34" r="3" fill="#22c55e"/>`,
    `<rect x="30" y="48" width="32" height="5" fill="#334155"/>`,
    `<rect x="90" y="48" width="32" height="5" fill="#334155"/>`,
    `<rect x="30" y="60" width="32" height="5" fill="#334155"/>`,
    `<rect x="90" y="60" width="32" height="5" fill="#334155"/>`,
    `<rect x="150" y="56" width="26" height="22" fill="#f59e0b"/>`,
    `<path d="M156 56 a7 7 0 0 1 14 0" stroke="#f59e0b" stroke-width="4" fill="none"/>`,
    `<rect x="196" y="56" width="26" height="22" fill="#f59e0b"/>`,
    `<path d="M202 56 a7 7 0 0 1 14 0" stroke="#f59e0b" stroke-width="4" fill="none"/>`,
    `<polygon points="240,22 262,58 218,58" fill="#facc15"/>`,
    `<text x="240" y="52" font-family="${SANS}" font-size="18" font-weight="bold" fill="#111111" text-anchor="middle">!</text>`,
    `<circle cx="262" cy="26" r="4" fill="#f59e0b"/>`,
    `<circle cx="274" cy="44" r="3" fill="#f59e0b"/>`,
    `<circle cx="256" cy="44" r="3" fill="#f59e0b"/>`,
    `<line x1="262" y1="30" x2="262" y2="52" stroke="#f59e0b" stroke-width="1.6"/>`,
  ].join("");
}

function sceneTianjin(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#dbe7f3"/>`,
    `<rect x="0" y="78" width="300" height="22" fill="#9a8a7a"/>`,
    `<rect x="20" y="38" width="260" height="38" fill="#1e40af"/>`,
    `<rect x="20" y="38" width="260" height="6" fill="#b91c1c"/>`,
    `<rect x="34" y="50" width="22" height="14" fill="#e5f2ff"/>`,
    `<rect x="66" y="50" width="22" height="14" fill="#e5f2ff"/>`,
    `<rect x="98" y="50" width="22" height="14" fill="#e5f2ff"/>`,
    `<rect x="130" y="50" width="22" height="14" fill="#e5f2ff"/>`,
    `<rect x="162" y="50" width="22" height="14" fill="#e5f2ff"/>`,
    `<rect x="194" y="50" width="22" height="14" fill="#e5f2ff"/>`,
    `<rect x="226" y="50" width="22" height="14" fill="#e5f2ff"/>`,
    `<circle cx="52" cy="80" r="7" fill="#111111"/>`,
    `<circle cx="110" cy="80" r="7" fill="#111111"/>`,
    `<circle cx="168" cy="80" r="7" fill="#111111"/>`,
    `<circle cx="226" cy="80" r="7" fill="#111111"/>`,
    `<circle cx="109" cy="57" r="6" fill="#f2c9a0"/>`,
    `<line x1="113" y1="56" x2="122" y2="48" stroke="#f2c9a0" stroke-width="2.4"/>`,
    `<line x1="252" y1="14" x2="252" y2="38" stroke="#111111" stroke-width="2"/>`,
    `<rect x="252" y="14" width="24" height="15" fill="#de2910"/>`,
    `<circle cx="258" cy="20" r="2" fill="#ffde00"/>`,
    `<line x1="276" y1="14" x2="276" y2="38" stroke="#111111" stroke-width="2"/>`,
    `<rect x="276" y="14" width="24" height="15" fill="#024fa2"/>`,
    `<rect x="276" y="19" width="24" height="5" fill="#ffffff"/>`,
    `<rect x="276" y="24" width="24" height="5" fill="#ed1c27"/>`,
  ].join("");
}

function scenePapua(): string {
  return [
    `<rect x="0" y="0" width="300" height="100" fill="#d9c8a8"/>`,
    `<circle cx="120" cy="14" r="10" fill="#9ca3af" opacity="0.7"/>`,
    `<circle cx="170" cy="10" r="12" fill="#9ca3af" opacity="0.6"/>`,
    `<rect x="30" y="46" width="70" height="42" fill="#3a2f2a"/>`,
    `<rect x="110" y="52" width="70" height="36" fill="#4a3a30"/>`,
    `<path d="M50 46 C44 32 58 30 52 18 C64 28 66 36 58 46 Z" fill="#f97316"/>`,
    `<path d="M140 52 C134 40 146 38 140 28 C150 36 152 44 146 52 Z" fill="#f97316"/>`,
    `<rect x="200" y="58" width="60" height="30" fill="#5d4a33"/>`,
    `<circle cx="96" cy="80" r="5" fill="#e8b88a"/>`,
    `<rect x="90" y="84" width="12" height="16" fill="#1e3a5f"/>`,
    `<rect x="104" y="84" width="4" height="14" fill="#1e40af"/>`,
    `<circle cx="150" cy="80" r="5" fill="#f2c9a0"/>`,
    `<rect x="144" y="84" width="12" height="16" fill="#1e3a5f"/>`,
    `<circle cx="210" cy="82" r="5" fill="#d9a06b"/>`,
    `<rect x="204" y="86" width="12" height="14" fill="#92400e"/>`,
    `<circle cx="210" cy="76" r="4" fill="#b91c1c"/>`,
    `<circle cx="240" cy="82" r="5" fill="#f2c9a0"/>`,
    `<rect x="234" y="86" width="12" height="14" fill="#166534"/>`,
    `<circle cx="240" cy="76" r="4" fill="#7c3aed"/>`,
  ].join("");
}

const SCENES: Record<string, () => string> = {
  tanker: sceneTanker,
  mall: sceneMall,
  senate: sceneSenate,
  navalbase: sceneNavalBase,
  rafah: sceneRafah,
  nepal: sceneNepal,
  parliament: sceneParliament,
  india: sceneIndia,
  elnino: sceneElNino,
  bitcoin: sceneBitcoin,
  encryption: sceneEncryption,
  tianjin: sceneTianjin,
  papua: scenePapua,
};

function sceneBox(key: string, x: number, y: number, w: number, h: number): string {
  const inner = SCENES[key]();
  return `<rect x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}" fill="#e8e0cc" stroke="#111111" stroke-width="0.8"/>` +
    `<svg x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}" viewBox="0 0 300 100" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
}

// ---------------------------------------------------------------- helpers

function chip(x: number, y: number, status: string, size: number, h: number): { svg: string; w: number } {
  const w = tw(status, size, F_SANS_BOLD) + 14;
  const svg =
    `<rect x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}" rx="3" fill="${STATUS_COLORS[status as keyof typeof STATUS_COLORS]}"/>` +
    `<text x="${num(x + w / 2)}" y="${num(y + h / 2 + size * 0.36)}" font-family="${SANS}" font-size="${size}" font-weight="bold" fill="#ffffff" text-anchor="middle">${esc(status)}</text>`;
  return { svg, w };
}

function sectionTitle(x: number, y: number, label: string, size: number): string {
  return `<text x="${num(x)}" y="${num(y)}" font-family="${SANS}" font-size="${size}" font-weight="bold" fill="${INK}">${esc(label)}</text>`;
}

// ---------------------------------------------------------------- build

function build(mapDataUri: string): string {
  const p: string[] = [];
  p.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`);
  p.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="${PAPER}"/>`);
  p.push(`<rect x="8" y="8" width="1008" height="1008" fill="none" stroke="${INK}" stroke-width="1.6"/>`);

  // Masthead
  p.push(`<line x1="20" y1="21" x2="392" y2="21" stroke="${INK}" stroke-width="1"/>`);
  p.push(`<line x1="632" y1="21" x2="1004" y2="21" stroke="${INK}" stroke-width="1"/>`);
  p.push(`<text x="512" y="26" font-family="${SANS}" font-size="11" letter-spacing="5" fill="${INK}" text-anchor="middle">THE WORLD</text>`);
  p.push(`<text x="512" y="68" font-family="${SERIF}" font-size="40" font-weight="bold" fill="${INK}" text-anchor="middle">${esc(DATE_LINE)}</text>`);
  p.push(`<text x="512" y="86" font-family="${SANS}" font-size="12.5" fill="${RED}" text-anchor="middle">${esc(SUBHEAD)}</text>`);

  // Proof line
  p.push(`<text x="512" y="102" font-family="${SANS}" font-size="11.5" letter-spacing="1" fill="${INK}" text-anchor="middle">${esc(PROOF_LINE)}</text>`);

  // Region chips, centred
  const chipH = 19;
  const chipY = 108;
  const chipGap = 6;
  const chipSizes = REGIONS.map((r) => tw(`${r.name} ${r.count}`, 10, F_SANS_BOLD) + 16);
  const chipsTotal = chipSizes.reduce((a, b) => a + b, 0) + chipGap * (REGIONS.length - 1);
  let cx = 512 - chipsTotal / 2;
  REGIONS.forEach((r, i) => {
    const w = chipSizes[i];
    p.push(`<rect x="${num(cx)}" y="${chipY}" width="${num(w)}" height="${chipH}" rx="9" fill="${r.color}"/>`);
    p.push(`<text x="${num(cx + w / 2)}" y="${num(chipY + chipH / 2 + 3.6)}" font-family="${SANS}" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">${esc(r.name)} ${r.count}</text>`);
    cx += w + chipGap;
  });

  // Leads
  let y = 133;
  const leadH = 86;
  const sceneW = 260;
  const sceneH = 84;
  const textW = 712;
  for (const s of LEADS) {
    const y0 = y;
    p.push(`<line x1="20" y1="${y0}" x2="1004" y2="${y0}" stroke="${INK}" stroke-width="1"/>`);
    const c = chip(M, y0 + 3, s.status, 9.5, 15);
    p.push(c.svg);
    p.push(`<text x="${num(M + c.w + 8)}" y="${num(y0 + 15)}" font-family="${SANS}" font-size="10.5" font-weight="bold" fill="${INK}">${esc(s.region)} \u00b7 ${esc(s.field)}</text>`);
    p.push(`<text x="732" y="${num(y0 + 15)}" font-family="${SANS}" font-size="10" fill="${INK}" text-anchor="end">${esc(s.time)} \u00b7 ${esc(s.source)}</text>`);
    p.push(`<text x="20" y="${num(y0 + 36)}" font-family="${SERIF}" font-size="19" font-weight="bold" fill="${INK}"><tspan fill="${RED}">${s.n}. </tspan>${esc(s.headline)}</text>`);
    const bodyLines = wrap(s.body, textW, 11, F_SANS);
    bodyLines.forEach((ln, i) => {
      p.push(`<text x="20" y="${num(y0 + 49 + i * 12)}" font-family="${SANS}" font-size="11" fill="${INK}">${esc(ln)}</text>`);
    });
    const whyLines = wrap(`WHY IT MATTERS: ${s.why}`, textW, 9.5, F_SANS);
    whyLines.forEach((ln, i) => {
      p.push(`<text x="20" y="${num(y0 + 84 + i * 11.5)}" font-family="${SANS}" font-size="9.5" font-style="italic" fill="${RED}">${esc(ln)}</text>`);
    });
    p.push(sceneBox(s.scene, 744, y0 + 3, sceneW, sceneH));
    y += leadH;
  }

  // Lower grid
  const gridY = y + 6;
  p.push(sectionTitle(M, gridY + 14, "MORE FROM THURSDAY 3 DECEMBER 2026", 12));
  p.push(sectionTitle(676, gridY + 14, "WHERE IT HAPPENED", 12));

  // Illustrated stories, left column, 2 across
  const leftW = 640;
  const colW = (leftW - 10) / 2;
  const sceneTW = 76;
  const sceneTH = 44;
  const textX = 84;
  const textW2 = colW - textX - 4;
  let rowY = gridY + 20;
  for (let r = 0; r < 5; r++) {
    const pair = ILLUSTRATED.slice(r * 2, r * 2 + 2);
    let rowH = 0;
    const rowParts: string[] = [];
    pair.forEach((s, ci) => {
      const cellX = M + ci * (colW + 10);
      const meta = `${s.time} \u00b7 ${s.source.replace("Amnesty International", "Amnesty Intl").replace("3 December", "3 Dec")}`;
      const ch = chip(cellX + textX, rowY + 2, s.status, 8.5, 12);
      const headLines = wrap(s.headline, textW2, 11, F_SANS_BOLD);
      const bodyLines = wrap(s.body, textW2, 9.5, F_SANS);
      const whyLines = wrap(`WHY: ${s.why}`, textW2, 8, F_SANS);
      const cellH = 2 + 12 + 2 + headLines.length * 12 + bodyLines.length * 11 + whyLines.length * 10 + 2;
      rowH = Math.max(rowH, cellH);
      rowParts.push(sceneBox(s.scene, cellX, rowY + 3, sceneTW, sceneTH));
      rowParts.push(ch.svg);
      rowParts.push(`<text x="${num(cellX + textX + ch.w + 6)}" y="${num(rowY + 11.5)}" font-family="${SANS}" font-size="8.5" fill="${INK}">${esc(meta)}</text>`);
      headLines.forEach((ln, i) => {
        const headText = i === 0 ? `${s.n}. ${ln}` : ln;
        rowParts.push(`<text x="${num(cellX + textX)}" y="${num(rowY + 26 + i * 12)}" font-family="${SANS}" font-size="11" font-weight="bold" fill="${INK}">${esc(headText)}</text>`);
      });
      bodyLines.forEach((ln, i) => {
        rowParts.push(`<text x="${num(cellX + textX)}" y="${num(rowY + 26 + headLines.length * 12 + 2 + i * 11)}" font-family="${SANS}" font-size="9.5" fill="${INK}">${esc(ln)}</text>`);
      });
      whyLines.forEach((ln, i) => {
        rowParts.push(`<text x="${num(cellX + textX)}" y="${num(rowY + 26 + headLines.length * 12 + 2 + bodyLines.length * 11 + 2 + i * 10)}" font-family="${SANS}" font-size="8" font-style="italic" fill="${RED}">${esc(ln)}</text>`);
      });
      // Story numbers 4 to 13 sit on the first headline line.
    });
    p.push(...rowParts);
    rowY += rowH + 2;
  }
  const leftEnd = rowY;

  // Map, right column
  const mapX = 676;
  const mapY = gridY + 20;
  const mapW = 328;
  const mapH = 145;
  p.push(`<defs><clipPath id="mapclip"><rect x="${mapX}" y="${mapY}" width="${mapW}" height="${mapH}"/></clipPath></defs>`);
  p.push(`<image href="${mapDataUri}" x="${mapX}" y="${mapY}" width="${mapW}" height="${mapH}" preserveAspectRatio="none" clip-path="url(#mapclip)"/>`);
  p.push(`<rect x="${mapX}" y="${mapY}" width="${mapW}" height="${mapH}" fill="none" stroke="${INK}" stroke-width="1"/>`);
  const NUDGE: Record<number, [number, number]> = {
    2: [-8, -14],
    3: [-14, 12],
    10: [14, -10],
    5: [-22, -2],
    4: [-6, 20],
    7: [-24, 14],
    1: [10, -6],
    8: [4, 16],
    6: [22, -4],
    12: [6, -16],
  };
  for (const pin of PINS) {
    const [dx, dy] = NUDGE[pin.n] || [0, 0];
    const tx = mapX + ((pin.lon + 180) / 360) * mapW;
    const ty = mapY + ((90 - pin.lat) / 180) * mapH;
    const px = tx + dx;
    const py = ty + dy;
    if (dx !== 0 || dy !== 0) {
      p.push(`<line x1="${num(tx)}" y1="${num(ty)}" x2="${num(px)}" y2="${num(py)}" stroke="${RED}" stroke-width="1.2"/>`);
      p.push(`<circle cx="${num(tx)}" cy="${num(ty)}" r="2.4" fill="${RED}" stroke="#ffffff" stroke-width="0.8"/>`);
    }
    p.push(`<circle cx="${num(px)}" cy="${num(py)}" r="8" fill="${RED}" stroke="#ffffff" stroke-width="1.6"/>`);
    p.push(`<text x="${num(px)}" y="${num(py + 3.2)}" font-family="${SANS}" font-size="9.5" font-weight="bold" fill="#ffffff" text-anchor="middle">${pin.n}</text>`);
  }
  let legY = mapY + mapH + 14;
  p.push(sectionTitle(mapX, legY, "1 TO 13 ON THE MAP", 11));
  legY += 6;
  const legCols: Pin[][] = [PINS.slice(0, 7), PINS.slice(7)];
  legCols.forEach((col, ci) => {
    col.forEach((pin, ri) => {
      p.push(`<text x="${num(mapX + ci * 168)}" y="${num(legY + 10 + ri * 10)}" font-family="${SANS}" font-size="9" fill="${INK}"><tspan font-weight="bold" fill="${RED}">${pin.n}</tspan> ${esc(pin.label)}</text>`);
    });
  });
  const legendEnd = legY + 10 + 7 * 10;
  let tlY = legendEnd + 12;
  p.push(sectionTitle(mapX, tlY, "THE DAY IN UTC", 11));
  tlY += 6;
  for (const ev of TIMELINE) {
    const lines = wrap(ev.text, mapW - 42, 9, F_SANS);
    p.push(`<text x="${mapX}" y="${num(tlY + 10)}" font-family="${SANS}" font-size="9" font-weight="bold" fill="${RED}">${esc(ev.time)}</text>`);
    lines.forEach((ln, i) => {
      p.push(`<text x="${num(mapX + 42)}" y="${num(tlY + 10 + i * 10.5)}" font-family="${SANS}" font-size="9" fill="${INK}">${esc(ln)}</text>`);
    });
    tlY += lines.length * 10.5;
  }
  const rightEnd = tlY;

  y = Math.max(leftEnd, rightEnd) + 4;

  // Briefs
  p.push(sectionTitle(M, y + 13, "ALSO ON THURSDAY 3 DECEMBER 2026", 12));
  y += 17;
  const briefColW = (CW - 12) / 3;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 3; c++) {
      const b = BRIEFS[r * 3 + c];
      if (!b) continue;
      const bx = M + c * (briefColW + 6);
      p.push(`<text x="${num(bx)}" y="${num(y + 9.5)}" font-family="${SANS}" font-size="8.5" fill="${INK}"><tspan font-weight="bold" fill="${RED}">${b.n}. </tspan>${esc(b.text)}</text>`);
    }
    y += 9.5;
  }

  // Date check
  y += 3;
  p.push(sectionTitle(M, y + 12, "DATE CHECK: NOT FROM 3 DECEMBER", 12));
  // HOW SURE legend, right aligned on the date check title row.
  // Widths use a wide factor (0.66) because bold capitals run wider
  // than the 0.56 estimate, and gaps are explicit so words never touch.
  const legendParts = ["HOW SURE:", "OFFICIAL", "CONFIRMED", "REPORTED", "CLAIM"];
  const legendTotal =
    legendParts.reduce((a, s) => a + tw(s, 10, 0.66), 0) + 10 + 14 * 4;
  let lx = 1004 - legendTotal;
  p.push(`<text x="${num(lx)}" y="${num(y + 12)}" font-family="${SANS}" font-size="10" font-weight="bold" fill="${INK}">HOW SURE:</text>`);
  lx += tw("HOW SURE:", 10, 0.66) + 10;
  for (const st of ["OFFICIAL", "CONFIRMED", "REPORTED", "CLAIM"] as const) {
    p.push(`<text x="${num(lx)}" y="${num(y + 12)}" font-family="${SANS}" font-size="10" font-weight="bold" fill="${STATUS_COLORS[st]}">${st}</text>`);
    lx += tw(st, 10, 0.66) + 14;
  }
  y += 15;
  p.push(`<text x="20" y="${num(y + 10)}" font-family="${SANS}" font-size="10" font-weight="bold" fill="${RED}">EXCLUDED</text>`);
  p.push(`<text x="512" y="${num(y + 10)}" font-family="${SANS}" font-size="10" font-weight="bold" fill="${RED}">NOT YET</text>`);
  y += 12;
  const dcColW = (CW - 30) / 4;
  const dcCols: string[][] = [
    EXCLUDED.slice(0, 5),
    EXCLUDED.slice(5),
    NOTYET.slice(0, 4),
    NOTYET.slice(4),
  ];
  dcCols.forEach((col, ci) => {
    col.forEach((item, ri) => {
      p.push(`<text x="${num(M + ci * (dcColW + 10))}" y="${num(y + 9 + ri * 9)}" font-family="${SANS}" font-size="9" fill="${INK}">\u00b7 ${esc(item)}</text>`);
    });
  });
  y += 5 * 9 + 2;

  // Numbers strip
  y += 3;
  p.push(`<line x1="20" y1="${y}" x2="1004" y2="${y}" stroke="${INK}" stroke-width="1"/>`);
  const numCellW = CW / 6;
  NUMBERS.forEach((nb, i) => {
    const nx = M + i * numCellW;
    p.push(`<text x="${num(nx + numCellW / 2)}" y="${num(y + 13)}" font-family="${SERIF}" font-size="15" font-weight="bold" fill="${RED}" text-anchor="middle">${esc(nb.value)}</text>`);
    p.push(`<text x="${num(nx + numCellW / 2)}" y="${num(y + 23)}" font-family="${SANS}" font-size="8.5" fill="${INK}" text-anchor="middle">${esc(nb.label)}</text>`);
  });
  y += 26;

  // Footer
  p.push(`<text x="512" y="${num(y + 10)}" font-family="${SANS}" font-size="9.5" fill="${INK}" text-anchor="middle">${esc(FOOTER_SOURCES)}</text>`);
  y += 11;

  p.push(`</svg>`);
  if (process.env.MAKEFUN_DEBUG) {
    console.error(`final y=${y}`);
  }
  if (y > 1020) {
    console.error(`layout overflow: final y=${y}`);
    process.exit(1);
  }
  return p.join("\n");
}

// ---------------------------------------------------------------- main

if (LEADS.length !== 3 || ILLUSTRATED.length !== 10 || BRIEFS.length !== 22) {
  console.error("story counts wrong");
  process.exit(1);
}
if (TIMELINE.length !== 7 || NUMBERS.length !== 6 || PINS.length !== 13) {
  console.error("section counts wrong");
  process.exit(1);
}
if (REGIONS.reduce((a, r) => a + r.count, 0) !== 35) {
  console.error("region counts do not sum to 35");
  process.exit(1);
}

const mapBytes = readFileSync(join(ROOT, "assets", "blue-marble.jpg"));
const mapDataUri = `data:image/jpeg;base64,${mapBytes.toString("base64")}`;

const svg = build(mapDataUri);

// Zero dash gate: no visible text may contain a dash.
const visible = svg.replace(/<[^>]*>/g, "");
if (visible.includes("-")) {
  console.error("dash found in visible text");
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "entry.svg"), svg);

// Validate the approved render and copy it.
const pngPath = join(ROOT, "entry.png");
const png = readFileSync(pngPath);
if (png.length > 1048576 || png.length < 33) {
  console.error("entry.png size out of bounds");
  process.exit(1);
}
if (png[0] !== 0x89 || png[1] !== 0x50 || png[2] !== 0x4e || png[3] !== 0x47) {
  console.error("entry.png is not a PNG");
  process.exit(1);
}
if (png.toString("ascii", 12, 16) !== "IHDR") {
  console.error("entry.png has no IHDR chunk");
  process.exit(1);
}
const pngW = png.readUInt32BE(16);
const pngH = png.readUInt32BE(20);
if (pngW !== 1024 || pngH !== 1024) {
  console.error("entry.png is not 1024 by 1024");
  process.exit(1);
}

writeFileSync(join(OUT, "entry.png"), png);
const copied = readFileSync(join(OUT, "entry.png"));
if (!copied.equals(png)) {
  console.error("copied entry.png differs from the approved render");
  process.exit(1);
}
