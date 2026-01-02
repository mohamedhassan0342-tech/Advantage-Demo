const { test } = require("@playwright/test");

test.describe("Smoke Suite @smoke", () => {
  test("Home page loads successfully", async ({ page }) => {
    await page.goto("/");
  });
});
