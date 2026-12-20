#!/usr/bin/env node
// Claude Code hook (Stop): Claude가 "다 했어요"라고 멈추려 할 때 verify를 돌립니다.
// 실패하면 종료 코드 2 → 멈추지 못하고, 실패 로그를 보고 스스로 고치는 루프로 돌아갑니다.
// 무한 반복을 막기 위해 같은 작업에서 최대 3번까지만 막고, 그 뒤엔 사람에게 넘깁니다.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const counter = join(root, ".claude", ".stop-attempts");
const MAX = 3;

// 바뀐 파일이 없으면(질문에 답만 한 경우 등) 검사하지 않습니다.
const changed = spawnSync("git", ["status", "--porcelain"], { cwd: root, encoding: "utf8" }).stdout ?? "";
if (!changed.trim()) process.exit(0);

const touches = (p) => changed.split("\n").some((l) => l.slice(3).startsWith(p));
const scope = touches("api/") || touches("contracts/") ? [] : ["--web"];
if (!touches("api/") && !touches("contracts/") && !touches("web/") && !touches("scripts/")) process.exit(0);

const r = spawnSync("node", [join("scripts", "verify.mjs"), ...scope], { cwd: root, encoding: "utf8" });
if (r.status === 0) {
  if (existsSync(counter)) rmSync(counter);
  process.exit(0);
}

const attempts = (existsSync(counter) ? Number(readFileSync(counter, "utf8")) || 0 : 0) + 1;
if (attempts > MAX) {
  rmSync(counter);
  console.error(`verify가 ${MAX}번 연속 실패했습니다. 사람에게 실패 내용을 보고하고 멈추세요.`);
  process.exit(0);
}
writeFileSync(counter, String(attempts));
const log = ((r.stdout || "") + (r.stderr || "")).split("\n").slice(-60).join("\n");
console.error(`작업 완료 조건(verify) 실패 (${attempts}/${MAX}). 아래 로그를 보고 고친 뒤 다시 끝내세요.\n\n${log}`);
process.exit(2);
