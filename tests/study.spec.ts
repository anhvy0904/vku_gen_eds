import { test, expect, type Page } from "@playwright/test";
import { join } from "node:path";
import { chapters } from "../src/course";
const btn = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true });
const click = (p: Page, n: string) => btn(p, n).first().click();
const data = process.env.STUDY_FILES;
async function search(p: Page, n: string) {
  await click(p, "Theo chương");
  await p.getByRole("searchbox").fill(n);
}
const checkWidth = async (p: Page) =>
  expect(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
const state = (p: Page) =>
  p.evaluate(() => JSON.parse(localStorage.getItem("vku:ktct:Sinh viên")!));
for (const width of [360, 1366])
  test("Học và khôi phục " + width, async ({ page: p }) => {
    await p.setViewportSize({ width, height: 850 });
    await p.goto("/");
    await btn(p, "Bắt đầu học").waitFor();
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({
      path: "test-results/home" + width + ".jpg",
      fullPage: true,
    });
    await checkWidth(p);
    await click(p, "Bắt đầu học");
    await click(p, "Thử làm ngay");
    await p.locator(".options button").first().click();
    await expect(
      p.getByText("Đáp án tham khảo", { exact: false }).first(),
    ).toBeVisible();
    await checkWidth(p);
    await click(p, "Tạm nghỉ");
    await click(p, "Tiếp tục học");
    await click(p, "Câu tiếp theo");
    await p.reload();
    await expect(p.getByText(/Câu 2\//)).toBeVisible();
    await click(p, "Tạm nghỉ");
    await click(p, "Hồ sơ");
    await p.getByLabel("Tên hồ sơ mới").fill("Minh");
    await click(p, "Thêm");
    await expect(btn(p, "Bắt đầu học")).toBeVisible();
    await click(p, "Hồ sơ");
    await click(p, "Sinh viên");
    await expect(p.getByText(/Câu 2\//)).toBeVisible();
  });
test("Câu 8, câu 10, đoán đúng và tệp PDF", async ({ page: p }) => {
  test.skip(!data);
  await p.goto("/");
  await search(p, "8");
  await click(p, "Tài liệu gốc");
  await p
    .locator('input[accept=".json"]')
    .setInputFiles(join(data!, "VKU_KTCT_du_lieu.json"));
  await p.getByRole("button", { name: /Câu gốc Word · Câu 8 / }).click();
  await p.locator(".options button").nth(2).click();
  await expect(p.getByText(/Bạn chọn C. Đáp án tham khảo là B/)).toBeVisible();
  await expect(p.getByText(/Phương án C · Lao động/)).toBeVisible();
  await click(p, "C2 trang 8");
  await p
    .locator('input[accept=".pdf"]')
    .last()
    .setInputFiles(join(data!, chapters[0][2]));
  await expect(p.locator("canvas")).toBeVisible();
  await click(p, "Phóng to");
  await expect(p.getByText("150%")).toBeVisible();
  await click(p, "Quay lại");
  await click(p, "C2 trang 10");
  await expect(p.locator("canvas")).toBeVisible();
  await expect(p.getByText("Chương 2 · Trang 10")).toBeVisible();
  await p.screenshot({ path: "test-results/slide.jpg" });
  await click(p, "Quay lại");
  await p.reload();
  await expect(p.locator(".wrong")).toBeVisible();
  await click(p, "Câu tiếp theo");
  await p.getByText("Mình đang đoán").click();
  await p.locator(".options button").nth(2).click();
  const log = (await state(p)).log;
  expect(log[0].id).toBe("ktct-w008");
  expect(log[1]).toMatchObject({ id: "ktct-w010", ok: true, guess: true });
  await click(p, "Kết thúc sớm");
  await search(p, "153");
  await p.getByRole("button", { name: /Câu gốc Word · Câu 153 / }).click();
  await expect(p.locator(".callout").first()).toContainText("16 sản phẩm");
  await click(p, "Xem slide");
  await click(p, "Quay lại");
  await p.locator(".options button").first().click();
  expect((await state(p)).log.at(-1)).toMatchObject({ ok: true, help: true });
});
test("Thi thử, đổi lựa chọn và tự nộp đúng một lần", async ({ page: p }) => {
  await p.clock.install();
  await p.goto("/");
  await click(p, "Thi thử");
  await p.getByLabel("Thời lượng (phút)").fill("1");
  await click(p, "Bắt đầu thi thử");
  const options = p.locator(".options button");
  await options.first().click();
  await options.nth(1).click();
  await expect(options.nth(1)).toHaveAttribute("aria-pressed", "true");
  await expect(p.locator(".right,.wrong,.feedback")).toHaveCount(0);
  expect((await state(p)).log).toHaveLength(0);
  await click(p, "Đánh dấu");
  await click(p, "Xem lại và nộp");
  await expect(p.getByText("Nộp bài", { exact: true })).toBeVisible();
  await p.clock.fastForward(65000);
  await expect(p.getByText(/đúng trong số đã trả lời/)).toBeVisible();
  await p.reload();
  await p.clock.fastForward(5000);
  expect((await state(p)).log).toHaveLength(1);
});
test("5 tệp PDF mở tại trang đã chọn", async ({ page: p }) => {
  test.skip(!data);
  const warnings: string[] = [];
  p.on("console", (m) => {
    if (/decode image|wasmUrl|JBIG2 failed/i.test(m.text()))
      warnings.push(m.text());
  });
  await p.setViewportSize({ width: 360, height: 800 });
  await p.goto("/");
  await click(p, "Theo chương");
  await click(p, "Tài liệu gốc");
  for (const [n, , file] of chapters) {
    await p
      .locator('input[accept=".pdf"]')
      .nth(n - 2)
      .setInputFiles(join(data!, file));
    const dialog = p.getByRole("dialog").last();
    await expect(p.locator("canvas")).toBeVisible();
    const page = [8, 30, 13, 10, 20][n - 2];
    await dialog.getByLabel("Trang PDF").fill(String(page));
    await dialog.getByLabel("Trang PDF").press("Enter");
    await expect(
      dialog.getByText("Chương " + n + " · Trang " + page),
    ).toBeVisible();
    await expect(p.locator("canvas")).toBeVisible();
    await checkWidth(p);
    await click(p, "Quay lại");
  }
  expect(warnings).toEqual([]);
});
test("Đánh dấu, ghi chú, xuất và nhập lại hồ sơ", async ({ page: p }) => {
  await p.goto("/");
  await search(p, "8");
  await p.getByRole("button", { name: /Bản hiệu chỉnh · Câu 8 / }).click();
  await click(p, "Đánh dấu sao");
  await click(p, "Ghi chú");
  await p.locator("textarea").fill("Ôn lại công dụng");
  await p.locator(".options button").nth(1).click();
  await click(p, "Đúng nhưng chưa chắc");
  expect((await state(p)).log[0].guess).toBeTruthy();
  await click(p, "Tạm nghỉ");
  await click(p, "Hồ sơ");
  const dl = p.waitForEvent("download");
  await click(p, "Xuất tiến độ");
  const file = await (await dl).path();
  p.on("dialog", (d) => d.accept());
  await click(p, "Xóa tiến độ hồ sơ này");
  await expect(btn(p, "Bắt đầu học")).toBeVisible();
  await click(p, "Hồ sơ");
  await p.locator("input[type=file]").setInputFiles(file);
  await expect(p.locator(".right")).toBeVisible();
  await click(p, "Sổ ôn");
  await click(p, "Đã lưu");
  await expect(p.getByText(/Ghi chú · Ôn lại công dụng/)).toBeVisible();
});
