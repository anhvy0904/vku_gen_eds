import { test, expect } from "@playwright/test";
import { reviews } from "../src/review";
import { chapters } from "../src/course";
test.skip(!process.env.PACKAGED_TEST, "Bản thử có học liệu");
test("Tự tải 135 câu, thử lại khi dữ liệu lỗi và dùng bản đã lưu", async ({
  page: p,
}) => {
  let requests = 0;
  let fileChoosers = 0;
  p.on("filechooser", () => fileChoosers++);
  await p.route("**/materials/ktct-v2/questions.json*", (route) => {
    requests++;
    return requests === 1 ? route.fulfill({ json: [] }) : route.continue();
  });
  await p.goto("/");
  await p.getByRole("button", { name: "Thử tải lại" }).click();
  const all = p.getByRole("button", { name: "Luyện đủ 156 câu" });
  await expect(all).toBeVisible();
  await p.reload();
  await expect(all).toBeVisible();
  expect(requests).toBe(2);
  await p.getByRole("button", { name: "Theo chương" }).click();
  await p.getByRole("button", { name: "Tài liệu gốc" }).click();
  const dialog = p.getByRole("dialog");
  await expect(
    dialog.getByText(/135 câu gốc và 21 câu hiệu chỉnh/),
  ).toBeVisible();
  await expect(dialog.locator('input[type="file"]')).toHaveCount(0);
  await dialog.getByRole("button", { name: "Luyện đủ 156 câu" }).click();
  await expect(p.getByText(/Câu 1\/156/)).toBeVisible();
  expect(fileChoosers).toBe(0);
});
test("Luyện đủ kho Word và xem slide không chọn tệp", async ({ page: p }) => {
  await p.setViewportSize({ width: 360, height: 820 });
  await p.goto("/");
  const all = p.getByRole("button", { name: "Luyện đủ 156 câu" });
  await expect(all).toBeVisible();
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: "test-results/instant.jpg" });
  await all.click();
  await expect(p.getByText(/Câu 1\/156/)).toBeVisible();
  const session = await p.evaluate(
    () => JSON.parse(localStorage.getItem("vku:ktct:Sinh viên")!).run,
  );
  expect(session.ids).toEqual(
    reviews.map((x) =>
      x.status === "checked"
        ? "ktct-w" + String(x.number).padStart(3, "0")
        : "r" + x.number,
    ),
  );
  await p.getByRole("button", { name: "Xem slide" }).click();
  await expect(p.locator(".slide-frame img")).toBeVisible();
  await expect(p.locator(".slide-frame img")).toHaveAttribute("width", "2048");
  await p.getByRole("button", { name: "Quay lại" }).click();
  await p.locator(".options button").nth(1).click();
  await expect(p.locator(".right")).toBeVisible();
  await p.reload();
  await expect(p.locator(".right")).toBeVisible();
  await p.getByRole("button", { name: "Kết thúc sớm" }).click();
  await p.getByRole("button", { name: "Luyện tập", exact: true }).click();
  await p.getByText("Chỉ câu gốc Word").click();
  await expect(p.getByText(/135 câu khả dụng theo số gốc/)).toBeVisible();
  await p.getByRole("button", { name: "Thi thử", exact: true }).click();
  const groups = new Set(
    reviews.filter((x) => x.status === "checked").map((x) => x.group),
  );
  await expect(
    p.getByText(new RegExp(groups.size + " câu khả dụng sau khi loại trùng")),
  ).toBeVisible();
});
test("Mọi trang đều giải mã được kể cả trang bìa và trang cuối", async ({
  page: p,
}) => {
  test.setTimeout(120000);
  await p.goto("/");
  const result = await p.evaluate(
    async (counts) => {
      let total = 0;
      for (const [c, n] of counts) {
        for (let i = 1; i <= n; i++) {
          const img = new Image();
          img.src = "/materials/ktct-v2/" + c + "/" + i + ".webp";
          await img.decode();
          if (img.naturalWidth === 2048 && img.naturalHeight > 0) total++;
          img.src = "";
        }
      }
      return total;
    },
    chapters.map(([c, , , count]) => [c, count]),
  );
  expect(result).toBe(260);
});
test("Tra cứu Câu 8 và mở trang 10 trực tiếp khi không có PDF", async ({
  page: p,
}) => {
  await p.goto("/");
  await p.getByRole("button", { name: "Theo chương" }).click();
  await p.getByRole("searchbox").fill("8");
  await p.getByRole("button", { name: /Câu gốc Word · Câu 8 / }).click();
  await p.locator(".options button").nth(2).click();
  await expect(p.getByText(/Bạn chọn C. Đáp án tham khảo là B/)).toBeVisible();
  await p.getByRole("button", { name: "C2 trang 10" }).click();
  await expect(p.locator(".slide-frame img")).toBeVisible();
  await p.getByRole("button", { name: "Phóng to" }).click();
  await expect(p.getByText("150%")).toBeVisible();
  await p.getByRole("button", { name: "Quay lại" }).click();
  await expect(p.locator(".wrong")).toBeVisible();
});

test("Luyện riêng 21 câu hiệu chỉnh, cả bộ 36 câu và từng câu", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 360, height: 820 });
  await p.goto("/");
  const click = (name: string) =>
    p.getByRole("button", { name, exact: true }).click();
  await click("Luyện tập");
  await expect(p.getByText("Câu hiệu chỉnh", { exact: true })).toBeVisible();
  await p.screenshot({ path: "test-results/corrections.jpg" });
  await click("Luyện 21 câu đã sửa");
  const state = () =>
    p.evaluate(
      () => JSON.parse(localStorage.getItem("vku:ktct:Sinh viên")!).run.ids,
    );
  const expected = reviews
    .filter((q) => q.status === "needs_review")
    .map((q) => "r" + q.number);
  await expect.poll(state).toEqual(expected);
  await p.locator(".options button").first().click();
  await p.getByText("Vì sao cần sửa câu gốc 6?").click();
  await expect(p.getByText(/Phương án B lỗi chữ/)).toBeVisible();
  await click("C2 trang 6");
  await expect(p.getByRole("img", { name: "Slide C2 trang 6" })).toBeVisible();
  await click("Quay lại");
  await click("Câu tiếp theo");
  await p.reload();
  await expect(p.getByText(/Câu 2\/21/)).toBeVisible();
  expect(await state()).toEqual(expected);
  await click("Kết thúc sớm");
  await click("Luyện tập");
  await click("Luyện cả 36 câu hiệu chỉnh");
  await expect.poll(state).toHaveLength(36);
  await click("Kết thúc sớm");
  await click("Theo chương");
  await click("Cần xác nhận");
  await click("Làm câu 155 đã sửa");
  await expect.poll(state).toEqual(["r155"]);
  await p.locator(".options button").nth(2).click();
  await expect(p.locator(".right")).toContainText("28 USD");
});

test("Bộ 156 câu theo Word giữ thứ tự, đáp án và vị trí khi quay lại", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 360, height: 820 });
  const click = (name: string) =>
    p.getByRole("button", { name, exact: true }).click();
  const go = async (n: number) => {
    await click("Danh sách câu");
    await expect(
      p.getByRole("dialog").getByRole("button", { name: "107", exact: true }),
    ).toHaveCount(0);
    await click(String(n));
  };
  await p.goto("/");
  await click("Luyện tập");
  await p.getByText("Đảo thứ tự phương án").click();
  await p.screenshot({ path: "test-results/full-practice.jpg" });
  await click("Luyện đủ 156 câu");
  await go(6);
  await expect(p.getByText("Câu 6 trong Word")).toBeVisible();
  await expect(p.getByText(/Bản hiệu chỉnh/)).toBeVisible();
  await p.locator(".options button").first().click();
  await expect(p.locator(".wrong")).toBeVisible();
  await click("Câu tiếp theo");
  await expect(p.getByText("Câu 7 trong Word")).toBeVisible();
  await go(106);
  await click("Bỏ qua");
  await expect(p.getByText(/Câu 107\/156/)).toBeVisible();
  await expect(p.getByText("Câu 111 trong Word")).toBeVisible();
  await p.screenshot({ path: "test-results/full111.jpg" });
  await click("Tạm nghỉ");
  await click("Luyện tập");
  await click("Tiếp tục bộ 156 câu");
  await p.reload();
  await expect(p.getByText("Câu 111 trong Word")).toBeVisible();
  await click("Câu trước");
  await expect(p.getByText("Câu 106 trong Word")).toBeVisible();
  await go(6);
  await expect(p.locator(".wrong")).toBeVisible();
  await go(160);
  await expect(p.getByText(/Câu 156\/156/)).toBeVisible();
  await click("Xem kết quả");
  await expect(p.getByText(/Bỏ qua 155/)).toBeVisible();
  await click("Luyện tập");
  await click("Luyện riêng 135 câu gốc");
  await expect(p.getByText(/Câu 1\/135/)).toBeVisible();
});

test("Đảo đề trên trang chủ, giữ thứ tự khi tiếp tục và tạo lượt mới", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 360, height: 820 });
  const click = (name: string) =>
    p.getByRole("button", { name, exact: true }).click();
  const state = () =>
    p.evaluate(
      () => JSON.parse(localStorage.getItem("vku:ktct:Sinh viên")!).run,
    );
  const ids = reviews.map((x) =>
    x.status === "checked"
      ? "ktct-w" + String(x.number).padStart(3, "0")
      : "r" + x.number,
  );
  await p.goto("/");
  await click("Đảo đề");
  const questions = p.getByLabel("Đảo thứ tự câu hỏi", { exact: true });
  const answers = p.getByLabel("Đảo thứ tự đáp án", { exact: true });
  await expect(questions).not.toBeChecked();
  await expect(answers).not.toBeChecked();
  await questions.check();
  await answers.check();
  await p.screenshot({ path: "test-results/shuffle.jpg" });
  await click("Bắt đầu lượt mới");
  await expect(p.getByText(/Câu 1\/156/)).toBeVisible();
  const first = await state();
  expect(first.ids).not.toEqual(ids);
  expect([...first.ids].sort()).toEqual([...ids].sort());
  const idx = first.ids.findIndex(
    (id: string) =>
      first.orders[id].indexOf(reviews[ids.indexOf(id)].answer) !==
      "ABCD".indexOf(reviews[ids.indexOf(id)].answer),
  );
  expect(idx).toBeGreaterThanOrEqual(0);
  await click("Danh sách câu");
  await click(String(idx + 1));
  const id = first.ids[idx],
    q = reviews[ids.indexOf(id)];
  await expect(p.getByText("Câu " + q.number + " trong Word")).toBeVisible();
  const pos = first.orders[id].indexOf(q.answer);
  const chosen = p.locator(".options button").nth(pos);
  await chosen.click();
  await expect(chosen).toHaveClass(/right/);
  await expect(p.locator(".feedback strong").first()).toContainText(
    "Đáp án tham khảo là " + "ABCD"[pos],
  );
  await click("Tạm nghỉ");
  await click("Luyện tập");
  await click("Tiếp tục bộ 156 câu");
  await p.reload();
  await expect(chosen).toHaveClass(/right/);
  expect(await state()).toMatchObject({
    ids: first.ids,
    orders: first.orders,
    index: idx,
  });
  await click("Kết thúc sớm");
  await click("Luyện lại 156 câu");
  await expect(questions).toBeChecked();
  await expect(answers).toBeChecked();
  await click("Bắt đầu lượt mới");
  await expect(p.getByText(/Câu 1\/156/)).toBeVisible();
  const next = await state();
  expect(next.ids).not.toEqual(first.ids);
  expect(next.orders).not.toEqual(first.orders);
  await click("Kết thúc sớm");
  await click("Luyện tập");
  await questions.uncheck();
  await p.screenshot({ path: "test-results/shuffle-setup.jpg" });
  await click("Luyện đủ 156 câu");
  await expect(p.getByText(/Câu 1\/156/)).toBeVisible();
  const answersOnly = await state();
  expect(answersOnly.ids).toEqual(ids);
  expect(
    ids.some((id) => answersOnly.orders[id].join("") !== "ABCD"),
  ).toBeTruthy();
  await click("Kết thúc sớm");
  await click("Luyện tập");
  await questions.check();
  await answers.uncheck();
  await click("Luyện đủ 156 câu");
  await expect(p.getByText(/Câu 1\/156/)).toBeVisible();
  const questionsOnly = await state();
  expect(questionsOnly.ids).not.toEqual(ids);
  expect(
    ids.every((id) => questionsOnly.orders[id].join("") === "ABCD"),
  ).toBeTruthy();
});
