import { writeFileSync } from "node:fs";
import { topics, gaps, skills, chapters } from "../src/course";
import {
  reviews,
  issues,
  issueCorrections,
  base,
  duplicates,
  references,
  contextNotes,
  crossRefs,
} from "../src/review";
import { unique } from "../src/engine";
const count = reviews.length - issues.length;
const edit = base.filter((q) => q.origin === "Bản hiệu chỉnh").length;
const list = (arr: (string | number)[]) => arr.join(", ") || "—";
const lines = [
  "# Độ phủ Kinh tế chính trị Mác – Lênin",
  "",
  "Đề cương Word tháng 11/2024 có 46 mục. Mã là thứ tự trong Word. Trang PDF đếm từ bìa. Đây là tài liệu tự học, không có bảng đáp án chính thức đi kèm.",
  "",
  "## Kiểm kê",
  "",
  "- " +
    chapters
      .map(([n, , , pages]) => "C" + n + " có " + pages + " trang")
      .join(", ") +
    ".",
  "- 156 câu Word từ 1 đến 106 và 111 đến 160. Không thêm 107–110. Đầu vào có 133 unreviewed, 16 suggested và 7 needs_review.",
  "- Sau rà soát có " +
    count +
    " checked, " +
    issues.length +
    " needs_review, 0 suggested và 0 unreviewed. So sánh đáp án dự kiến với từng lựa chọn, đối chiếu slide và phần tóm tắt Word. Các lý do cụ thể nằm trong src/review.ts. Trang dẫn là trang liên quan, một số định nghĩa được bổ sung từ đoạn Word ghi trong lời giải.",
  "- Phần biên soạn có " +
    edit +
    " bản hiệu chỉnh và " +
    (base.length - edit) +
    " câu bổ sung. Tổng " +
    base.length +
    " bản ghi đã đối chiếu, " +
    unique(base).length +
    " nhóm dùng trong cùng một đề. Các tình huống bổ sung lấy căn cứ từ những trang của kỹ năng. Đề thi loại biến thể cùng nhóm, kể cả câu Word tương ứng.",
  "- Bộ 156 câu dùng 135 câu gốc và 21 bản hiệu chỉnh thay đúng vị trí của đề có lỗi. Mặc định, thứ tự chuyển từ câu 106 sang 111 như trong Word và kết thúc ở số 160. Có thể đảo câu hỏi và đáp án độc lập. Mỗi số xuất hiện đúng một lần.",
  "- Có thể luyện riêng cả " +
    count +
    " câu gốc theo thứ tự Word. Đề thi chỉ lấy tối đa " +
    new Set(reviews.filter((r) => r.status === "checked").map((r) => r.group))
      .size +
    " nhóm Word để tránh trùng. Báo cáo không đính kèm đề hay slide gốc.",
  "",
  "## Rà lại 39 câu từng chờ xác nhận",
  "",
  "18 câu dưới đây được đưa vào bộ luyện. Giữ nguyên đề và thứ tự phương án trong Word. 21 câu còn lại và lý do được liệt kê ở mục Cần người dạy xác nhận. Các chữ cái trong bảng theo thứ tự gốc trước khi đảo phương án.",
  "",
  "| Câu | Đáp án | Trang liên quan | Căn cứ và giới hạn |",
  "|---|---|---|---|",
  ...reviews
    .filter((q) =>
      [
        4, 22, 28, 44, 60, 62, 64, 76, 81, 94, 105, 112, 119, 123, 127, 146,
        148, 149,
      ].includes(q.number),
    )
    .map(
      (q) =>
        "| " +
        q.number +
        " | " +
        q.answer +
        " | C" +
        q.skill[0] +
        " tr. " +
        list(q.pages) +
        " | " +
        q.reason +
        (references[q.number]
          ? " [Nguồn bổ sung](" + references[q.number][1] + ")"
          : "") +
        " |",
    ),
  "",
  "## Ghi chú khi đối chiếu",
  "",
  "Các quy ước dưới đây được hiển thị tách khỏi nguyên văn. Cột trang ghi thêm các dẫn chứng liên chương nếu có. Cả 16 đề xuất trong JSON khớp khóa tham khảo sau khi đối chiếu lại câu 112 với C4 trang 12–13.",
  "",
  ...Object.entries(contextNotes).map(
    ([n, note]) => "- Câu " + n + " — " + note,
  ),
  "",
  "Các tài liệu bổ sung dưới đây giúp kiểm tra thuật ngữ và nội dung mà slide chỉ nêu vắn tắt.",
  "",
  ...Object.entries(references).map(
    ([n, [title, url]]) => "- Câu " + n + " · [" + title + "](" + url + ")",
  ),
  "",
  "## Theo mục",
  "",
  "Cột Word chỉ liệt kê câu đủ điều kiện. Câu có thể liên quan nhiều mục. Cột biên soạn dùng mã r cho bản hiệu chỉnh và s cho tình huống mới. Dấu gạch ngang nghĩa là chưa có bản ghi tương ứng.",
  "",
  "| Mục | Nội dung và kỹ năng | Trang trong chương | Word | Biên soạn | Chờ xác nhận | Khoảng trống nguồn |",
  "|---|---|---|---|---|---|---|",
  ...topics.map((t) => {
    const sub = skills.filter((s) => s.topic === t.id);
    const matches = (q: { skill: string; related?: string[] }) =>
      q.skill.startsWith(t.id) || q.related?.includes(t.id);
    const orig = reviews.filter(matches);
    return (
      "| " +
      [
        t.id,
        sub.map((s) => s.title).join(" / "),
        list(
          [
            ...new Set(
              sub.flatMap((s) => s.pages).concat(orig.flatMap((q) => q.pages)),
            ),
          ].sort((a, b) => a - b),
        ),
        list(orig.filter((q) => q.status === "checked").map((q) => q.number)),
        list(base.filter(matches).map((q) => q.id)),
        list(
          orig.filter((q) => q.status === "needs_review").map((q) => q.number),
        ),
        gaps[t.id] ?? "—",
      ].join(" | ") +
      " |"
    );
  }),
  "",
  "## Các nhóm gần nghĩa hoặc trùng",
  "",
  duplicates.map((g) => g.join("/")).join(", ") +
    ". Các khóa được xét riêng cho từng số.",
  "",
  "## 21 câu hiệu chỉnh",
  "",
  "Bản gốc vẫn tách khỏi chấm điểm. Các đáp án dưới đây chỉ áp dụng cho đề đã sửa, theo thứ tự trước khi đảo. Các câu 152, 155 và 156 đã có bản sửa, được kiểm tra lại và dùng một lần. Đường dẫn mở trang slide liên quan.",
  "",
  "| Số Word | Câu đã sửa | Đáp án | Slide và căn cứ |",
  "|---|---|---|---|",
  ...issueCorrections.map((q) => {
    const ref = references[q.number!];
    const pages = q.pages
      .map(
        (n) =>
          "[C" +
          q.skill[0] +
          " tr. " +
          n +
          "](https://vku-gen-eds.vercel.app/?slide=" +
          q.skill[0] +
          "-" +
          n +
          ")",
      )
      .join(", ");
    return (
      "| " +
      q.number +
      " | " +
      (q.context ? q.context + " " : "") +
      q.stem +
      " | " +
      q.answer +
      ". " +
      q.choices[q.answer] +
      " | " +
      pages +
      " · " +
      q.why[q.answer] +
      (ref ? " [Nguồn bổ sung](" + ref[1] + ")" : "") +
      " |"
    );
  }),
  "",
  "## Cần người dạy xác nhận",
  "",
  "Trang 30 chương 3 in ngược tỷ số thời gian so với định nghĩa và ví dụ ở trang 34, 38. Dùng thời gian thặng dư chia thời gian tất yếu. Câu 154 được giải với giả thiết các khoản chi phí đều tính cho một sản phẩm. Câu 159 theo mô hình kéo dài ngày lao động, giữ nguyên năng suất và cường độ.",
  "",
  ...issues.map(
    (q) =>
      "- Câu " +
      q.number +
      " (C" +
      q.skill[0] +
      ", trang " +
      list(q.pages) +
      ") — " +
      q.reason,
  ),
  "",
  "## Dấu vết đối chiếu câu gốc",
  "",
  "| Số | Kỹ năng | Trang PDF | Trạng thái | Căn cứ hoặc điểm cần xác minh |",
  "|---|---|---|---|---|",
  ...reviews.map(
    (q) =>
      "| " +
      [
        q.number,
        q.skill,
        "C" +
          q.skill[0] +
          " tr. " +
          list(q.pages) +
          (crossRefs[q.number]
            ? " và C" +
              crossRefs[q.number][0] +
              " tr. " +
              list(crossRefs[q.number][1])
            : ""),
        q.status,
        q.reason,
      ].join(" | ") +
      " |",
  ),
];
writeFileSync("COVERAGE.md", lines.join("\n") + "\n");
console.log(lines.slice(6, 10));
