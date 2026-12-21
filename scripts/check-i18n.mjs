#!/usr/bin/env node
// i18n 짝 맞추기 검사 (ECC의 i18n-sync 스킬을 CleanMate용으로 줄여서 "검사 스크립트"로 만든 것)
//
// 왜 필요한가: CLAUDE.md 규칙은 "한국어/영어 둘 다 채운다"인데, 사람도 에이전트도
// ko.json에만 키를 추가하고 en.json을 빠뜨리기 쉽다. 영어 화면에서 키 이름이 그대로 보이는
// 버그는 눈으로 찾기 어렵다. 그래서 규칙을 문서가 아니라 기계 검사로 만든다.
//
// 검사하는 것
//  1. ko.json에 있는 키가 en.json에도 있는가 (반대도)
//  2. 값이 비어 있지 않은가
//  3. 문장 안의 변수 {name} 이 두 언어에서 같은가  (예: "{count}개" ↔ "{count} quotes")
//
// 사용: node scripts/check-i18n.mjs [messages 폴더]   (기본: web/messages)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = process.argv[2] ?? join(root, "web", "messages");
const locales = ["ko", "en"];

// 중첩 객체를 "auth.errors.INVALID" 같은 점 경로로 펼친다.
function flatten(obj, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

// ICU 문법의 변수 이름만 뽑는다: "{count, plural, ...}" → count
const vars = (s) =>
  typeof s === "string" ? [...s.matchAll(/\{\s*([a-zA-Z_][\w]*)/g)].map((m) => m[1]).sort().join(",") : "";

const flat = Object.fromEntries(
  locales.map((l) => [l, flatten(JSON.parse(readFileSync(join(dir, `${l}.json`), "utf8")))]),
);

const problems = [];
const [a, b] = locales;
for (const [x, y] of [[a, b], [b, a]]) {
  for (const key of Object.keys(flat[x])) {
    if (!(key in flat[y])) problems.push(`${y}.json에 키 없음: ${key}  (${x}.json에는 있음)`);
  }
}
for (const l of locales) {
  for (const [key, v] of Object.entries(flat[l])) {
    if (typeof v === "string" && v.trim() === "") problems.push(`${l}.json 값이 비어 있음: ${key}`);
  }
}
for (const key of Object.keys(flat[a])) {
  if (key in flat[b] && vars(flat[a][key]) !== vars(flat[b][key])) {
    problems.push(`변수 불일치: ${key}  ${a}={${vars(flat[a][key])}} ${b}={${vars(flat[b][key])}}`);
  }
}

if (problems.length) {
  console.error(`✗ i18n 검사 실패 (${problems.length}건)\n` + problems.map((p) => "  - " + p).join("\n"));
  process.exit(1);
}
console.log(`✓ i18n 검사 통과 (${Object.keys(flat[a]).length}개 키, ${locales.join("/")})`);
