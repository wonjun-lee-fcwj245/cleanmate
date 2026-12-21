#!/usr/bin/env node
// 스킬 검사·평가기 (ECC의 eval-harness + skill-comply 아이디어를 작게 직접 구현)
//
// 왜 필요한가: 스킬은 "프롬프트로 된 코드"다. 코드를 고치면 테스트를 돌리듯,
// 스킬을 고치면 에이전트가 여전히 원하는 대로 행동하는지 확인해야 한다.
// LLM 답은 매번 다르므로 한 번이 아니라 k번 돌려서 확률로 본다.
//   pass@k : k번 중 한 번이라도 통과 (능력이 있나?)
//   pass^k : k번 모두 통과 (믿고 맡길 수 있나?)  ← 운영에 쓰려면 이게 중요
//
// 사용
//   node scripts/skills/run-evals.mjs --lint                 형식 검사만 (빠름, verify에서 사용)
//   node scripts/skills/run-evals.mjs                        평가 계획만 출력 (모델 호출 없음)
//   node scripts/skills/run-evals.mjs --run [--k 3] [스킬이름]  claude CLI로 실제 실행·채점 (토큰 사용)
//
// 평가 케이스: .claude/skills/<스킬>/evals.json
//   [{ "id": "...", "prompt": "...", "checks": [{ "type": "includes"|"excludes"|"regex"|"minLength", "value": ... , "why": "..." }] }]
import { readdirSync, readFileSync, existsSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const skillsDir = join(root, ".claude", "skills");
const argv = process.argv.slice(2);
const mode = argv.includes("--lint") ? "lint" : argv.includes("--run") ? "run" : "plan";
const k = Number(argv[argv.indexOf("--k") + 1]) || 3;
const only = argv.find((a) => !a.startsWith("--") && a !== String(k));

// ---------- 1. 형식 검사 (lint) ----------
// Claude Code가 스킬을 제대로 고르려면 frontmatter의 name/description이 정확해야 한다.
// 우리 규칙: 원본이 있으면 출처를 남긴다(MIT 라이선스 조건 + 무엇을 고쳤는지 학습 기록).
function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const fm = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-zA-Z_-]+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return fm;
}

const skills = existsSync(skillsDir) ? readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : [];
const problems = [];
for (const name of skills) {
  const p = join(skillsDir, name, "SKILL.md");
  if (!existsSync(p)) { problems.push(`${name}: SKILL.md 없음`); continue; }
  const text = readFileSync(p, "utf8");
  const fm = parseFrontmatter(text);
  if (!fm) { problems.push(`${name}: frontmatter(--- ... ---) 없음`); continue; }
  if (fm.name !== name) problems.push(`${name}: name(${fm.name})이 폴더 이름과 다름`);
  if (!fm.description) problems.push(`${name}: description 없음`);
  else if (fm.description.length > 1024) problems.push(`${name}: description이 1024자를 넘음 (${fm.description.length})`);
  else if (!/때|사용/.test(fm.description)) problems.push(`${name}: description에 "언제 쓰는지"가 없음 (예: "~할 때 사용")`);
  if (!/^## 출처/m.test(text)) problems.push(`${name}: "## 출처" 섹션 없음 (원본·수정 내역 또는 "직접 작성")`);
  if (text.split("\n").length > 400) problems.push(`${name}: 400줄 초과. 길면 컨텍스트를 많이 먹으니 references/로 나눈다`);
  const ev = join(skillsDir, name, "evals.json");
  if (!existsSync(ev)) problems.push(`${name}: evals.json 없음 (평가 케이스 최소 1개)`);
  else {
    try {
      const cases = JSON.parse(readFileSync(ev, "utf8"));
      if (!Array.isArray(cases) || !cases.length) problems.push(`${name}: evals.json이 비어 있음`);
      for (const c of cases) if (!c.id || !c.prompt || !c.checks?.length) problems.push(`${name}: 평가 케이스 형식 오류 (${c.id ?? "id 없음"})`);
    } catch (e) {
      problems.push(`${name}: evals.json 파싱 실패 (${e.message})`);
    }
  }
}
if (problems.length) {
  console.error(`✗ 스킬 검사 실패 (${problems.length}건)\n` + problems.map((x) => "  - " + x).join("\n"));
  process.exit(1);
}
console.log(`✓ 스킬 검사 통과 (${skills.length}개: ${skills.join(", ")})`);
if (mode === "lint") process.exit(0);

// ---------- 2. 채점기 (code-based grader) ----------
// 모델이 채점하는 방식(model grader)도 있지만, 먼저 결정적인 규칙으로 채점한다: 싸고 재현된다.
function grade(output, checks) {
  return checks.map((c) => {
    let ok;
    if (c.type === "includes") ok = [].concat(c.value).every((v) => output.includes(v));
    else if (c.type === "includesAny") ok = [].concat(c.value).some((v) => output.includes(v));
    else if (c.type === "excludes") ok = [].concat(c.value).every((v) => !output.includes(v));
    else if (c.type === "regex") ok = new RegExp(c.value, "m").test(output);
    else if (c.type === "minLength") ok = output.length >= c.value;
    else ok = false;
    return { ...c, ok };
  });
}

const targets = skills.filter((s) => !only || s === only);
const plan = targets.flatMap((s) => JSON.parse(readFileSync(join(skillsDir, s, "evals.json"), "utf8")).map((c) => ({ skill: s, ...c })));

if (mode === "plan") {
  console.log(`\n평가 계획: 케이스 ${plan.length}개 × k=${k} = 모델 호출 ${plan.length * k}회`);
  for (const c of plan) console.log(`  - [${c.skill}] ${c.id}: 검사 ${c.checks.length}개`);
  console.log("\n실제로 돌리려면 --run (Claude Code 로그인 필요, 토큰 사용)");
  process.exit(0);
}

// ---------- 3. 실행 ----------
// claude -p : Claude Code를 대화 없이 한 번 실행(headless). 저장소 루트에서 돌려야 .claude/skills를 읽는다.
// 읽기 도구와 분석 스크립트 실행만 허용해 평가가 파일을 바꾸지 않게 한다.
const results = [];
for (const c of plan) {
  const runs = [];
  for (let i = 0; i < k; i++) {
    const r = spawnSync("claude", ["-p", c.prompt, "--allowedTools", "Read,Grep,Glob,Skill,Bash(node scripts/analytics/*)", "--output-format", "text"], {
      cwd: root, encoding: "utf8", timeout: 300000, shell: process.platform === "win32",
    });
    // 채점 실패와 실행 실패는 다르다. 로그인 안 됨·CLI 없음 같은 실행 오류는 스킬 점수로 세지 않고 멈춘다.
    if (r.error || r.status !== 0) {
      console.error(`\n✗ claude 실행 오류 (exit ${r.status ?? r.error?.code}). 스킬 문제가 아니라 환경 문제다.`);
      console.error(((r.stdout ?? "") + (r.stderr ?? "")).trim().slice(0, 500));
      console.error("확인: claude CLI 설치·로그인, 저장소 폴더 신뢰(trust) 여부");
      process.exit(2);
    }
    const output = r.stdout ?? "";
    const graded = grade(output, c.checks);
    runs.push({ pass: graded.every((g) => g.ok), failed: graded.filter((g) => !g.ok).map((g) => g.why ?? `${g.type}:${g.value}`), output });
    process.stdout.write(runs.at(-1).pass ? "." : "F");
  }
  const passes = runs.filter((r) => r.pass).length;
  results.push({ skill: c.skill, id: c.id, passes, k, passAtK: passes > 0, passHatK: passes === k, runs });
}

console.log("\n\n| 스킬 | 케이스 | 통과 | pass@k | pass^k | 실패 이유(첫 실패) |\n|---|---|---|---|---|---|");
for (const r of results) {
  const firstFail = r.runs.find((x) => !x.pass)?.failed.join("; ") ?? "";
  console.log(`| ${r.skill} | ${r.id} | ${r.passes}/${r.k} | ${r.passAtK ? "O" : "X"} | ${r.passHatK ? "O" : "X"} | ${firstFail} |`);
}
const outDir = join(root, ".claude", "eval-results");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, `${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
writeFileSync(outFile, JSON.stringify(results, null, 2));
console.log(`\n원문 출력 저장: ${outFile}  (스킬을 고친 전후를 비교할 때 사용)`);
