import { writeFileSync } from "node:fs";
import { topics, gaps, skills, chapters } from "../src/course";
import { reviews, issues, base, duplicates } from "../src/review";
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
  "- Bộ công khai có " +
    edit +
    " bản hiệu chỉnh và " +
    (base.length - edit) +
    " câu bổ sung. Tổng " +
    base.length +
    " bản ghi đã đối chiếu, " +
    unique(base).length +
    " nhóm dùng trong cùng một đề. Các tình huống bổ sung lấy căn cứ từ những trang của kỹ năng. Đề thi loại biến thể cùng nhóm, kể cả câu Word tương ứng.",
  "- Câu gốc được kích hoạt khi nạp JSON đúng phiên bản trên trình duyệt. Báo cáo không đính kèm đề hay slide gốc.",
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
      [q.number, q.skill, list(q.pages), q.status, q.reason].join(" | ") +
      " |",
  ),
];
writeFileSync("COVERAGE.md", lines.join("\n") + "\n");
console.log(lines.slice(6, 10));
