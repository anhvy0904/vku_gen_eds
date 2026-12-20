import test from "node:test";
import assert from "node:assert/strict";
import { skills, topics, chapters } from "../src/course";
import { issues, base, reviews, duplicates, wordBank } from "../src/review";
import {
  status,
  choose,
  blank,
  start,
  unique,
  finish,
  day,
  recommend,
  type Profile,
} from "../src/engine";
const originals = reviews.map((r) => ({
  id: "w" + r.number,
  number: r.number,
  choices: { A: "a", B: "b", C: "c", D: "d" },
  stem: "",
  wordParagraph: 1,
}));
const all = [...wordBank(originals), ...base];
test("Đối chiếu phạm vi và toàn vẹn dữ liệu", () => {
  assert.deepEqual(
    chapters.map(([c]) => topics.filter((s) => s.chapter === c).length),
    [9, 16, 5, 7, 9],
  );
  assert.deepEqual(
    reviews.map((r) => r.number),
    Array.from({ length: 160 }, (_, i) => i + 1).filter(
      (n) => n < 107 || n > 110,
    ),
  );
  assert.equal(new Set(all.map((q) => q.id)).size, all.length);
  for (const q of all) {
    const s = skills.find((x) => x.id === q.skill)!;
    assert.ok(
      s &&
        q.pages.length &&
        q.pages.every((n) => n >= 1 && n <= chapters[s.chapter - 2][3]),
    );
    assert.ok(q.choices[q.answer]);
    assert.ok(Object.keys(q.choices).every((k) => q.why[k]));
  }
  for (const n of [42, 106, 112, 152, 155, 156]) {
    assert.ok(issues.find((x) => x.number === n));
    assert.ok(!wordBank(originals).some((q) => q.number === n));
  }
  assert.deepEqual(reviews.find((r) => r.number === 46)?.pages, [19]);
  for (const group of duplicates)
    assert.ok(unique(all).filter((q) => group.includes(q.number!)).length <= 1);
});
const q = base[0],
  other = base[1];
const now = +new Date(2026, 10, 10, 10),
  tomorrow = now + 86400000;
function answer(p: Profile, x = q, t = now, c = x.answer, flags = {}) {
  const run = start([x], "Luyện tập");
  run.answers[x.id] = flags;
  return choose({ ...p, run }, x, c, all, t);
}
test("Chọn theo ID sau đảo, không ghi hai lần", () => {
  const run = start([q], "Luyện tập");
  run.orders[q.id].reverse();
  const p = choose({ ...blank(), run }, q, "B", all);
  assert.ok(p.log[0].ok);
  assert.equal(choose(p, q, "C", all).log.length, 1);
});
test("Lịch 1, 3, 7 ngày và điều kiện hai ngày hai biến thể", () => {
  for (const flags of [{ guess: true }, { help: true }]) {
    const p = answer(blank(), q, now, "B", flags);
    assert.ok(p.log[0].ok);
    assert.ok(status(p.log, q.skill, tomorrow).due);
  }
  const p = answer(blank());
  assert.equal(status(p.log, q.skill).next, day(now + 3 * 86400000));
  assert.ok(!status(answer(p, other).log, q.skill).mastered);
  assert.ok(!status(answer(p, q, tomorrow).log, q.skill).mastered);
  const second = answer(p, other, tomorrow);
  assert.ok(status(second.log, q.skill).mastered);
  assert.equal(status(second.log, q.skill).next, day(tomorrow + 7 * 86400000));
  const bad = answer(second, q, tomorrow, "C");
  assert.ok(!status(bad.log, q.skill).mastered);
  assert.ok(status(bad.log, q.skill, tomorrow + 86400000).due);
  assert.ok(status(answer(bad, q, tomorrow, "?").log, q.skill).repeat);
});
test("Chèn câu cùng kỹ năng sau hai câu khác", () => {
  const p = choose(
    { ...blank(), run: start([q, base[2], base[3]], "Luyện tập") },
    q,
    "C",
    base,
  );
  assert.equal(p.run!.ids[3], other.id);
  assert.equal(recommend(blank(), base).s.id, "2.01");
  assert.equal(recommend({ ...blank(), plan: 1 }, base).qs.length, 5);
});
test("Hết giờ nộp đúng một lần, không nhận câu sau hạn", () => {
  const run = start([q, other], "Thi thử", 1);
  const p = choose({ ...blank(), run }, q, "C", base);
  assert.equal(p.log.length, 0);
  const ended = choose(p, q, "B", base, run.deadline!);
  assert.equal(ended.log[0].choice, "C");
  assert.equal(finish(ended, base).log.length, 1);
});
