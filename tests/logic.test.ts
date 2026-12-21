import test from "node:test";
import assert from "node:assert/strict";
import { skills, topics, chapters } from "../src/course";
import {
  issues,
  base,
  reviews,
  duplicates,
  wordBank,
  fullWordSet,
  corrections,
  issueCorrections,
} from "../src/review";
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
  for (const n of [42, 106, 117, 147, 152, 155, 156]) {
    assert.ok(issues.find((x) => x.number === n));
    assert.ok(!wordBank(originals).some((q) => q.number === n));
  }
  assert.deepEqual(reviews.find((r) => r.number === 46)?.pages, [19]);
  for (const group of duplicates)
    assert.ok(unique(all).filter((q) => group.includes(q.number!)).length <= 1);
});
test("Luyện theo Word giữ cả 156 vị trí và thay đúng 21 đề cần xác nhận", () => {
  const checked = wordBank(originals);
  const full = fullWordSet([...checked].reverse());
  assert.deepEqual(fullWordSet(checked.slice(1)), []);
  assert.deepEqual(
    full.map((q) => q.number),
    Array.from({ length: 156 }, (_, i) => (i < 106 ? i + 1 : i + 5)),
  );
  assert.equal(new Set(full.map((q) => q.id)).size, 156);
  assert.deepEqual(
    full.filter((q) => q.origin === "Câu gốc Word"),
    checked,
  );
  assert.deepEqual(
    full.filter((q) => q.origin === "Bản hiệu chỉnh"),
    issueCorrections,
  );
  const run = start(full, "Luyện theo Word", 0, true);
  assert.ok(run.fixedSet);
  const ids = full.map((q) => q.id);
  let p: Profile = { ...blank(), run };
  for (const [index, item] of full.entries()) {
    p.run!.index = index;
    assert.deepEqual(p.run!.orders[item.id], ["A", "B", "C", "D"]);
    p = choose(p, item, item.answer, all);
    assert.deepEqual(p.run!.ids, ids);
  }
  const result = finish(p, all);
  assert.equal(result.log.length, 156);
  assert.ok(result.log.every((a) => a.ok));
  assert.deepEqual(
    result.log.map((a) => a.id),
    ids,
  );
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
test("Mọi lựa chọn đều chấm theo ID, kể cả khi đổi thứ tự", () => {
  assert.equal(issues.length, 21);
  assert.equal(wordBank(originals).length, 135);
  assert.equal(base.length, 151);
  const keys = {
    4: "B",
    22: "B",
    28: "B",
    44: "A",
    60: "B",
    62: "A",
    64: "B",
    76: "B",
    81: "C",
    94: "A",
    105: "A",
    112: "B",
    119: "B",
    123: "C",
    127: "B",
    146: "B",
    148: "C",
    149: "D",
  };
  const checked = wordBank(originals);
  for (const [n, key] of Object.entries(keys))
    assert.equal(checked.find((q) => q.number === +n)?.answer, key);
  assert.equal(unique(checked).length, 109);
  for (const item of all) {
    const keys = Object.keys(item.choices);
    assert.equal(keys.length, new Set(Object.values(item.choices)).size);
    assert.equal(new Set(item.pages).size, item.pages.length);
    for (const k of keys) {
      const run = start([item], "Luyện tập");
      run.orders[item.id].reverse();
      const attempt = choose({ ...blank(), run }, item, k, all).log[0];
      assert.equal(attempt.ok, k === item.answer);
      assert.equal(attempt.id, item.id);
      assert.equal(attempt.choice, k);
      assert.ok(item.why[k].trim());
    }
  }
});
test("Mỗi câu gốc còn nghi vấn có đúng một bản sửa được chấm riêng", () => {
  assert.equal(corrections.length, 36);
  assert.deepEqual(
    issueCorrections.map((q) => q.number),
    issues.map((q) => q.number),
  );
  assert.equal(new Set(corrections.map((q) => q.number)).size, 36);
  const keys: Record<number, string> = {
    "6": "C",
    "27": "A",
    "42": "B",
    "66": "D",
    "70": "A",
    "77": "C",
    "78": "B",
    "85": "B",
    "86": "D",
    "87": "A",
    "88": "C",
    "97": "D",
    "98": "A",
    "106": "C",
    "117": "B",
    "142": "D",
    "147": "B",
    "151": "B",
    "152": "B",
    "155": "C",
    "156": "B",
  };
  for (const q of issueCorrections) {
    assert.equal(q.id, "r" + q.number);
    assert.equal(q.answer, keys[q.number!]);
    assert.equal(q.origin, "Bản hiệu chỉnh");
    assert.equal(q.why[q.answer].includes("Thiếu phương án"), false);
    assert.ok(!wordBank(originals).some((o) => o.number === q.number));
    assert.deepEqual(Object.keys(q.choices), ["A", "B", "C", "D"]);
  }
  const run = { ...start(issueCorrections, "Luyện tập"), fixedSet: true };
  const wrong = choose({ ...blank(), run }, issueCorrections[0], "?", all);
  assert.deepEqual(
    wrong.run!.ids,
    issueCorrections.map((q) => q.id),
  );
});
test("Đối chiếu kết quả bài tính bằng phép tính độc lập", () => {
  const V = 100 * 250,
    M = 3 * V;
  const vals: Record<number, [string, number]> = {
    152: ["B", 80 / (16 * 2)],
    153: ["A", 80 * 1.5],
    154: ["B", (3000000 - 300000 - 900000) / 3],
    155: ["C", (250000 + V + M) / 12500],
    156: ["B", M],
    157: ["D", ((900000 - 780000) * 3) / 400],
    158: ["A", (10 + 30) / 5],
    159: ["A", ((10 - 8 / 4) / (8 / 4)) * 100],
    160: ["A", 200000 + 100000],
  };
  for (const [num, [key, val]] of Object.entries(vals)) {
    const q = base.find((q) => q.id === "r" + num)!;
    const text = val.toLocaleString("vi-VN");
    assert.equal(q.answer, key);
    assert.ok(q.choices[key].includes(text));
    assert.ok(q.steps?.at(-1)?.includes(text));
    if (!["152", "155", "156"].includes(num))
      assert.equal(reviews.find((r) => r.number === +num)?.answer, key);
  }
});
test("Không ghi điểm khi mất dữ liệu của phiên thi", () => {
  const r = start([q, other], "Thi thử", 1);
  const p = choose({ ...blank(), run: r }, q, "C", all);
  assert.equal(finish(p, [other]), p);
  assert.equal(finish(p, all).log.length, 1);
});
test("Bài có hai câu gần nghĩa giữ lượt đầu riêng, không tính là hai bằng chứng đã nắm", () => {
  const q1 = all.find((q) => q.id === "w61")!,
    q2 = all.find((q) => q.id === "w93")!;
  const a = answer(answer(blank(), q1, now), q2, tomorrow);
  assert.ok(!a.log[1].retry && !status(a.log, q1.skill).mastered);
  assert.equal(unique([q1, q2]).length, 1);
});

test("Bốn cách luyện 156 câu giữ nguyên định danh, nội dung và khóa chấm", () => {
  const full = fullWordSet(wordBank(originals));
  const ids = full.map((q) => q.id);
  const letters = ["A", "B", "C", "D"];
  for (const questions of [false, true])
    for (const answers of [false, true]) {
      const run = start(full, "Luyện theo Word", 0, !answers, false, {
        wordShuffle: { questions, answers },
      });
      assert.equal(run.fixedSet, true);
      assert.deepEqual([...run.ids].sort(), [...ids].sort());
      assert.equal(
        run.ids.some((id, i) => id !== ids[i]),
        questions,
      );
      assert.equal(
        Object.values(run.orders).some((order) => order.join("") !== "ABCD"),
        answers,
      );
      let p: Profile = { ...blank(), run };
      for (const [i, id] of run.ids.entries()) {
        const q = full.find((q) => q.id === id)!;
        const order = run.orders[id];
        assert.deepEqual([...order].sort(), letters);
        p.run!.index = i;
        const selected = order[i % 4];
        p = choose(p, q, selected, all);
        assert.equal(p.log.at(-1)?.ok, selected === q.answer);
      }
      assert.deepEqual(p.run!.ids, run.ids);
      assert.deepEqual(p.run!.orders, run.orders);
      assert.equal(finish(p, all).log.length, 156);
    }
  assert.deepEqual(
    full.map((q) => q.id),
    ids,
  );
});
