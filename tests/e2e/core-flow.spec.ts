import { expect, test } from "@playwright/test";

test("birth input flows through confirmation to the chart shell", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Gợi mở bản thân|Khởi tạo lá số/);
  await page.getByLabel("Tên lá số").fill("Lá số E2E");
  await page.getByRole("button", { name: "Tiếp tục xác nhận" }).click();
  await expect(page).toHaveURL(/\/xac-nhan$/);
  await expect(page.getByRole("heading", { name: "Xác nhận thông tin" })).toBeVisible();
  await page.getByRole("button", { name: "Xác nhận & lập lá số" }).click();
  await expect(page).toHaveURL(/\/la-so(?:\?.*)?$/);
  await expect(page.getByText("Engine chưa kích hoạt")).toBeVisible();
  await expect(page.getByText(/Nội dung AI chỉ nhằm mục đích tham khảo/)).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("core-flow.png"), fullPage: true });
});

test("all primary public shells are reachable", async ({ page }) => {
  const routes = ["/", "/la-so-cua-toi", "/kham-pha", "/cong-dong", "/chuyen-gia", "/dang-nhap", "/dang-ky", "/quen-mat-khau"];
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.ok(), `${route} should return a successful response`).toBeTruthy();
    await expect(page.locator("main")).toBeVisible();
  }
});

test("auth forms validate input before contacting the provider", async ({ page }) => {
  await page.goto("/dang-nhap");
  await page.getByLabel("Email").fill("email-khong-hop-le");
  await page.getByLabel("Mật khẩu").fill("123");
  await page.getByRole("button", { name: "Đăng nhập" }).click();

  await expect(page.getByText("Email chưa đúng định dạng.")).toBeVisible();
  await expect(page.getByText("Mật khẩu cần ít nhất 8 ký tự.")).toBeVisible();
  await expect(page.locator("p.form-status[role='alert']")).toContainText("Vui lòng kiểm tra lại thông tin");
});
