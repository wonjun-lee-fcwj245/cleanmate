#!/usr/bin/env node
// 견적 마켓플레이스 퍼널·코호트 분석
//
// PM이 매주 답해야 하는 질문을 숫자로 바꾸는 스크립트다. 지표 정의는 docs/product/METRICS.md.
//   1. 요청 100건 중 몇 건이 실제 완료까지 가나? 어디서 가장 많이 새나? (퍼널)
//   2. 어느 유입 채널·서비스·지역이 잘 되고 안 되나? (세그먼트)
//   3. 공급(클리너)이 수요를 따라오나? 견적이 몇 개 붙나? 첫 견적까지 몇 시간? (마켓플레이스 유동성)
//   4. 관리자 수동 입금 확인이 얼마나 오래 걸리나? (자동화 우선순위 근거)
//   5. 한 번 쓴 고객이 다시 오나? (재이용 코호트)
//
// 사용: node scripts/analytics/funnel.mjs events.csv > report.md
//       node scripts/analytics/funnel.mjs --sample      (연습용 가짜 데이터로 바로 실행)
// 입력 CSV 열: ts,event,customer_id,partner_id,request_id,service_type,suburb,channel,amount
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const file = process.argv[2];
if (!file) {
  console.error("사용: node scripts/analytics/funnel.mjs <events.csv | --sample>");
  process.exit(2);
}
const csv = file === "--sample"
  ? execFileSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), "sample-events.mjs")], { encoding: "utf8" })
  : readFileSync(file, "utf8");
const [header, ...lines] = csv.trim().split(/\r?\n/);
const cols = header.split(",");
const events = lines.map((l) => Object.fromEntries(l.split(",").map((v, i) => [cols[i], v])));

// 요청(request) 단위로 이벤트를 모은다. 퍼널의 기본 단위는 "요청 1건"이다.
const reqs = new Map();
for (const e of events) {
  if (!reqs.has(e.request_id)) reqs.set(e.request_id, { quotes: [] });
  const r = reqs.get(e.request_id);
  const t = Date.parse(e.ts);
  if (e.event === "request_created") Object.assign(r, { created: t, customer: e.customer_id, service: e.service_type, suburb: e.suburb, channel: e.channel });
  else if (e.event === "quote_submitted") r.quotes.push({ t, partner: e.partner_id, amount: Number(e.amount) });
  else if (e.event === "quote_selected") Object.assign(r, { selected: t, partner: e.partner_id, amount: Number(e.amount) });
  else if (e.event === "payment_confirmed") r.paid = t;
  else if (e.event === "job_completed") r.completed = t;
  else if (e.event === "review_written") Object.assign(r, { reviewed: t, rating: Number(e.amount) });
}
const all = [...reqs.values()].filter((r) => r.created);

const STEPS = [
  ["요청 생성", () => true],
  ["견적 1개 이상 받음", (r) => r.quotes.length >= 1],
  ["견적 3개 이상 받음", (r) => r.quotes.length >= 3],
  ["견적 선택", (r) => !!r.selected],
  ["입금 확인", (r) => !!r.paid],
  ["청소 완료", (r) => !!r.completed],
  ["후기 작성", (r) => !!r.reviewed],
];
// "3개 이상"은 별도 품질 지표라 순차 퍼널에서는 빼고 계산한다(선택은 견적 1개로도 가능).
const FUNNEL = STEPS.filter(([n]) => n !== "견적 3개 이상 받음");

const pct = (a, b) => (b ? ((a / b) * 100).toFixed(1) + "%" : "-");
const median = (xs) => {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const hours = (ms) => (Number.isNaN(ms) ? "-" : (ms / 3600000).toFixed(1) + "시간");
const table = (head, rows) =>
  [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");

const out = [];
const from = new Date(Math.min(...all.map((r) => r.created))).toISOString().slice(0, 10);
const to = new Date(Math.max(...all.map((r) => r.created))).toISOString().slice(0, 10);
out.push(`# 퍼널 리포트${file === "--sample" ? " [가짜 데이터]" : ""} (${from} ~ ${to}, 요청 ${all.length}건)\n`);

// 1. 퍼널
out.push("## 1. 전체 퍼널\n");
let prev = all.length;
const funnelRows = FUNNEL.map(([name, f]) => {
  const n = all.filter(f).length;
  const row = [name, n, pct(n, all.length), pct(n, prev)];
  prev = n;
  return row;
});
out.push(table(["단계", "건수", "요청 대비", "직전 단계 대비"], funnelRows));
const worst = funnelRows.slice(1).reduce((w, r) => (parseFloat(r[3]) < parseFloat(w[3]) ? r : w));
out.push(`\n가장 많이 새는 구간: **${worst[0]}** (직전 단계 대비 ${worst[3]})\n`);

// 2. 세그먼트
const segment = (title, key) => {
  const groups = Map.groupBy(all, (r) => r[key]);
  const rows = [...groups].map(([k, rs]) => {
    const done = rs.filter((r) => r.completed).length;
    return [k, rs.length, pct(rs.filter((r) => r.quotes.length).length, rs.length), pct(rs.filter((r) => r.selected).length, rs.length), pct(done, rs.length)];
  });
  rows.sort((a, b) => parseFloat(b[4]) - parseFloat(a[4]));
  out.push(`## ${title}\n`);
  out.push(table([key, "요청", "견적 받음", "선택", "완료(최종 전환)"], rows) + "\n");
};
segment("2. 유입 채널별", "channel");
segment("3. 서비스 종류별", "service");
segment("4. 지역별", "suburb");

// 5. 공급 측 유동성
out.push("## 5. 공급(클리너) 측: 견적이 충분히 붙나\n");
const firstQuote = all.filter((r) => r.quotes.length).map((r) => Math.min(...r.quotes.map((q) => q.t)) - r.created);
out.push(table(["지표", "값"], [
  ["견적 0개 요청 비율 (고객이 아무 답도 못 받음)", pct(all.filter((r) => !r.quotes.length).length, all.length)],
  ["요청당 평균 견적 수", (all.reduce((s, r) => s + r.quotes.length, 0) / all.length).toFixed(2)],
  ["견적 3개 이상 비율 (비교가 성립)", pct(all.filter((r) => r.quotes.length >= 3).length, all.length)],
  ["첫 견적까지 중앙값", hours(median(firstQuote))],
]));
const partnerStats = new Map();
for (const r of all) {
  for (const q of r.quotes) {
    const p = partnerStats.get(q.partner) ?? { sent: 0, won: 0 };
    p.sent++;
    if (r.partner === q.partner && r.selected) p.won++;
    partnerStats.set(q.partner, p);
  }
}
const prow = [...partnerStats].map(([p, s]) => [p, s.sent, s.won, pct(s.won, s.sent)]).sort((a, b) => parseFloat(b[3]) - parseFloat(a[3]));
out.push("\n클리너별 견적 낙찰률 (상위 5 / 하위 3)\n");
out.push(table(["클리너", "견적 수", "선택됨", "낙찰률"], [...prow.slice(0, 5), ...prow.slice(-3)]) + "\n");

// 6. 수동 운영 병목
out.push("## 6. 수동 운영: 선택 → 입금 확인까지 걸린 시간\n");
const payWait = all.filter((r) => r.paid).map((r) => r.paid - r.selected);
const over24 = payWait.filter((ms) => ms > 24 * 3600000).length;
out.push(table(["지표", "값"], [
  ["중앙값", hours(median(payWait))],
  ["24시간 넘게 걸린 비율", pct(over24, payWait.length)],
  ["선택 후 입금 안 된 비율 (결제 이탈)", pct(all.filter((r) => r.selected && !r.paid).length, all.filter((r) => r.selected).length)],
]));
out.push("\n> 24시간 넘는 비율이 높으면 입금 확인 자동화(은행 내역 대조)를 우선순위로 올릴 근거가 된다. `cm-ops-automation` 스킬 참고.\n");

// 7. 재이용 코호트
out.push("## 7. 재이용: 첫 완료 월별로 90일 안에 다시 요청한 고객 비율\n");
const byCustomer = Map.groupBy(all, (r) => r.customer);
const cohorts = new Map();
for (const [, rs] of byCustomer) {
  const done = rs.filter((r) => r.completed).sort((a, b) => a.completed - b.completed);
  if (!done.length) continue;
  const first = done[0].completed;
  const month = new Date(first).toISOString().slice(0, 7);
  const again = rs.some((r) => r.created > first && r.created - first <= 90 * 86400000);
  const c = cohorts.get(month) ?? { n: 0, again: 0 };
  c.n++;
  if (again) c.again++;
  cohorts.set(month, c);
}
out.push(table(["첫 완료 월", "고객 수", "90일 내 재요청", "비율"], [...cohorts].sort().map(([m, c]) => [m, c.n, c.again, pct(c.again, c.n)])));
out.push("\n> 최근 월은 90일이 아직 지나지 않아 비율이 낮게 나온다(관측 기간 부족). 비교할 때 빼고 본다.\n");

// 8. 매출
const completed = all.filter((r) => r.completed);
const gmv = completed.reduce((s, r) => s + r.amount, 0);
const ratings = all.filter((r) => r.rating).map((r) => r.rating);
out.push("## 8. 거래액·만족도\n");
out.push(table(["지표", "값"], [
  ["완료 거래액(GMV)", `A$${gmv.toLocaleString("en-AU")}`],
  ["완료 1건 평균 금액", `A$${completed.length ? Math.round(gmv / completed.length) : 0}`],
  ["후기 평균 별점", ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(2) : "-"],
]));

console.log(out.join("\n"));
