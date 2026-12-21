#!/usr/bin/env node
// Claude Code hook (PostToolUse: Edit/Write): 파일을 고칠 때마다 "그 파일만" 빠르게 검사합니다.
// 문제가 있으면 종료 코드 2 + 오류 내용을 stderr로 → Claude가 그걸 읽고 바로 고칩니다.
// (전체 검사는 작업을 끝낼 때 on-stop.mjs가 합니다)
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const win = process.platform === "win32";
let input = {};
try {
  input = JSON.parse(readFileSync(0, "utf8"));
} catch {
  process.exit(0);
}
const file = input?.tool_input?.file_path;
if (!file) process.exit(0);
const rel = relative(root, file).split(sep).join("/");

const problems = [];
function check(label, cmd, args, cwd) {
  const r = spawnSync(cmd, args, { cwd: join(root, cwd), encoding: "utf8", shell: win });
  if (r.status !== 0) problems.push(`[${label}]\n${(r.stdout || "") + (r.stderr || "")}`.trim());
}

if (/^web\/src\/.*\.(ts|tsx)$/.test(rel) && !rel.endsWith(".d.ts")) {
  const inWeb = rel.slice("web/".length);
  check("eslint", "npx", ["eslint", inWeb], "web");
  check("design", "node", ["../scripts/check-design-tokens.mjs", inWeb], "web");
} else if (/^web\/messages\/.*\.json$/.test(rel)) {
  check("design", "node", ["../scripts/check-design-tokens.mjs", rel.slice("web/".length)], "web");
} else if (/^api\/src\/main\/.*\.java$/.test(rel)) {
  check("compile", win ? "gradlew.bat" : "./gradlew", ["compileJava", "-q"], "api");
}

if (problems.length) {
  console.error(`${rel} 검사 실패. 고친 뒤 계속하세요.\n\n${problems.join("\n\n")}`);
  process.exit(2);
}
