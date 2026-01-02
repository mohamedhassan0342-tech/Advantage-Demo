const { test, expect } = require("@playwright/test");
const { HomePage } = require("../pageObjects/HomePage");
const { LoginPage } = require("../pageObjects/LoginPage");
const { RegisterPage } = require("../pageObjects/RegisterPage");
const data = require("../utils/testData.json");

test.describe("Authentication Flow @regression", () => {
  test("Create new user account @smoke", async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);

    await home.open();
    await home.openUserMenu();
    await page.getByRole("link", { name: "CREATE NEW ACCOUNT" }).click();

    const random = Math.floor(Math.random() * 1000);
    const user = {
      username: `testUser.${random}`,
      email: "testUser@gmail.com",
      password: "test.User123",
      firstName: "John",
      lastName: "Doe",
      phone: "9632587412",
      country: "India",
      city: "Kochi",
      address: "ABC Apartment",
      state: "Kerala",
      postalCode: "652123",
    };

    await register.register(user);
    await expect(page.getByLabel("UserMenu")).toContainText(user.username);
  });
  test("Create account with existing username", async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);

    await home.open();
    await home.openUserMenu();
    await page.getByRole("link", { name: "CREATE NEW ACCOUNT" }).click();
    const user = {
      username: "testUser.260",
      email: "testUser@gmail.com",
      password: "test.User123",
      firstName: "John",
      lastName: "Doe",
      phone: "9632587412",
      country: "India",
      city: "Kochi",
      address: "ABC Apartment",
      state: "Kerala",
      postalCode: "652123",
    };
    await register.register(user);
    await expect(page.getByRole("article")).toContainText(
      "User name already exists"
    );
  });
  test("Login & Logout with valid credentials @smoke", async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.open();
    await home.openUserMenu();
    await login.login(data.user.username, data.user.password);

    await expect(page.getByLabel("UserMenu")).toContainText(data.user.username);

    await page.getByLabel("UserMenu").click();
    await page.getByRole("link", { name: "Sign out" }).click();
  });

  test("Invalid login shows error message", async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.open();
    await home.openUserMenu();
    await login.login(data.invalidUser.username, data.invalidUser.password);

    await expect(login.getErrorMessage()).toContainText(
      "Incorrect user name or password."
    );
  });
});
