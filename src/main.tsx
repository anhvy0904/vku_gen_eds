import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { set } from "idb-keyval";
import { readBank, sharedQuestions, sharedSlides } from "./materials";
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleHelp,
  CircleX,
  Clock3,
  FileText,
  Flag,
  Globe2,
  GraduationCap,
  Landmark,
  Layers,
  Lightbulb,
  NotebookPen,
  Scale,
  Search,
  Settings2,
  ShoppingBag,
  Star,
  Target,
  Timer,
  X,
  Shuffle,
  RotateCcw,
  AlarmClock,
  ChartPie,
  LibraryBig,
  PenLine,
} from "lucide-react";
import {
  chapters,
  skills,
  topics,
  skill,
  gaps,
  course,
  letters,
  type Q,
} from "./course";
import {
  contextNotes,
  crossRefs,
  references,
  wordBank,
  fullWordSet,
  corrections,
  issueCorrections,
  base,
  issues,
  reviews,
  type Original,
} from "./review";
import {
  blank,
  start,
  day,
  recommend,
  status,
  unique,
  choose,
  finish,
  shuffle,
  independent,
  type Profile,
  type Run,
  type Mode,
  type Answer,
} from "./engine";
import { Dialog, Upload, Reader, type Source } from "./reader";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./style.css";

const nav = ["Hôm nay", "Theo chương", "Luyện tập", "Thi thử", "Sổ ôn"];
const navIcons = [CalendarDays, BookOpen, Layers, Timer, NotebookPen];
const chapterIcons = [
  ShoppingBag,
  ChartNoAxesCombined,
  Landmark,
  Scale,
  Globe2,
];
const plans = ["Học từ đầu", "Đã học trên lớp", "Ôn sát ngày thi"];
const filters = [
  "Cần ôn",
  "Sai",
  "Đoán đúng",
  "Đã lưu",
  "Đến hạn",
  "Đã khắc phục",
  "Ghi chú",
  "Báo lỗi",
];
const key = (n: string) => "vku:" + course.id + ":" + n;
const read = (n: string): Profile =>
  JSON.parse(localStorage.getItem(key(n)) || "null") ?? blank();
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d");
function download(value: unknown, file: string) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = file + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}
function slideFromLink(): Source | undefined {
  const [chapter, page] =
    new URLSearchParams(location.search).get("slide")?.split("-").map(Number) ??
    [];
  const entry = chapters.find(([n]) => n === chapter);
  if (!entry || !Number.isInteger(page) || page < 1 || page > entry[3]) return;
  const topic = skills.find(
    (s) => s.chapter === chapter && s.pages.includes(page),
  );
  return { chapter, page, summary: topic?.tip ?? entry[1] };
}
function App({ initial }: { initial: Original[] }) {
  const [raw, load] = useState(initial),
    originals = wordBank(raw),
    fullSet = fullWordSet(originals),
    bank = [...originals, ...base],
    lookup = (id: string) => bank.find((x) => x.id === id)!;
  const [name, rename] = useState(
    localStorage.getItem("profile") || "Sinh viên",
  );
  const [p, update] = useState(() => read(name)),
    r = p.run,
    exam = r?.mode === "Thi thử",
    locked = exam && !r?.done;
  const [initialPage] = useState(() => (locked ? undefined : slideFromLink()));
  const [view, show] = useState(() =>
    initialPage
      ? "Theo chương"
      : r && (!r.done || sessionStorage.getItem("vku-result-" + name) === r.id)
        ? "quiz"
        : p.reading
          ? "lesson"
          : "Hôm nay",
  );
  const [modal, open] = useState(""),
    [source, preview] = useState<Source | undefined>(initialPage),
    [chapter, chapterTo] = useState(initialPage?.chapter ?? 2),
    [search, find] = useState(""),
    [filter, filterBy] = useState(filters[0]);
  const [current, select] = useState(p.reading || "2.01"),
    [note, toggle] = useState(false),
    [now, tick] = useState(Date.now()),
    [newName, setName] = useState(""),
    [error, alertMsg] = useState("");
  const [cs, check] = useState<number[]>([2, 3, 4, 5, 6]),
    [limit, size] = useState(10),
    [duration, time] = useState(15),
    [word, only] = useState(false),
    [mix, randomize] = useState(false),
    [calc, math] = useState(false);
  const [showAll, expand] = useState(false);
  const close = () => open("");
  const patch = (v: Partial<Profile>) => update((prev) => ({ ...prev, ...v }));
  const change = (n: string) => {
    const data = read(n);
    localStorage.setItem("profile", n);
    rename(n);
    update(data);
    show(
      data.run && !data.run.done ? "quiz" : data.reading ? "lesson" : "Hôm nay",
    );
    select(data.reading || "2.01");
    close();
    setName("");
    find("");
    toggle(false);
    preview(undefined);
  };
  useEffect(() => {
    if (view === "quiz" && r?.done)
      sessionStorage.setItem("vku-result-" + name, r.id);
    else sessionStorage.removeItem("vku-result-" + name);
  }, [view, r?.done, name]);
  useEffect(() => {
    try {
      localStorage.setItem(key(name), JSON.stringify(p));
    } catch {
      alertMsg("Bộ nhớ đầy. Hãy xuất tiến độ để sao lưu.");
    }
  }, [p, name]);
  useEffect(() => {
    if (!locked || r?.ids.some((id) => !lookup(id))) return;
    const checkTime = () => {
      const t = Date.now();
      tick(t);
      if (t >= r!.deadline!) {
        update((prev) => finish(prev, bank, t));
        close();
        show("quiz");
      }
    };
    checkTime();
    const id = setInterval(checkTime, 500);
    return () => clearInterval(id);
  }, [locked, r?.id, raw]);
  useEffect(() => {
    window.scrollTo(0, 0);
    toggle(false);
  }, [view, r?.index, r?.done, r?.review, current]);
  const go = (v: string) => {
    close();
    show(locked ? "quiz" : v);
    window.scrollTo(0, 0);
  };
  const setRun = (v: Partial<Run>) =>
    update((prev) =>
      prev.run && (!prev.run.done || prev.run.done === r?.done)
        ? { ...prev, run: { ...prev.run, ...v } }
        : prev,
    );
  const launch = (
    qs: Q[],
    mode: Mode = "Luyện tập",
    mins = 0,
    wordOnly = false,
    lesson?: string,
    calculationOnly = false,
  ) => {
    if (!qs.length || locked) return;
    if (
      r &&
      !r.done &&
      !confirm(
        "Thay phiên đang làm bằng phiên mới? Các câu đã chấm vẫn được lưu.",
      )
    )
      return;
    tick(Date.now());
    patch({
      run: {
        ...start(qs, mode, mins, mix || !!mins, wordOnly, {
          fixedSet: qs.every((q) => q.origin === "Bản hiệu chỉnh"),
          wordShuffle: p.wordShuffle,
        }),
        lesson,
        calculationOnly,
      },
      reading: undefined,
    });
    go("quiz");
  };
  const study = (id: string) => {
    select(id);
    patch({ reading: id });
    go("lesson");
  };
  const chapterPage = (c: number) => {
    find("");
    chapterTo(c);
    go(nav[1]);
  };
  const book = (f: string) => {
    filterBy(f);
    go(nav[4]);
  };
  const lesson = skill(current),
    bySkill = (id: string) => bank.filter((q) => q.skill === id);
  const byTopic = (id: string) =>
    bank.filter((q) => q.skill.slice(0, 4) === id || q.related?.includes(id));
  const progress = (id: string) => status(p.log, id);
  const rec = recommend(p, bank);
  const pending = r && !r.done,
    chosen = pending
      ? skill(lookup(r.ids[r.index])?.skill || "2.01")
      : p.reading
        ? skill(p.reading)
        : rec.s;
  const lastLesson = chosen ?? rec.s;
  const tried = (id: string) => p.log.some((a) => a.skill.slice(0, 4) === id);
  const completed = topics.filter((t) => tried(t.id)).length;
  const due = skills.filter((s) => progress(s.id).due);
  const studied = !!(p.log.length || pending || p.reading);
  const resume = () =>
    pending
      ? go("quiz")
      : p.reading
        ? study(p.reading)
        : rec.diagnostic
          ? launch(rec.qs, "Khảo sát")
          : p.plan > 0 && !progress(rec.s.id).repeat
            ? launch(rec.qs, "Học nhanh")
            : study(rec.s.id);
  const profileList = [
    ...new Set([
      name,
      ...Object.keys(localStorage)
        .filter((k) => k.startsWith(key("")))
        .map((k) => k.slice(key("").length)),
    ]),
  ];
  const pdf = (s: string, pages = skill(s).pages, summary = skill(s).tip) => (
    <div className="row wrap page-links">
      {pages.map((n) => (
        <button
          key={n}
          className="link tiny"
          onClick={() => {
            preview({ chapter: skill(s).chapter, page: n, summary });
          }}
        >
          <FileText />C{skill(s).chapter} trang {n}
        </button>
      ))}
    </div>
  );
  const evidence = (q: Q) => {
    const extra = q.number
      ? crossRefs[q.number]
      : q.skill === "3.12"
        ? ([2, [55]] as const)
        : undefined;
    const summary = q.why[q.answer] + " " + skill(q.skill).tip;
    return (
      <div>
        {pdf(q.skill, q.pages, summary)}
        {extra && pdf(extra[0] + ".01", [...extra[1]], summary)}
        {q.number && references[q.number] && (
          <a
            className="link"
            href={references[q.number][1]}
            target="_blank"
            rel="noopener noreferrer"
          >
            {references[q.number][0]}
          </a>
        )}
      </div>
    );
  };
  const continuingWord = pending && r.mode === "Luyện theo Word";
  const fullLabel =
    (continuingWord ? "Tiếp tục bộ " : "Luyện đủ ") + fullSet.length + " câu";
  const practiceAll = () =>
    continuingWord ? go("quiz") : launch(fullSet, "Luyện theo Word");
  const shuffleWord = p.wordShuffle ?? { questions: false, answers: false };
  const newWordRun = () => launch(fullSet, "Luyện theo Word");
  const shuffleTitle = "Tùy chọn bộ " + fullSet.length + " câu";
  const configureWord = () => open(shuffleTitle);
  const wordOptions = (
    <div className="word-options" role="group" aria-label={shuffleTitle}>
      <label>
        <input
          type="checkbox"
          checked={shuffleWord.questions}
          onChange={(e) =>
            patch({
              wordShuffle: { ...shuffleWord, questions: e.target.checked },
            })
          }
        />
        Đảo thứ tự câu hỏi
      </label>
      <label>
        <input
          type="checkbox"
          checked={shuffleWord.answers}
          onChange={(e) =>
            patch({
              wordShuffle: { ...shuffleWord, answers: e.target.checked },
            })
          }
        />
        Đảo thứ tự đáp án
      </label>
    </div>
  );
  const practiceOriginals = () => launch(originals, "Luyện tập", 0, true);
  const practiceCorrections = (
    <button className="outline" onClick={() => launch(issueCorrections)}>
      Luyện {issueCorrections.length} câu đã sửa <ArrowRight />
    </button>
  );
  const plan = (
    <div className="stack">
      <div className="choices">
        {plans.map((t, i) => {
          const Icon = [BookOpen, GraduationCap, AlarmClock][i];
          return (
            <button
              key={t}
              aria-pressed={p.plan === i}
              onClick={() => patch({ plan: i })}
            >
              <Icon />
              {t}
              <span className="radio">{p.plan === i && <Check />}</span>
            </button>
          );
        })}
      </div>
      <div>
        <div className="row between">
          <b>Thời gian mỗi ngày</b>
        </div>
        <div className="segments">
          {[5, 15, 30].map((n) => (
            <button
              key={n}
              aria-pressed={n === p.minutes}
              onClick={() => patch({ minutes: n })}
            >
              {n} phút
            </button>
          ))}
        </div>
      </div>
      {modal === "Kế hoạch học" ? (
        <>
          <label>
            Ngày thi (tùy chọn)
            <input
              type="date"
              value={p.date}
              onChange={(e) => patch({ date: e.target.value })}
            />
          </label>
          <button className="primary" onClick={close}>
            Xong
          </button>
          <button onClick={close}>Bỏ qua</button>
        </>
      ) : (
        <button className="muted date" onClick={() => open("Kế hoạch học")}>
          <CalendarDays />
          {p.date
            ? "Ngày thi " +
              p.date.split("-").reverse().join("/") +
              (p.date === day(Date.now()) ? " · Hôm nay" : "")
            : "Thêm ngày thi"}
          <ChevronRight />
        </button>
      )}
    </div>
  );
  function home() {
    const diag = !pending && !p.reading && rec.diagnostic;
    const heading = pending
      ? r.mode + " · Câu " + (r.index + 1) + "/" + r.ids.length
      : diag
        ? "Khảo sát nhanh 5 chương"
        : lastLesson.title;
    return (
      <>
        <div className="row between header">
          <h1>Hôm nay</h1>
          <button className="subject" onClick={() => open("Chọn môn học")}>
            <GraduationCap />
            {course.name}
            <ChevronDown />
          </button>
        </div>
        <div className="dashboard">
          <section className="hero">
            <div className="tagline">
              <span>
                {pending
                  ? "Đang học"
                  : diag
                    ? "Bài thử"
                    : "Chương " + lastLesson.chapter}
              </span>
              <Clock3 />
              {pending
                ? Math.max(1, Math.min(p.minutes, 2 * (r.ids.length - r.index)))
                : p.plan === 0 || p.reading
                  ? Math.min(
                      1 + 2 * unique(bySkill(lastLesson.id)).slice(0, 4).length,
                      p.minutes,
                    )
                  : rec.minutes}{" "}
              phút
            </div>
            <h2>{heading}</h2>
            <p>
              {pending
                ? "Chương " + lastLesson.chapter + " · " + lastLesson.title
                : p.reading
                  ? "Tiếp tục phần lý thuyết đang đọc."
                  : rec.reason}
            </p>
            <button className="primary" onClick={resume}>
              {studied ? "Tiếp tục học" : diag ? "Làm thử ngay" : "Bắt đầu học"}
              <ArrowRight />
            </button>
            {!!fullSet.length && (!pending || continuingWord) && (
              <div className="word-actions">
                {!continuingWord && (
                  <button className="word-link" onClick={practiceAll}>
                    {fullLabel} <ChevronRight />
                  </button>
                )}
                <button
                  className="word-link shuffle-link"
                  onClick={configureWord}
                >
                  <Shuffle /> Đảo đề
                </button>
              </div>
            )}
          </section>
          <section className="panel plan">
            <div className="row between">
              <h2>
                <Target />
                Kế hoạch học
              </h2>
              <button
                title="Tùy chỉnh"
                aria-label="Tùy chỉnh"
                onClick={() => open("Kế hoạch học")}
              >
                <Settings2 />
              </button>
            </div>
            {plan}
          </section>
          <section className="panel progress">
            <div className="row between">
              <h2>Tiến độ theo chương</h2>
              <small>{completed}/46 mục đã thử</small>
            </div>
            {chapters.map(([id, title], i) => {
              const Icon = chapterIcons[i],
                units = topics.filter((t) => t.chapter === id),
                num = units.filter((t) => tried(t.id)).length;
              return (
                <button
                  key={id}
                  className="chapter"
                  onClick={() => chapterPage(id)}
                >
                  <span className={"square col" + i}>
                    <Icon />
                  </span>
                  <div>
                    <small>Chương {id}</small>
                    <strong>{title}</strong>
                  </div>
                  <div className="bar">
                    <small>
                      {num}/{units.length} mục
                    </small>
                    <progress value={num} max={units.length} />
                  </div>
                  <ChevronRight />
                </button>
              );
            })}
          </section>
          <aside className="stack">
            <section className="panel">
              <h2>
                <RotateCcw />
                Cần ôn lại
              </h2>
              <button
                className="row between line"
                onClick={() => book("Đến hạn")}
              >
                <span>
                  <CalendarDays />
                  Đến hạn hôm nay
                </span>
                <b>{due.length}</b>
              </button>
              <button className="row between line" onClick={() => book("Sai")}>
                <span>
                  <CircleX />
                  Câu trả lời sai
                </span>
                <b>
                  {
                    bank.filter((q) => {
                      const a = p.log.findLast((x) => x.id === q.id);
                      return a && !a.ok && !progress(q.skill).mastered;
                    }).length
                  }
                </b>
              </button>
              <button
                className="row between line"
                onClick={() => book("Đã lưu")}
              >
                <span>
                  <Star />
                  Câu đã lưu
                </span>
                <b>{Object.values(p.stars).filter(Boolean).length}</b>
              </button>
            </section>
            <section className="panel">
              <h2>
                <Lightbulb />
                Dễ nhầm lẫn
              </h2>
              {["2.04", "2.04.amount", "3.07", "4.01", "5.04"]
                .sort((a, b) => +!!progress(b).repeat - +!!progress(a).repeat)
                .slice(0, 3)
                .map((id) => (
                  <button className="pair" key={id} onClick={() => study(id)}>
                    {
                      (
                        {
                          "2.04": "Giá trị và giá trị sử dụng",
                          "2.04.amount": "Năng suất và cường độ",
                          "3.07": "Bất biến và cố định",
                          "4.01": "Syndicate và Trust",
                          "5.04": "Chủ đạo và động lực quan trọng",
                        } as Record<string, string>
                      )[id]
                    }
                    <ChevronRight />
                  </button>
                ))}
            </section>
          </aside>
        </div>
      </>
    );
  }
  const library = (
    <div className="stack">
      <h3>Ngân hàng Word · 11/2024</h3>
      <p>
        {originals.length
          ? "Bộ " +
            fullSet.length +
            " câu theo tài liệu Word gồm " +
            originals.length +
            " câu gốc và " +
            issueCorrections.length +
            " câu hiệu chỉnh."
          : sharedQuestions
            ? "Chưa tải được câu gốc. Hãy kiểm tra kết nối và thử tải lại."
            : "Chọn VKU_KTCT_du_lieu.json để dùng nguyên văn câu Word."}{" "}
        Các đề gốc cần xác nhận được lưu riêng.
        {!sharedQuestions && " Tệp bạn tự chọn chỉ lưu trên trình duyệt này."}
      </p>
      {!!fullSet.length && (
        <div className="row wrap">
          <button className="primary" onClick={practiceAll}>
            {fullLabel} <ArrowRight />
          </button>
          <button className="link" onClick={configureWord}>
            <Shuffle /> Đảo đề
          </button>
        </div>
      )}
      {!sharedQuestions && (
        <Upload
          hash={course.hash}
          label={raw.length ? "Dùng JSON cá nhân" : "Nạp câu gốc Word"}
          onLoad={async (data) => {
            const doc = JSON.parse(new TextDecoder().decode(data));
            await set(course.hash, doc.questions);
            load(doc.questions);
            close();
          }}
        />
      )}
      <h3>Slide chương 2–6</h3>
      {sharedSlides && (
        <small>
          Chọn chương để mở slide ngay tại đây. Bạn có thể nhập số trang trong
          khung xem.
        </small>
      )}
      {chapters.map(([n, title, file, count, hash]) => (
        <div key={n} className="item">
          <b>
            Chương {n} · {title}
          </b>
          <div className="row wrap">
            {!sharedSlides && (
              <Upload
                hash={hash}
                label="Chọn PDF"
                onLoad={async (data) => {
                  await set(hash, data);
                  preview({ chapter: n, page: 1, summary: chapters[n - 2][1] });
                }}
              />
            )}
            <button
              title={file}
              className="link"
              onClick={() =>
                preview({ chapter: n, page: 1, summary: chapters[n - 2][1] })
              }
            >
              <FileText />
              Xem slide · {count} trang
            </button>
          </div>
        </div>
      ))}
    </div>
  );
  function browse() {
    const query = normalize(search.trim()),
      num = Number(query.replace(/^cau\s*/, ""));
    const hits = bank.filter((q) =>
      num
        ? q.number === num
        : normalize(q.stem + " " + Object.values(q.choices).join(" ")).includes(
            query,
          ),
    );
    const values = topics.filter((t) =>
      query
        ? !num &&
          skills
            .filter((s) => s.topic === t.id)
            .some((s) =>
              normalize(
                [s.title, s.tip, s.guide, ...s.items.map((x) => x.label)].join(
                  " ",
                ),
              ).includes(query),
            )
        : t.chapter === chapter,
    );
    return (
      <div className="stack">
        <div className="row between wrap">
          <h1>Theo chương</h1>
          <div className="row wrap">
            {["Tài liệu gốc", "Công thức", "Cần xác nhận"].map((m, i) => (
              <button key={m} className="outline" onClick={() => open(m)}>
                {i === 0 ? <LibraryBig /> : i === 1 ? <ChartPie /> : <Flag />}
                {m}
              </button>
            ))}
          </div>
        </div>
        <label className="search">
          <Search />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              find(e.target.value);
              expand(false);
            }}
            placeholder="Tìm từ khóa hoặc số câu Word…"
          />
        </label>
        <div className="row wrap">
          {chapters.map(([n]) => (
            <button
              key={n}
              className="chip"
              aria-pressed={chapter === n && !query}
              onClick={() => chapterPage(n)}
            >
              Chương {n}
            </button>
          ))}
        </div>
        {!query && <h2>{chapters[chapter - 2][1]}</h2>}
        {values.map((t) => {
          const count = byTopic(t.id).length,
            parts = skills.filter((x) => x.topic === t.id);
          return (
            <section key={t.id} className="panel row between wrap">
              <div className="grow">
                <small>
                  {t.id} ·{" "}
                  {parts.every((s) => progress(s.id).mastered)
                    ? "Đã nắm"
                    : parts.some((s) => progress(s.id).due)
                      ? "Đến hạn"
                      : parts.some((s) => progress(s.id).label === "Cần ôn")
                        ? "Cần ôn"
                        : parts.some(
                              (s) => progress(s.id).label === "Chưa chắc",
                            )
                          ? "Chưa chắc"
                          : tried(t.id)
                            ? "Đang học"
                            : !count
                              ? "Cần thêm câu để kiểm tra"
                              : "Chưa học"}{" "}
                  · {unique(byTopic(t.id)).length} câu khả dụng
                </small>
                <h3>{t.title}</h3>
                {gaps[t.id] && <small>{gaps[t.id]}</small>}
                {parts.length > 1 && (
                  <div className="row wrap">
                    {parts.slice(1).map((part) => (
                      <button
                        key={part.id}
                        className="link tiny"
                        onClick={() => study(part.id)}
                      >
                        {part.title}
                        <ChevronRight />
                      </button>
                    ))}
                  </div>
                )}
                {t.pages.length > 0 && pdf(t.id, t.pages.slice(0, 4))}
                {(t.pages.length > 4 || parts.length > 1) && (
                  <details className="more-pages">
                    <summary>Thêm trang liên quan</summary>
                    {t.pages.length > 4 && pdf(t.id, t.pages.slice(4))}
                    {parts.slice(1).map((part) => (
                      <div key={part.id}>
                        <small>{part.title}</small>
                        {pdf(part.id)}
                      </div>
                    ))}
                  </details>
                )}
              </div>
              <button className="outline" onClick={() => study(t.id)}>
                Học <ArrowRight />
              </button>
            </section>
          );
        })}
        {query && (
          <>
            <h2>{hits.length} câu khả dụng</h2>
            {num > 0 &&
              !sharedQuestions &&
              !raw.length &&
              reviews.some(
                (x) => x.number === num && x.status === "checked",
              ) && (
                <button
                  className="outline"
                  onClick={() => open("Tài liệu gốc")}
                >
                  Nạp JSON để xem nguyên văn câu {num}
                </button>
              )}
            {issues.some((x) => x.number === num) && (
              <button className="outline" onClick={() => open("Cần xác nhận")}>
                Câu gốc cần xác nhận · Xem lý do
              </button>
            )}
            {hits.slice(0, showAll ? undefined : 15).map((q) => (
              <button
                className="panel item"
                key={q.id}
                onClick={() =>
                  launch(
                    unique([
                      q,
                      ...bySkill(q.skill),
                      ...byTopic(skill(q.skill).topic),
                    ]).slice(0, 4),
                  )
                }
              >
                <small>{label(q)}</small>
                <strong>{q.stem}</strong>
              </button>
            ))}
            {hits.length > 15 && !showAll && (
              <button onClick={() => expand(true)}>Xem tất cả</button>
            )}
          </>
        )}
      </div>
    );
  }
  function label(q: Q) {
    return (
      q.origin +
      (q.number ? " · Câu " + q.number : "") +
      (q.ref ? " · " + q.ref : "")
    );
  }
  function learn() {
    const s = lesson,
      qs = unique(bySkill(s.id)),
      next = skills[skills.indexOf(s) + 1];
    const ordered = qs.sort(
      (a, b) =>
        +p.log.some((x) => x.group === a.group) -
        +p.log.some((x) => x.group === b.group),
    );
    const list =
      s.id === "2.04"
        ? unique([ordered[0], ...bySkill("2.04.relation"), ...ordered]).slice(
            0,
            4,
          )
        : ordered.slice(0, p.minutes === 5 ? 2 : 4);
    const run = () => launch(list, "Học nhanh", 0, false, s.id);
    return (
      <div className="narrow stack">
        <div className="row between">
          <button onClick={() => chapterPage(s.chapter)}>
            <ChevronLeft />
            Chương {s.chapter}
          </button>
          {!!list.length && (
            <button className="link" onClick={run}>
              Thử làm ngay <ArrowRight />
            </button>
          )}
        </div>
        <section className="panel stack">
          <small>
            {s.topic} · {s.title} · Đọc 1 phút · {progress(s.id).label}
          </small>
          <h1>{s.guide}</h1>
          <p>{s.tip}</p>
          {s.id === "4.01" && (
            <table>
              <thead>
                <tr>
                  <th>Hình thức</th>
                  <th>Sản xuất</th>
                  <th>Mua bán</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Cartel",
                    "Tự chủ theo thỏa thuận",
                    "Tự chủ theo thỏa thuận",
                  ],
                  ["Syndicate", "Tự chủ", "Ban chung"],
                  ["Trust", "Ban chung", "Ban chung"],
                  ["Consortium", "Liên kết dọc", "Tùy đơn vị thành viên"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((a, i) => (
                      <td key={i}>{a}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {s.items.map((it, i) => (
            <div key={i} className="callout">
              <h3>{it.label}</h3>
              <p>{it.reason}</p>
              {!it.example.endsWith("?") && <small>Ví dụ · {it.example}</small>}
            </div>
          ))}
          {s.topic === "2.04" && (
            <div className="row wrap">
              {skills
                .filter((x) => x.topic === s.topic)
                .map((x) => (
                  <button
                    key={x.id}
                    className="chip"
                    aria-pressed={s.id === x.id}
                    onClick={() => study(x.id)}
                  >
                    {x.title}
                  </button>
                ))}
            </div>
          )}
          {gaps[s.topic] && <p className="warn">{gaps[s.topic]}</p>}
          {pdf(s.id)}
          {s.id === "3.12" && pdf("2.09", [55], s.tip)}
          <details>
            <summary>Tự kiểm tra bằng lời của bạn</summary>
            <p>{s.guide}</p>
            <textarea
              aria-label="Câu trả lời mở"
              placeholder="Gõ câu trả lời để tự đối chiếu…"
              value={p.notes[s.id] || ""}
              onChange={(e) =>
                patch({ notes: { ...p.notes, [s.id]: e.target.value } })
              }
            />
            <small>Tự đối chiếu với bài đọc. Phần này không tính điểm.</small>
          </details>
          {list.length > 0 && (
            <button className="primary" onClick={run}>
              Luyện {list.length} câu <ArrowRight />
            </button>
          )}
          {next && (
            <button onClick={() => study(next.id)}>
              Tiếp theo · {next.title} <ChevronRight />
            </button>
          )}
        </section>
      </div>
    );
  }
  function setup(test: boolean) {
    const eligible = bank.filter(
      (q) =>
        cs.includes(skill(q.skill).chapter) &&
        (!word || q.origin === "Câu gốc Word") &&
        (!calc || test || q.steps),
    );
    const items = !test && word ? eligible : unique(eligible);
    return (
      <div className="narrow stack">
        <h1>{test ? "Thi thử" : "Luyện tập"}</h1>
        {!test && !!fullSet.length && (
          <section className="callout stack">
            <div>
              <b>Trọn bộ {fullSet.length} câu theo tài liệu Word</b>
              <p>
                {originals.length} câu gốc và {issueCorrections.length} câu hiệu
                chỉnh.
              </p>
              <small>
                {continuingWord
                  ? Object.values(r.answers).filter((a) => a.choice).length
                  : fullSet.filter((q) => p.log.some((a) => a.id === q.id))
                      .length}
                /{fullSet.length} câu đã trả lời{" "}
                {continuingWord ? "trong lượt này" : "qua các lượt luyện"}
              </small>
            </div>
            {!continuingWord && wordOptions}
            <div className="row wrap">
              <button className="primary" onClick={practiceAll}>
                {fullLabel} <ArrowRight />
              </button>
              {continuingWord && (
                <button className="link" onClick={configureWord}>
                  <Shuffle />
                  Đảo đề cho lượt mới
                </button>
              )}
              <button className="link" onClick={practiceOriginals}>
                Luyện riêng {originals.length} câu gốc <ArrowRight />
              </button>
            </div>
          </section>
        )}
        {!test && (
          <section className="callout row between wrap">
            <div>
              <b>Câu hiệu chỉnh</b>
              <p>
                {
                  issueCorrections.filter((q) =>
                    p.log.some((a) => a.id === q.id),
                  ).length
                }
                /{issueCorrections.length} câu đã trả lời từ nhóm đề gốc cần xác
                nhận
              </p>
            </div>
            <div className="row wrap">
              {practiceCorrections}
              <button className="link" onClick={() => launch(corrections)}>
                Luyện cả {corrections.length} câu hiệu chỉnh <ArrowRight />
              </button>
            </div>
          </section>
        )}
        <section className="panel stack">
          <p>
            {test
              ? "Tự tạo đề theo nhu cầu. Đồng hồ vẫn chạy khi bạn rời trang. Chỉ xem lời giải sau khi nộp."
              : "Chọn đáp án để xem giải thích ngay. Bạn có thể dừng và quay lại bất cứ lúc nào."}
          </p>
          <h3>Chọn chương</h3>
          <div className="row wrap">
            {chapters.map(([c]) => (
              <button
                key={c}
                className="chip"
                aria-pressed={cs.includes(c)}
                onClick={() =>
                  check(cs.includes(c) ? cs.filter((n) => n !== c) : [...cs, c])
                }
              >
                Chương {c}
              </button>
            ))}
          </div>
          <label>
            <input
              type="checkbox"
              checked={word}
              onChange={(e) => only(e.target.checked)}
            />{" "}
            Chỉ câu gốc Word
          </label>
          {word && !sharedQuestions && !raw.length && (
            <button className="outline" onClick={() => open("Tài liệu gốc")}>
              Nạp VKU_KTCT_du_lieu.json
            </button>
          )}
          {!test && (
            <>
              <label>
                <input
                  type="checkbox"
                  checked={mix}
                  onChange={(e) => randomize(e.target.checked)}
                />
                <Shuffle /> Đảo thứ tự phương án
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={calc}
                  onChange={(e) => math(e.target.checked)}
                />{" "}
                Chỉ bài tính
              </label>
            </>
          )}
          <div className="row wrap">
            <label>
              Số câu
              <input
                type="number"
                min="1"
                value={limit || ""}
                onChange={(e) => size(Math.floor(+e.target.value))}
              />
            </label>
            {test && (
              <label>
                Thời lượng (phút)
                <input
                  type="number"
                  min="1"
                  max="240"
                  value={duration || ""}
                  onChange={(e) => time(+e.target.value)}
                />
              </label>
            )}
          </div>
          <small>
            {items.length} câu khả dụng
            {test || !word ? " sau khi loại trùng" : " theo số gốc Word"}.{" "}
            {limit > items.length && "Hãy giảm số câu hoặc chọn thêm chương."}{" "}
            Đề tự luyện của sinh viên, không phải đề chính thức VKU.
          </small>
          <button
            className="primary"
            disabled={
              !limit ||
              limit < 1 ||
              limit > items.length ||
              (test &&
                (!Number.isInteger(duration) || duration < 1 || duration > 240))
            }
            onClick={() =>
              launch(
                (test || !word
                  ? unique(shuffle(eligible))
                  : shuffle(items)
                ).slice(0, limit),
                test ? "Thi thử" : "Luyện tập",
                test ? duration : 0,
                word,
                undefined,
                !test && calc,
              )
            }
          >
            Bắt đầu {test ? "thi thử" : "luyện tập"} <ArrowRight />
          </button>
        </section>
      </div>
    );
  }
  const star = (id: string) => (
    <button
      aria-label="Đánh dấu sao"
      aria-pressed={!!p.stars[id]}
      onClick={() => patch({ stars: { ...p.stars, [id]: !p.stars[id] } })}
    >
      <Star fill={p.stars[id] ? "#ffbd57" : "none"} />
    </button>
  );
  function feedback(q: Q, ans: Answer, order: string[], editable = false) {
    const s = skill(q.skill),
      correct = q.answer === ans.choice;
    const showLetter = (k: string) => letters[order.indexOf(k)];
    const why = ans.choice && q.why[ans.choice];
    const issue =
      q.origin === "Bản hiệu chỉnh" &&
      issues.find((o) => o.number === q.number);
    return (
      <section className="panel stack feedback" aria-live="polite">
        <h2 className={correct ? "yes" : "no"}>
          {correct ? <CircleCheck /> : <CircleX />}
          {correct
            ? "Chính xác!"
            : ans.choice === "?"
              ? "Cùng tìm hiểu nhé"
              : !ans.choice
                ? "Đã bỏ qua"
                : "Chưa đúng"}
        </h2>
        <strong>
          {why && "Bạn chọn " + showLetter(ans.choice!) + ". "}Đáp án tham khảo
          là {showLetter(q.answer)} — {q.choices[q.answer]}
        </strong>
        <p>{q.why[q.answer]}</p>
        {!correct && why && (
          <p>
            Phương án {showLetter(ans.choice!)} · {why}
          </p>
        )}
        {q.steps && (
          <ol>
            {q.steps.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ol>
        )}
        <div className="callout">
          <b>Mẹo phân biệt</b>
          <p>{s.tip}</p>
          {progress(q.skill).repeat &&
            s.items.map((it) => (
              <p key={it.label}>
                <b>{it.label}</b> · {it.example}
              </p>
            ))}
        </div>
        {correct && editable && (
          <button
            className="outline"
            aria-pressed={!!ans.guess}
            disabled={!!ans.guess}
            onClick={() =>
              update((prev) => ({
                ...prev,
                log: prev.log.map((a) =>
                  a.run === r!.id && a.id === q.id ? { ...a, guess: true } : a,
                ),
                run: {
                  ...prev.run!,
                  answers: {
                    ...prev.run!.answers,
                    [q.id]: { ...ans, guess: true },
                  },
                },
              }))
            }
          >
            {ans.guess ? "Đã ghi nhận chưa chắc" : "Đúng nhưng chưa chắc"}
          </button>
        )}
        {(ans.help || ans.guess) && (
          <small>
            {ans.help ? "Đã dùng hỗ trợ. " : ""}Ôn lại vào ngày mai.
          </small>
        )}
        <details>
          <summary>Giải thích các phương án khác</summary>
          {order
            .filter((k) => k !== q.answer)
            .map((k) => (
              <p key={k}>
                {showLetter(k)} · {q.why[k]}
              </p>
            ))}
        </details>
        {issue && (
          <details>
            <summary>Vì sao cần sửa câu gốc {issue.number}?</summary>
            <p>{issue.reason}</p>
          </details>
        )}
        {evidence(q)}
        <small>
          Đã đối chiếu tài liệu · {course.version} · So sánh từng lựa chọn với
          slide và Word. Đáp án tham khảo do sinh viên tự học, chưa được giảng
          viên duyệt.
        </small>
        <button onClick={() => open("Báo lỗi nội dung")}>
          <Flag />
          Báo lỗi nội dung
        </button>
      </section>
    );
  }
  function quiz(run: Run) {
    const { index, ids, orders, answers, done, review } = run;
    const q = lookup(ids[index]);
    if (!q || ids.some((id) => !lookup(id)))
      return sharedQuestions ? (
        <p>Phiên học đang thiếu dữ liệu câu hỏi. Hãy thử tải lại trang.</p>
      ) : (
        <button onClick={() => open("Tài liệu gốc")}>
          Nạp lại tệp JSON của phiên học
        </button>
      );
    const ans = answers[q.id] || {},
      order = orders[q.id],
      s = skill(q.skill);
    const answered = !!ans.choice,
      graded = !!done || (!exam && answered),
      left = Math.max(0, Math.ceil(((run.deadline || 0) - now) / 1000));
    const respond = (a: Partial<Answer>) =>
      setRun({ answers: { ...answers, [q.id]: { ...ans, ...a } } });
    const jump = (i: number) => {
      setRun({ index: i, start: Date.now() });
      close();
    };
    const submit = () => {
      update((prev) => finish(prev, bank));
      close();
    };
    const doneCount = ids.filter((id) => answers[id]?.choice).length;
    const hints = q.steps?.slice(0, -1) ?? [s.guide, s.tip];
    const missed = p.log.filter((a) => a.run === run.id),
      first = missed.filter((a) => !a.retry),
      again = missed.filter((a) => a.retry),
      unsure = missed.filter((a) => a.ok && !independent(a)),
      weak = missed.find((a) => !independent(a));
    const corrected = missed.filter(
      (a) =>
        independent(a) &&
        p.log.some((x) => x.skill === a.skill && !x.ok && x.when < a.when),
    );
    const ordered = run.mode === "Luyện theo Word";
    const mixedQuestions = !!run.wordShuffle?.questions;
    const grid = (
      <div className="row wrap">
        {ids.map((id, i) => (
          <button
            key={id}
            className={"chip " + (answers[id]?.choice ? "filled" : "")}
            aria-pressed={index === i}
            onClick={() => jump(i)}
          >
            {ordered && !mixedQuestions ? lookup(id).number : i + 1}
            {answers[id]?.mark && " ⚑"}
            {done &&
              answers[id]?.choice &&
              (answers[id].choice === lookup(id).answer ? " ✓" : " ×")}
          </button>
        ))}
      </div>
    );
    if (done && !review)
      return (
        <div className="narrow stack">
          <h1>Kết quả {run.mode.toLowerCase()}</h1>
          <section className="panel stack">
            <h2>
              {missed.filter((a) => a.ok).length}/{missed.length} đúng trong số
              đã trả lời
            </h2>
            <p>
              Lần đầu đúng {first.filter((a) => a.ok).length}/{first.length} ·
              Làm lại đúng {again.filter((a) => a.ok).length}/{again.length} ·
              Còn phân vân {unsure.length} · Bỏ qua {ids.length - missed.length}
            </p>
            {corrected.length > 0 && (
              <p>
                Đã trả lời đúng sau lần sai ·{" "}
                {[...new Set(corrected.map((a) => skill(a.skill).title))].join(
                  ", ",
                )}
              </p>
            )}
            {run.mode === "Khảo sát" && (
              <small>Đây chỉ là gợi ý ban đầu dựa trên một số câu ngắn.</small>
            )}
            <p>
              {weak
                ? "Nên xem lại phần bạn chưa chắc hoặc vừa làm sai."
                : "Học tiếp theo lịch ôn và các mục chưa thử."}
            </p>
            <button
              className="primary"
              onClick={() => {
                patch({ run: undefined });
                study(weak?.skill ?? rec.s.id);
              }}
            >
              Học tiếp · {skill(weak?.skill ?? rec.s.id).title}
              <ArrowRight />
            </button>
            <button
              className="outline"
              onClick={() => setRun({ review: true, index: 0 })}
            >
              Xem lại bài và lời giải
            </button>
            {ordered && (
              <button className="outline" onClick={configureWord}>
                <Shuffle /> Luyện lại {ids.length} câu
              </button>
            )}
            <button onClick={() => go(nav[0])}>Về Hôm nay</button>
          </section>
        </div>
      );
    return (
      <div className="narrow stack">
        <div className="row between wrap">
          <b>
            {mixedQuestions
              ? "Đề đã đảo"
              : run.wordShuffle?.answers
                ? "Đảo đáp án"
                : run.mode}{" "}
            · Câu {index + 1}/{ids.length}
          </b>
          {locked ? (
            <>
              <b role="timer">
                <Clock3 />
                {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
              </b>
              <button
                className="outline"
                onClick={() => open("Xem lại trước khi nộp")}
              >
                Xem lại và nộp
              </button>
            </>
          ) : done ? (
            <button onClick={() => setRun({ review: false })}>Kết quả</button>
          ) : (
            <button onClick={() => go(nav[0])}>
              <X />
              Tạm nghỉ
            </button>
          )}
        </div>
        <progress max={ids.length} value={doneCount} />
        {ordered && (
          <div className="row between wrap">
            <b>Câu {q.number} trong Word</b>
            <button className="link tiny" onClick={() => open("Danh sách câu")}>
              Danh sách câu
            </button>
          </div>
        )}
        {ordered && modal === "Danh sách câu" && (
          <Dialog title={modal} close={close}>
            <p>
              {mixedQuestions
                ? "Chọn vị trí trong lượt đã đảo. Số câu gốc trong Word hiển thị trên từng câu."
                : "Chọn số câu trong Word để chuyển đến câu đó. Tài liệu chuyển từ câu 106 sang 111, không có câu 107–110."}
            </p>
            {grid}
          </Dialog>
        )}
        {review && !ordered && grid}
        <section className="panel stack">
          <div className="row between">
            <small>
              Chương {s.chapter} · {locked ? "Mục " + s.topic : s.title}
              <br />
              {ordered ? q.origin : label(q)}
            </small>
            <div className="row">
              {locked ? (
                <button
                  aria-pressed={!!ans.mark}
                  onClick={() => respond({ mark: !ans.mark })}
                >
                  <Flag fill={ans.mark ? "orange" : "none"} />
                  Đánh dấu
                </button>
              ) : (
                <>
                  {star(q.id)}
                  <button aria-label="Ghi chú" onClick={() => toggle(!note)}>
                    <PenLine />
                  </button>
                </>
              )}
            </div>
          </div>
          {note && !locked && (
            <textarea
              placeholder="Ghi chú riêng…"
              value={p.notes[q.id] || ""}
              onChange={(e) =>
                patch({ notes: { ...p.notes, [q.id]: e.target.value } })
              }
            />
          )}
          {q.context && <div className="callout">{q.context}</div>}
          {q.origin === "Câu gốc Word" &&
            q.number &&
            contextNotes[q.number] && (
              <small>Quy ước khi giải · {contextNotes[q.number]}</small>
            )}
          <h2>{q.stem}</h2>
          {!graded && !exam && progress(s.id).repeat && (
            <div className="callout">
              <b>Cùng xem lại ví dụ</b>
              <p>{s.guide}</p>
              {ans.help ? (
                s.items.map((x) => (
                  <p key={x.label}>
                    {x.label} · {x.reason}
                  </p>
                ))
              ) : (
                <button
                  className="link"
                  onClick={() => respond({ help: true })}
                >
                  Xem bảng phân biệt
                </button>
              )}
            </div>
          )}
          {!graded && !exam && (
            <label>
              <input
                type="checkbox"
                checked={!!ans.guess}
                onChange={(e) => respond({ guess: e.target.checked })}
              />{" "}
              Mình đang đoán
            </label>
          )}
          <div className="options">
            {order.map((k, i) => {
              const selected = ans.choice === k,
                ok = graded && q.answer === k,
                wrong = graded && selected && !ok;
              return (
                <button
                  key={k}
                  aria-pressed={selected}
                  disabled={graded}
                  className={ok ? "right" : wrong ? "wrong" : ""}
                  onClick={() => update((prev) => choose(prev, q, k, bank))}
                >
                  <span>{letters[i]}</span>
                  {q.choices[k]}
                  {ok && (
                    <b>
                      <Check /> Đúng
                    </b>
                  )}
                  {wrong && (
                    <b>
                      <X /> Sai
                    </b>
                  )}
                </button>
              );
            })}
          </div>
          {!graded && !exam && (
            <>
              <div className="row between wrap">
                <button
                  onClick={() => update((prev) => choose(prev, q, "?", bank))}
                >
                  <CircleHelp />
                  Mình chưa biết
                </button>
                <button
                  disabled={ans.hints === hints.length}
                  onClick={() =>
                    respond({ help: true, hints: (ans.hints || 0) + 1 })
                  }
                >
                  <Lightbulb />
                  Gợi ý {ans.hints || 0}/{hints.length}
                </button>
                <button
                  onClick={() => {
                    respond({ help: true });
                    preview({
                      chapter: s.chapter,
                      page: q.pages[0],
                      summary: s.tip,
                    });
                  }}
                >
                  <FileText />
                  Xem slide
                </button>
              </div>
              {hints.slice(0, ans.hints || 0).map((h, i) => (
                <small key={i}>
                  {i + 1}. {h}
                </small>
              ))}
            </>
          )}
        </section>
        {graded && feedback(q, ans, order, !done)}
        {graded &&
          !done &&
          ans.choice !== q.answer &&
          ids.slice(index + 1).some((id) => lookup(id).skill === q.skill) && (
            <small>
              Trong phiên này bạn sẽ thử phân biệt bằng một tình huống khác.
            </small>
          )}
        <div className="row between wrap">
          {ordered && !review && index > 0 && (
            <button onClick={() => jump(index - 1)}>
              <ChevronLeft />
              Câu trước
            </button>
          )}
          {exam || review ? (
            <button disabled={!index} onClick={() => jump(index - 1)}>
              <ChevronLeft />
              Câu trước
            </button>
          ) : (
            <button onClick={submit}>Kết thúc sớm</button>
          )}
          {index < ids.length - 1 ? (
            <button className="primary" onClick={() => jump(index + 1)}>
              {graded || exam ? "Câu tiếp theo" : "Bỏ qua"} <ArrowRight />
            </button>
          ) : (
            <button
              className="primary"
              onClick={() =>
                locked
                  ? open("Xem lại trước khi nộp")
                  : done
                    ? setRun({ review: false })
                    : submit()
              }
            >
              {locked ? "Xem lại và nộp" : "Xem kết quả"}
            </button>
          )}
        </div>
        {modal === "Xem lại trước khi nộp" && (
          <Dialog title={modal} close={close}>
            <p>
              Đã trả lời {doneCount}/{ids.length} · Còn trống{" "}
              {ids.length - doneCount} · ⚑ Đã đánh dấu
            </p>
            {grid}
            <button className="primary" onClick={submit}>
              Nộp bài
            </button>
          </Dialog>
        )}
        {modal === "Báo lỗi nội dung" && (
          <Dialog title={modal} close={close}>
            <p>
              {label(q)} · Báo lỗi được lưu trong Sổ ôn, có thể xuất để gửi
              người dạy.
            </p>
            <textarea
              aria-label="Mô tả lỗi"
              value={p.errors[q.id] || ""}
              onChange={(e) =>
                patch({ errors: { ...p.errors, [q.id]: e.target.value } })
              }
            />
            <button className="primary" onClick={close}>
              Lưu báo lỗi
            </button>
          </Dialog>
        )}
      </div>
    );
  }
  function notebook() {
    const qs = bank.filter((q) => {
      const a = p.log.findLast((x) => x.id === q.id),
        st = progress(q.skill);
      return [
        a && !independent(a) && !st.mastered,
        a && !a.ok && !st.mastered,
        a?.ok && a.guess,
        p.stars[q.id],
        st.due && st.last?.id === q.id,
        st.fixed && a,
        p.notes[q.id],
        p.errors[q.id],
      ][filters.indexOf(filter)];
    });
    return (
      <div className="stack">
        <h1>Sổ ôn</h1>
        <div className="row wrap">
          {filters.map((f) => (
            <button
              className="chip"
              aria-pressed={f === filter}
              key={f}
              onClick={() => filterBy(f)}
            >
              {f}
            </button>
          ))}
        </div>
        {filter === "Báo lỗi" && (
          <button
            className="outline"
            onClick={() => download(p.errors, "bao-loi")}
          >
            Xuất báo lỗi
          </button>
        )}
        {!qs.length && (
          <section className="panel stack">
            <h2>Chưa có câu trong mục này</h2>
            <p>
              Khi luyện tập, hãy đánh dấu sao hoặc ghi chú để dễ tìm lại câu
              hỏi.
            </p>
            <button className="outline" onClick={() => go(nav[2])}>
              Đến luyện tập
            </button>
          </section>
        )}
        {qs.map((q) => {
          const a = p.log.findLast((x) => x.id === q.id),
            st = progress(q.skill),
            others = unique(
              bySkill(q.skill).filter((x) => x.group !== q.group),
            );
          return (
            <section className="panel stack" key={q.id}>
              <div className="row between">
                <small>
                  {label(q)} · {st.label}
                  {a && " · Hẹn " + st.next}
                </small>
                {star(q.id)}
              </div>
              <h3>{q.stem}</h3>
              {a && (
                <p>
                  {a.ok ? "Đúng" : "Sai"}
                  {a.guess ? " · Chưa chắc" : ""}
                  {a.help ? " · Có hỗ trợ" : ""} · Lần gần nhất chọn{" "}
                  {q.choices[a.choice!] || "Mình chưa biết"}.{" "}
                  {q.why[a.choice!] || q.why[q.answer]}
                </p>
              )}
              {p.notes[q.id] && <p>Ghi chú · {p.notes[q.id]}</p>}
              {p.errors[q.id] && <p>Báo lỗi · {p.errors[q.id]}</p>}
              {evidence(q)}
              {others.length ? (
                <button
                  className="outline"
                  onClick={() => launch([...others.slice(0, 3), q], "Ôn lại")}
                >
                  Luyện câu tương tự <ArrowRight />
                </button>
              ) : (
                <small>Cần thêm câu để kiểm tra</small>
              )}
              <button onClick={() => launch([q], "Ôn lại")}>
                Làm lại câu này
              </button>
            </section>
          );
        })}
      </div>
    );
  }
  function account() {
    return (
      <>
        <h3>Hồ sơ học tập</h3>
        <div className="row wrap">
          {profileList.map((n) => (
            <button
              className="chip"
              aria-pressed={n === name}
              key={n}
              onClick={() => change(n)}
            >
              {n}
            </button>
          ))}
        </div>
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault();
            if (newName.trim()) change(newName.trim());
          }}
        >
          <input
            placeholder="Tên hồ sơ mới"
            aria-label="Tên hồ sơ mới"
            maxLength={30}
            value={newName}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="outline">Thêm</button>
        </form>
        <p>
          Tiến độ riêng cho từng hồ sơ, chỉ lưu trên trình duyệt này. Các tệp
          học liệu được dùng chung trên máy.
        </p>
        <button
          className="outline"
          onClick={() =>
            download({ course: course.id, version: 1, data: p }, "vku-tien-do")
          }
        >
          Xuất tiến độ
        </button>
        <label>
          Nhập tiến độ
          <input
            type="file"
            accept=".json"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              try {
                const {
                  course: id,
                  version,
                  data: d,
                } = JSON.parse(await f.text()) as {
                  course: string;
                  version: number;
                  data: Profile;
                };
                if (
                  id !== course.id ||
                  version !== 1 ||
                  !Array.isArray(d.log) ||
                  !d.log.every((a) => lookup(a.id) && skill(a.skill)) ||
                  !d.notes ||
                  !d.stars ||
                  !d.errors ||
                  ![5, 15, 30].includes(d.minutes) ||
                  (d.reading && !skill(d.reading)) ||
                  (d.run &&
                    (!d.run.ids[d.run.index] ||
                      !d.run.answers ||
                      !d.run.ids.every(
                        (x) => lookup(x) && Array.isArray(d.run?.orders[x]),
                      )))
                )
                  throw Error();
                if (confirm("Thay tiến độ hiện tại bằng bản sao này?")) {
                  update(d);
                  select(d.reading || "2.01");
                  show(d.run && !d.run.done ? "quiz" : nav[0]);
                  close();
                }
              } catch {
                alert(
                  sharedQuestions
                    ? "Dữ liệu tiến độ không hợp lệ."
                    : "Dữ liệu không hợp lệ hoặc thiếu tệp JSON câu gốc.",
                );
              }
            }}
          />
        </label>
        <button
          className="no"
          onClick={() => {
            if (
              confirm("Xóa lịch sử, ghi chú và phiên học của " + name + "?")
            ) {
              update(blank());
              go(nav[0]);
            }
          }}
        >
          Xóa tiến độ hồ sơ này
        </button>
      </>
    );
  }
  const remaining = issues.filter(
    (x) => x.number === Number(normalize(search).replace(/^cau\s*/, "")),
  );
  const tab = nav.indexOf(view);
  return (
    <>
      <header>
        <div className="top">
          <button className="brand" onClick={() => go(nav[0])}>
            <img src="/vku.png" alt="VKU" width="270" height="146" />
            Study
          </button>
          <nav>
            {nav.map((t, i) => {
              const Icon = navIcons[i];
              return (
                <button
                  className={tab === i ? "active" : ""}
                  key={t}
                  disabled={locked}
                  onClick={() => {
                    if (i === 1) find("");
                    go(t);
                  }}
                >
                  <Icon />
                  {t}
                </button>
              );
            })}
          </nav>
          <button
            aria-label="Hồ sơ"
            className="profile"
            disabled={locked}
            onClick={() => open("Hồ sơ và dữ liệu")}
          >
            <span>
              {name
                .split(" ")
                .map((s) => s[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)}
            </span>
            <ChevronDown />
          </button>
        </div>
      </header>
      <main>
        {error && <p role="alert">{error}</p>}
        {sharedQuestions && !raw.length && (
          <div className="warn">
            Chưa tải được câu gốc. Bạn vẫn có thể làm câu bổ sung.{" "}
            <button
              className="link"
              onClick={() =>
                readBank()
                  .then((data) => {
                    load(data);
                    alertMsg("");
                  })
                  .catch(() =>
                    alertMsg(
                      "Không tải được ngân hàng Word. Hãy kiểm tra kết nối.",
                    ),
                  )
              }
            >
              Thử tải lại
            </button>
          </div>
        )}
        {view === "Hôm nay"
          ? home()
          : view === "Theo chương"
            ? browse()
            : view === "lesson"
              ? learn()
              : view === "quiz" && r
                ? quiz(r)
                : view === "Sổ ôn"
                  ? notebook()
                  : setup(view === "Thi thử")}
      </main>
      <footer>
        VKU Study · Dự án tự học của sinh viên, độc lập với nhà trường.
        <br />
        Tiến độ chỉ lưu trên trình duyệt này.
      </footer>
      {modal === shuffleTitle && (
        <Dialog title={modal} close={close}>
          <p>
            Chọn cách luyện cho lượt mới. Bỏ chọn cả hai để giữ thứ tự trong
            Word.
          </p>
          {wordOptions}
          <small>
            Tùy chọn được lưu theo hồ sơ. Mỗi lượt mới sẽ đảo lại các phần bạn
            đã chọn.
          </small>
          <button className="primary" onClick={newWordRun}>
            Bắt đầu lượt mới <ArrowRight />
          </button>
        </Dialog>
      )}
      {modal === "Kế hoạch học" && (
        <Dialog title={modal} close={close}>
          {plan}
        </Dialog>
      )}
      {modal === "Chọn môn học" && (
        <Dialog title={modal} close={close}>
          <button
            className="outline"
            onClick={() => {
              localStorage.setItem("subject", course.id);
              resume();
            }}
          >
            <BookOpenCheck />
            {course.name}
            <Check />
          </button>
          <button disabled>
            <Scale />
            Pháp luật đại cương · Sắp có
          </button>
        </Dialog>
      )}
      {modal === "Hồ sơ và dữ liệu" && (
        <Dialog title={modal} close={close}>
          {account()}
        </Dialog>
      )}
      {modal === "Tài liệu gốc" && (
        <Dialog title={modal} close={close}>
          {library}
        </Dialog>
      )}
      {modal === "Công thức" && (
        <Dialog title={modal} close={close}>
          <h3>Lưu thông tiền tệ</h3>
          <div className="callout">
            M = P × Q / V
            <p>
              V là số vòng quay tiền. Khi có thanh toán trả sau, trừ bán chịu và
              phần bù trừ, cộng các khoản đến hạn trước khi chia cho V.
            </p>
            {pdf("2.09", [51, 52, 53], "M = [PQ − (G₁ + G₂) + G₃] / V")}
          </div>
          <h3>Giá trị và tư bản</h3>
          <p>
            Chương 3 · Word đoạn 65–93. Quy ước c là phần giá trị tư liệu đã
            chuyển vào sản phẩm khi tính W.
          </p>
          {[
            "k = c + v",
            "W = c + v + m",
            "Giá trị mới = v + m",
            "m′ = (m/v) × 100%",
            "M = (m′ dạng thập phân) × V",
            "p′ = (p/k) × 100%",
          ].map((f, i) => (
            <div className="callout" key={f}>
              <b>{f}</b>
              {pdf("3.09", [[50], [49], [49], [30, 38], [31], [55]][i], f)}
            </div>
          ))}
          <p>
            V là tổng tư bản khả biến. Với m′ = 300%, dùng 3 × V. Theo trang 19
            và 38, lấy thời gian thặng dư chia thời gian tất yếu. Trang 30 in
            ngược tỷ số này.
          </p>
        </Dialog>
      )}
      {modal === "Cần xác nhận" && (
        <Dialog title={modal} close={close}>
          <p>
            {issues.length} câu gốc được tách khỏi chấm điểm và lịch ôn. Mỗi câu
            đã có một bản hiệu chỉnh để luyện tập.
          </p>
          {practiceCorrections}
          {[...remaining, ...issues.filter((x) => !remaining.includes(x))].map(
            (o) => {
              const orig = raw.find((x) => x.number === o.number);
              const corrected = issueCorrections.find(
                (q) => q.number === o.number,
              );
              return (
                <div key={o.number} className="item">
                  <b>Câu {o.number}</b>
                  {orig && (
                    <details>
                      <summary>{orig.stem}</summary>
                      {orig.context}
                      {Object.entries(orig.choices).map(([k, v]) => (
                        <p key={k}>
                          {k}. {v}
                        </p>
                      ))}
                    </details>
                  )}
                  <p>{o.reason}</p>
                  {references[o.number] && (
                    <a
                      className="link"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={references[o.number][1]}
                    >
                      {references[o.number][0]}
                    </a>
                  )}
                  {pdf(o.skill, o.pages, o.reason)}
                  {corrected && (
                    <button
                      className="outline"
                      onClick={() => launch([corrected])}
                    >
                      Làm câu {o.number} đã sửa <ArrowRight />
                    </button>
                  )}
                </div>
              );
            },
          )}
        </Dialog>
      )}
      {source && (
        <Reader
          source={source}
          close={() => {
            preview(undefined);
            const url = new URL(location.href);
            if (url.searchParams.has("slide")) {
              url.searchParams.delete("slide");
              history.replaceState(history.state, "", url);
            }
          }}
        />
      )}
    </>
  );
}
readBank()
  .catch(() => [])
  .then((data) =>
    createRoot(document.getElementById("root")!).render(
      <App initial={data || []} />,
    ),
  );
