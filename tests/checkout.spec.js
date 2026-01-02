const { test, expect } = require("@playwright/test");
const { HomePage } = require("../pageObjects/HomePage");
const { ProductPage } = require("../pageObjects/ProductPage");
const { CartPage } = require("../pageObjects/CartPage");
const { LoginPage } = require("../pageObjects/LoginPage");
const { PaymentPage } = require("../pageObjects/PaymentPage");
const data = require("../utils/testData.json");

test.describe("Checkout Flow @regression", () => {
  test("Checkout with logged-in user @smoke", async ({ page }) => {
    const login = new LoginPage(page);
    const home = new HomePage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const payment = new PaymentPage(page);

    await home.open();
    await home.openUserMenu();
    await login.login(data.user.username, data.user.password);
    await home.goToLaptops();
    await product.selectFirstProduct();
    await product.addToCart();
    await home.openCart();
    await cart.checkout();
    await payment.proceedShipping();
    await payment.pay(data.user.username, data.user.password);

    await expect(page.locator("h2")).toContainText(
      "Thank you for buying with Advantage"
    );
  });

  test("Guest checkout redirects to login", async ({ page }) => {
    const home = new HomePage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const login = new LoginPage(page);

    await home.open();
    await home.goToLaptops();
    await product.selectFirstProduct();
    await product.addToCart();
    await home.openCart();
    await cart.checkout();

    await login.checkoutLogin(data.user.username, data.user.password);

    await expect(page.locator("h2")).toContainText(
      "Thank you for buying with Advantage"
    );
  });
});
