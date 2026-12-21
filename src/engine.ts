import { course, skills, type Q } from "./course";
export type Flags = {
  guess?: boolean;
  help?: boolean;
  mark?: boolean;
  hints?: number;
};
export type Answer = Flags & { choice?: string; seconds?: number };
export type Mode =
  | "Luyện tập"
  | "Luyện theo Word"
  | "Thi thử"
  | "Học nhanh"
  | "Khảo sát"
  | "Ôn lại";
export type Attempt = Answer & {
  id: string;
  skill: string;
  version: string;
  when: number;
  mode: Mode;
  ok: boolean;
  retry: boolean;
  run: string;
  group: string;
};
export type WordShuffle = { questions: boolean; answers: boolean };
export type Run = {
  wordShuffle?: WordShuffle;
  id: string;
  mode: Mode;
  ids: string[];
  orders: Record<string, string[]>;
  answers: Record<string, Answer>;
  index: number;
  start: number;
  deadline?: number;
  done?: number;
  review?: boolean;
  wordOnly?: boolean;
  lesson?: string;
  calculationOnly?: boolean;
  fixedSet?: boolean;
};
export type Profile = {
  wordShuffle?: WordShuffle;
  plan: number;
  minutes: number;
  date: string;
  stars: Record<string, boolean>;
  notes: Record<string, string>;
  errors: Record<string, string>;
  log: Attempt[];
  run?: Run;
  reading?: string;
};
export const blank = (): Profile => ({
  plan: 0,
  minutes: 15,
  date: "",
  stars: {},
  notes: {},
  errors: {},
  log: [],
});
export const shuffle = <T>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
export const unique = (a: Q[]) =>
  a.filter((q, i) => a.findIndex((x) => x.group === q.group) === i);
export const independent = (a: Attempt) => a.ok && !a.guess && !a.help;
export const day = (t: number) => new Date(t).toLocaleDateString("sv-SE");
export const limits = { short: 1, first: 3, repeat: 7 };
export function status(log: Attempt[], id: string, now = Date.now()) {
  const arr = log.filter((a) => a.skill === id),
    last = arr.at(-1);
  const good = arr
    .slice(arr.findLastIndex((a) => !a.ok) + 1)
    .filter(independent);
  const mastered =
    !!last &&
    independent(last) &&
    good.some((a) =>
      good.some((b) => a.group !== b.group && day(a.when) !== day(b.when)),
    );
  const lastUncertain = arr.findLast((a) => !independent(a));
  const sameDay =
    !!lastUncertain && !!last && day(lastUncertain.when) === day(last.when);
  const next = new Date(last?.when || now);
  next.setDate(
    next.getDate() +
      (!last || !independent(last) || sameDay
        ? limits.short
        : good.length >= 2 && day(good[0].when) !== day(next.getTime())
          ? limits.repeat
          : limits.first),
  );
  const repeat =
    !mastered &&
    arr.slice(arr.findLastIndex(independent) + 1).filter((a) => !a.ok).length >=
      2;
  return {
    last,
    mastered,
    repeat,
    due: !!last && day(+next) <= day(now),
    next: day(+next),
    fixed: mastered && arr.some((a) => !a.ok),
    label: !last
      ? "Chưa học"
      : mastered
        ? "Đã nắm"
        : !last.ok
          ? "Cần ôn"
          : !independent(last)
            ? "Chưa chắc"
            : "Đang học",
  };
}
export function start(
  qs: Q[],
  mode: Mode,
  minutes = 0,
  mix = false,
  wordOnly = false,
  options: { fixedSet?: boolean; wordShuffle?: WordShuffle } = {},
): Run {
  const t = Date.now();
  const full = mode === "Luyện theo Word";
  const wordShuffle = full ? options.wordShuffle : undefined;
  const mixAnswers = full ? wordShuffle?.answers : mix;
  const ids = qs.map((q) => q.id);
  return {
    id: crypto.randomUUID(),
    fixedSet: full || !!options.fixedSet,
    wordShuffle,
    mode,
    start: t,
    index: 0,
    answers: {},
    ids: wordShuffle?.questions ? shuffle(ids) : ids,
    orders: Object.fromEntries(
      qs.map((q) => [
        q.id,
        mixAnswers ? shuffle(Object.keys(q.choices)) : Object.keys(q.choices),
      ]),
    ),
    deadline: minutes ? t + minutes * 60000 : undefined,
    wordOnly,
  };
}
export function record(p: Profile, r: Run, q: Q, when: number): Attempt {
  const ans = r.answers[q.id];
  return {
    ...ans,
    mode: r.mode,
    id: q.id,
    group: q.group,
    skill: q.skill,
    version: course.version,
    when,
    ok: ans.choice === q.answer,
    retry: p.log.some((a) => a.id === q.id),
    run: r.id,
  };
}
export function choose(
  p: Profile,
  q: Q,
  choice: string,
  bank: Q[],
  now = Date.now(),
): Profile {
  const old = p.run!;
  if (old.done || old.ids[old.index] !== q.id) return p;
  if (old.deadline && now >= old.deadline) return finish(p, bank, now);
  const prev = old.answers[q.id];
  if (!old.deadline && prev?.choice) return p;
  const r = {
    ...old,
    answers: {
      ...old.answers,
      [q.id]: {
        ...prev,
        choice,
        seconds: Math.max(1, Math.round((now - old.start) / 1000)),
      },
    },
  };
  if (r.deadline) return { ...p, run: r };
  const a = record(p, r, q, now),
    log = [...p.log, a];
  if (
    !a.ok &&
    !r.fixedSet &&
    r.mode !== "Khảo sát" &&
    r.index + 3 <= r.ids.length &&
    r.ids.length < 50
  ) {
    const candidates = bank.filter(
      (x) =>
        x.skill === q.skill &&
        x.group !== q.group &&
        (!r.calculationOnly || !!x.steps) &&
        (!r.wordOnly || x.origin === "Câu gốc Word"),
    );
    const target =
      candidates.find((x) => r.ids.indexOf(x.id) > r.index) ??
      candidates.find(
        (x) =>
          !r.ids.includes(x.id) &&
          !bank.some((y) => y.group === x.group && r.ids.includes(y.id)),
      );
    if (target && r.index < r.ids.length - 1) {
      const rest = r.ids.filter((id) => id !== target.id);
      if (rest.length >= r.index + 3) {
        rest.splice(r.index + 3, 0, target.id);
        r.ids = rest;
        r.orders = {
          ...r.orders,
          [target.id]: r.orders[target.id] ?? Object.keys(target.choices),
        };
      }
    }
  }
  return { ...p, log, run: r };
}
export function finish(p: Profile, bank: Q[], now = Date.now()): Profile {
  const r = p.run;
  if (!r || r.done || r.ids.some((id) => !bank.some((q) => q.id === id)))
    return p;
  const log = r.deadline
    ? [
        ...p.log,
        ...r.ids
          .filter((id) => r.answers[id]?.choice)
          .map((id) =>
            record(
              p,
              r,
              bank.find((q) => q.id === id)!,
              Math.min(now, r.deadline!),
            ),
          ),
      ]
    : p.log;
  return { ...p, log, run: { ...r, done: now, review: false, index: 0 } };
}
export function recommend(p: Profile, bank: Q[]) {
  const stats = skills
    .map((s) => ({ s, ...status(p.log, s.id) }))
    .filter((x) => bank.some((q) => q.skill === x.s.id));
  const priority =
    stats.find((x) => x.due) ??
    stats.find((x) => x.repeat) ??
    stats.find((x) => !x.last) ??
    stats
      .filter((x) => !x.mastered)
      .sort((a, b) => a.next.localeCompare(b.next))[0] ??
    stats[0];
  const tested = p.log.filter(
    (a) => a.seconds && a.seconds < 300 && a.mode !== "Thi thử",
  );
  const seconds = tested.length
    ? Math.max(30, tested.reduce((t, a) => t + a.seconds!, 0) / tested.length)
    : 90;
  const count = Math.min(
    15,
    Math.max(2, Math.floor((p.minutes * 60 - 60) / seconds)),
  );
  const diagnostic = p.plan > 0 && !p.log.length;
  const pick = (id: string) =>
    unique(
      bank
        .filter((q) => q.skill === id)
        .sort(
          (a, b) =>
            +p.log.some((x) => x.group === a.group) -
            +p.log.some((x) => x.group === b.group),
        ),
    );
  const qs = diagnostic
    ? [2, 3, 4, 5, 6].map((c) =>
        bank.find((q) => +q.skill[0] === c && !q.steps)!,
      )
    : unique([
        ...stats
          .filter((x) => x.due)
          .slice(0, 3)
          .map((x) => pick(x.s.id)[0]),
        ...pick(priority.s.id).slice(0, p.plan === 2 ? 1 : 3),
        ...(p.plan === 2
          ? bank
              .filter((q) => q.steps && !p.log.some((a) => a.group === q.group))
              .slice(0, 3)
          : []),
        ...stats.filter((x) => !x.last).map((x) => pick(x.s.id)[0]),
        ...bank,
      ]).slice(0, count);
  return {
    diagnostic,
    s: priority.s,
    qs,
    reason: diagnostic
      ? "Thử mỗi chương một câu để chọn phần cần ôn."
      : priority.due
        ? "Đã đến ngày kiểm tra lại kiến thức này."
        : priority.repeat
          ? "Bạn đã nhầm hai lần. Xem lại ví dụ trước khi thử."
          : !p.log.length
            ? "Bắt đầu từ khái niệm nền tảng của chương 2."
            : !priority.last
              ? "Đây là kỹ năng tiếp theo bạn chưa thử."
              : "Củng cố kiến thức bằng một tình huống khác.",
    minutes: Math.min(p.minutes, Math.ceil((qs.length * seconds) / 60) + 1),
  };
}
