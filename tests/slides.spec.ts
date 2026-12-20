import { test, expect } from "@playwright/test";
test.skip(!process.env.SLIDES_TEST, "Bản web có sẵn slide");
for (const width of [360, 1366])
  test("Mở C2 trang 2 ngay tại mục học · " + width, async ({ page: p }) => {
    await p.setViewportSize({ width, height: 855 });
    const files: string[] = [];
    p.on("filechooser", () => files.push("pdf"));
    const pages: string[] = [];
    p.on("request", (r) => {
      if (r.url().endsWith(".webp")) pages.push(new URL(r.url()).pathname);
    });
    await p.goto("/");
    await p.getByRole("button", { name: "Theo chương" }).click();
    const btn = p.getByRole("button", { name: "C2 trang 2", exact: true });
    await expect(btn).toBeVisible();
    await btn.click();
    const dialog = p.getByRole("dialog");
    await expect(
      dialog.getByRole("img", { name: "Slide C2 trang 2" }),
    ).toBeVisible();
    await expect(dialog.locator(".slide-frame img")).toHaveAttribute(
      "width",
      "2048",
    );
    await expect(dialog.getByText(/Chọn tệp|Chọn PDF/)).toHaveCount(0);
    await p.evaluate(() => document.fonts.ready);
    const box = (await dialog.boundingBox())!;
    expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThan(2);
    expect(Math.abs(box.y + box.height / 2 - 855 / 2)).toBeLessThan(2);
    const frame = dialog.locator(".slide-frame");
    expect(
      await frame.evaluate((el) => el.scrollHeight - el.clientHeight),
    ).toBeLessThanOrEqual(2);
    expect(
      await dialog.evaluate((el) => el.scrollHeight - el.clientHeight),
    ).toBeLessThanOrEqual(2);
    expect(box.y).toBeGreaterThan(0);
    expect(box.x).toBeGreaterThan(0);
    await expect(dialog.getByText("Ghi nhớ")).toBeVisible();
    await p.screenshot({ path: "test-results/page" + width + ".jpg" });
    expect(pages).toEqual(["/materials/ktct-v2/2/2.webp"]);
    await dialog.getByLabel("Phóng to").click();
    await expect(dialog.getByText("150%")).toBeVisible();
    await dialog.getByLabel("Trang sau").click();
    await expect(
      dialog.getByRole("img", { name: "Slide C2 trang 3" }),
    ).toBeVisible();
    await p.keyboard.press("ArrowLeft");
    await expect(
      dialog.getByRole("img", { name: "Slide C2 trang 2" }),
    ).toBeVisible();
    await dialog.getByRole("button", { name: "Quay lại" }).click();
    await expect(btn).toBeFocused();
    expect(files).toHaveLength(0);
    await p.screenshot({ path: "test-results/topics" + width + ".jpg" });
  });
test("Liên kết thẳng, thử tải lại và chuyển trang đúng chương", async ({
  page: p,
}) => {
  await p.route("**/2/2.webp", (r) => r.abort(), { times: 1 });
  await p.addInitScript(() =>
    Object.defineProperty(AbortSignal, "any", { value: undefined }),
  );
  await p.goto("/?slide=2-2");
  await expect(p.getByRole("alert")).toContainText("Chưa tải được ảnh");
  await expect(p.locator('input[accept=".pdf"]')).toHaveCount(0);
  await p.getByRole("button", { name: "Thử lại" }).click();
  await expect(p.getByRole("img", { name: "Slide C2 trang 2" })).toBeVisible();
  await p.keyboard.press("Escape");
  expect(new URL(p.url()).search).toBe("");
  for (const [c, n] of [
    [2, 61],
    [3, 30],
    [4, 13],
    [5, 10],
    [6, 20],
  ]) {
    await p.goto("/?slide=" + c + "-" + n);
    await expect(
      p.getByRole("img", { name: "Slide C" + c + " trang " + n }),
    ).toBeVisible();
  }
});
test("Mở slide trong khi luyện và quay lại đúng câu", async ({ page: p }) => {
  await p.goto("/");
  await p.getByRole("button", { name: "Theo chương" }).click();
  await p.getByRole("searchbox").fill("8");
  await p.getByRole("button", { name: /Bản hiệu chỉnh · Câu 8 / }).click();
  await p.getByRole("button", { name: "Xem slide" }).click();
  await expect(p.getByRole("img", { name: "Slide C2 trang 8" })).toBeVisible();
  await p.keyboard.press("Escape");
  await p.locator(".options button").nth(2).click();
  await p.getByRole("button", { name: "C2 trang 10", exact: true }).click();
  await expect(p.getByRole("img", { name: "Slide C2 trang 10" })).toBeVisible();
  await p.getByRole("button", { name: "Quay lại" }).click();
  await expect(p.locator(".wrong")).toBeVisible();
  await expect(p.getByText(/Đã dùng hỗ trợ/)).toBeVisible();
});
