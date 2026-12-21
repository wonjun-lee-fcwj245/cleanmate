#!/usr/bin/env node
// 디자인 관문(design guard): docs/DESIGN.md 규칙을 코드로 검사합니다.
// 사람이 리뷰에서 매번 잡던 것을 기계가 잡게 만드는 것이 하네스의 핵심이에요.
//
// 검사 항목
//  1. 색은 토큰만: Tailwind 기본 팔레트(text-red-600 등)와 #hex 직접 사용 금지
//  2. 모서리는 토큰만: rounded-card / rounded-box / rounded-tag / rounded-pill / rounded-sheet / rounded-full 만 허용
//  3. 이모지 금지 (화면 코드와 i18n 메시지 모두)
//  4. 화면 문구는 i18n으로: .tsx 안의 한글 문자열 금지 (주석은 허용)
//
// 사용법: node scripts/check-design-tokens.mjs <폴더|파일>...   (위반이 있으면 종료 코드 1)
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const PALETTE =
  "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|black|white";
const COLOR_UTIL =
  "bg|text|border|ring|fill|stroke|from|via|to|outline|divide|placeholder|accent|caret|decoration|shadow";
const RULES = [
  {
    id: "color-palette",
    re: new RegExp(`\\b(?:${COLOR_UTIL})-(?:${PALETTE})(?:-\\d{2,3})?\\b`, "g"),
    msg: "Tailwind 기본 색 대신 globals.css 토큰을 쓰세요 (예: text-danger, bg-cta)",
    ext: [".tsx", ".ts"],
  },
  {
    id: "color-hex",
    re: /#[0-9a-fA-F]{3,8}\b/g,
    msg: "색 값을 직접 쓰지 말고 토큰을 쓰세요",
    ext: [".tsx", ".ts"],
  },
  {
    id: "radius",
    re: /\brounded(?:-[trblse]{1,2})?-(?!card\b|box\b|tag\b|pill\b|sheet\b|full\b|none\b)[a-z0-9[\]]+/g,
    msg: "모서리는 rounded-card(8px) / rounded-box(12px) / rounded-tag(6px) / rounded-pill / rounded-sheet만 씁니다",
    ext: [".tsx", ".ts"],
  },
  {
    id: "emoji",
    re: /\p{Extended_Pictographic}/gu,
    msg: "UI에 이모지를 쓰지 않습니다",
    ext: [".tsx", ".ts", ".json"],
  },
  {
    id: "hardcoded-korean",
    re: /[가-힣]+/g,
    msg: "화면 문구는 messages/ko.json·en.json에 넣고 t()로 불러오세요",
    ext: [".tsx"],
  },
];

// 주석을 같은 길이의 공백으로 바꿔서 줄 번호는 유지하고 주석 속 내용은 검사에서 뺍니다.
function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\/|(^|[^:])\/\/.*$/gm, (m) => m.replace(/[^\n]/g, " "));
}

function walk(p, out = []) {
  const st = statSync(p);
  if (st.isFile()) return out.push(p), out;
  for (const name of readdirSync(p)) {
    if (["node_modules", ".next", "api"].includes(name) && p.endsWith("src")) continue;
    if (name === "node_modules" || name === ".next") continue;
    walk(join(p, name), out);
  }
  return out;
}

const targets = process.argv.slice(2);
if (targets.length === 0) targets.push("src", "messages");
const files = targets.flatMap((t) => walk(t)).filter((f) => !f.endsWith(".d.ts"));

const violations = [];
for (const file of files) {
  const ext = file.slice(file.lastIndexOf("."));
  const rules = RULES.filter((r) => r.ext.includes(ext));
  if (!rules.length) continue;
  const raw = readFileSync(file, "utf8");
  const code = ext === ".json" ? raw : stripComments(raw);
  const lines = code.split("\n");
  lines.forEach((line, i) => {
    for (const r of rules) {
      for (const m of line.matchAll(r.re)) {
        violations.push(`${relative(process.cwd(), file)}:${i + 1}  [${r.id}] "${m[0]}"  ${r.msg}`);
      }
    }
  });
}

if (violations.length) {
  console.error(`디자인 규칙 위반 ${violations.length}건 (docs/DESIGN.md)\n` + violations.join("\n"));
  process.exit(1);
}
console.log(`디자인 규칙 통과: 파일 ${files.length}개`);
