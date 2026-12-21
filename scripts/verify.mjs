#!/usr/bin/env node
// 완료 관문(verify): "작업이 끝났다"의 기준을 명령 하나로 정의합니다.
// 사람도, Claude Code도, CI도 같은 명령을 씁니다 → 어디서 돌려도 기준이 같아요.
//
//   node scripts/verify.mjs          전체 검사 (백엔드 테스트 → 계약 갱신 → 프론트 검사)
//   node scripts/verify.mjs --web    프론트만
//   node scripts/verify.mjs --api    백엔드만 (테스트 + 계약 파일 갱신)
//   node scripts/verify.mjs --build  전체 + 프론트 프로덕션 빌드까지
//
// 순서가 중요합니다: 백엔드 테스트가 contracts/openapi.json을 새로 쓰고,
// 프론트는 그 계약에서 타입을 다시 생성한 뒤 타입체크를 해요.
// 그래서 API를 바꾸면 그 변경이 프론트 타입 오류로 바로 이어집니다.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const win = process.platform === "win32";
const args = new Set(process.argv.slice(2));
const only = args.has("--web") ? "web" : args.has("--api") ? "api" : "all";

function run(label, cmd, cmdArgs, cwd) {
  process.stdout.write(`\n▶ ${label}\n`);
  const r = spawnSync(cmd, cmdArgs, { cwd: join(root, cwd), stdio: "inherit", shell: win });
  if (r.status !== 0) {
    console.error(`\n✗ 실패: ${label}  (cwd: ${cwd}, 명령: ${cmd} ${cmdArgs.join(" ")})`);
    process.exit(r.status ?? 1);
  }
}

const gradlew = win ? "gradlew.bat" : "./gradlew";
if (only !== "web") {
  run("백엔드: 컴파일 + 테스트(인증 흐름, 구조 규칙, API 계약 생성)", gradlew, ["test", "-q"], "api");
}
if (only !== "api") {
  run("프론트: 계약에서 API 타입 생성", "npm", ["run", "-s", "gen:api"], "web");
  run("프론트: lint", "npm", ["run", "-s", "lint"], "web");
  run("프론트: 타입체크", "npm", ["run", "-s", "typecheck"], "web");
  run("디자인 규칙 검사", "npm", ["run", "-s", "check:design"], "web");
  run("i18n 검사: ko/en 키·변수 짝", "node", ["scripts/check-i18n.mjs"], ".");
  if (args.has("--build")) run("프론트: 프로덕션 빌드", "npm", ["run", "-s", "build"], "web");
}
if (only === "all") run("스킬 검사: .claude/skills 형식·출처 표기", "node", ["scripts/skills/run-evals.mjs", "--lint"], ".");
console.log("\n✓ verify 통과");
