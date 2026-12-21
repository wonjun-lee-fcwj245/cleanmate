#!/usr/bin/env node
// 연습용 가짜 이벤트 데이터 만들기
//
// 왜 필요한가: 아직 실제 고객이 없다. 그래도 "어떤 데이터를 쌓아야 어떤 질문에 답할 수 있는지"는
// 지금 정해 둬야 나중에 API에 이벤트 기록을 넣을 때 빠뜨리지 않는다.
// 그래서 docs/product/METRICS.md의 이벤트 형식 그대로 가짜 데이터를 만들고, 분석 스크립트를 먼저 완성한다.
// 실제 데이터가 생기면 같은 CSV 형식으로 내보내기만 하면 분석이 그대로 돈다.
//
// 사용: node scripts/analytics/sample-events.mjs [건수=600] > /tmp/events.csv
// 같은 시드면 항상 같은 데이터가 나온다(결과를 비교·재현할 수 있게).

const N = Number(process.argv[2] ?? 600);
let seed = 20261221;
const rand = () => ((seed = (seed * 1664525 + 1013904223) % 2 ** 32) / 2 ** 32);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const weighted = (pairs) => {
  let r = rand() * pairs.reduce((s, [, w]) => s + w, 0);
  for (const [v, w] of pairs) if ((r -= w) < 0) return v;
  return pairs[0][0];
};

// 가정(연습용): 채널마다 전환 성향이 다르다고 둔다. 분석이 이 차이를 찾아내는지 보는 게 목적.
const channels = [
  ["community_cafe", 35, 0.62],
  ["kakao_openchat", 25, 0.55],
  ["instagram", 15, 0.38],
  ["google", 15, 0.5],
  ["referral", 10, 0.75],
];
const services = [["end_of_lease", 40], ["regular", 25], ["deep", 15], ["carpet", 10], ["move_in", 10]];
const basePrice = { end_of_lease: 420, regular: 140, deep: 320, carpet: 180, move_in: 300 };
const suburbs = ["Strathfield", "Eastwood", "Chatswood", "Epping", "Burwood", "Parramatta", "Rhodes", "Lidcombe"];
const partners = Array.from({ length: 14 }, (_, i) => `P${String(i + 1).padStart(3, "0")}`);

const start = Date.parse("2026-06-01T00:00:00Z");
const DAY = 86400000;
const rows = [];
const emit = (ts, event, f) =>
  rows.push([new Date(ts).toISOString(), event, f.c ?? "", f.p ?? "", f.r ?? "", f.s ?? "", f.sub ?? "", f.ch ?? "", f.amt ?? ""]);

let customerSeq = 0;
const returning = []; // 다시 요청할 수 있는 기존 고객
for (let i = 0; i < N; i++) {
  const ts = start + rand() * 180 * DAY;
  const isRepeat = returning.length > 0 && rand() < 0.18;
  const c = isRepeat ? pick(returning) : { id: `C${String(++customerSeq).padStart(4, "0")}`, ch: weighted(channels.map(([n, w]) => [n, w])), sub: pick(suburbs) };
  const conv = channels.find(([n]) => n === c.ch)[2];
  const s = weighted(services);
  const r = `R${String(i + 1).padStart(5, "0")}`;
  const base = { c: c.id, r, s, sub: c.sub, ch: c.ch };
  emit(ts, "request_created", base);

  // 공급 측: 이사 청소(end_of_lease)는 단가가 높아 견적이 많이 붙고, 외곽(Parramatta, Lidcombe)은 적게 붙는다고 가정
  const supply = (s === "end_of_lease" ? 4 : 2.5) * (["Parramatta", "Lidcombe"].includes(c.sub) ? 0.5 : 1);
  const nQuotes = Math.max(0, Math.round(supply + (rand() - 0.5) * 3));
  const quoters = [...partners].sort(() => rand() - 0.5).slice(0, nQuotes);
  let t = ts;
  const quotes = quoters.map((p) => {
    t += (1 + rand() * 20) * 3600000; // 1~21시간 뒤 견적
    const amt = Math.round(basePrice[s] * (0.8 + rand() * 0.5));
    emit(t, "quote_submitted", { ...base, p, amt });
    return { p, amt, t };
  });
  if (!quotes.length) continue;

  // 견적이 많을수록 선택 확률이 조금 오른다(비교할 거리가 있으니까)
  if (rand() > conv * Math.min(1.15, 0.85 + quotes.length * 0.08)) continue;
  const chosen = [...quotes].sort((x, y) => x.amt - y.amt)[rand() < 0.6 ? 0 : Math.floor(rand() * quotes.length)];
  t = chosen.t + rand() * 2 * DAY;
  emit(t, "quote_selected", { ...base, p: chosen.p, amt: chosen.amt });
  if (rand() > 0.88) continue; // 입금 안 함(이탈)
  t += (2 + rand() * 30) * 3600000; // 관리자가 입금 확인하기까지 걸린 시간 (수동 운영의 병목)
  emit(t, "payment_confirmed", { ...base, p: chosen.p, amt: chosen.amt });
  if (rand() > 0.96) continue;
  t += (1 + rand() * 7) * DAY;
  emit(t, "job_completed", { ...base, p: chosen.p, amt: chosen.amt });
  if (!returning.includes(c)) returning.push(c);
  if (rand() < 0.45) emit(t + rand() * 3 * DAY, "review_written", { ...base, p: chosen.p, amt: 3 + Math.round(rand() * 2) });
}

rows.sort((a, b) => a[0].localeCompare(b[0]));
console.log("ts,event,customer_id,partner_id,request_id,service_type,suburb,channel,amount");
for (const r of rows) console.log(r.join(","));
