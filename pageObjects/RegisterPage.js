const { BasePage } = require("./BasePage");

class RegisterPage extends BasePage {
  constructor(page) {
    super(page);

    this.menuUser = page.locator("#menuUser");
    this.createAccountLink = page.getByRole("link", {
      name: "CREATE NEW ACCOUNT",
    });

    this.username = page.locator('input[name="usernameRegisterPage"]');
    this.email = page.locator('input[name="emailRegisterPage"]');
    this.password = page.locator('input[name="passwordRegisterPage"]');
    this.confirmPassword = page.locator(
      'input[name="confirm_passwordRegisterPage"]'
    );
    this.firstName = page.locator('input[name="first_nameRegisterPage"]');
    this.lastName = page.locator('input[name="last_nameRegisterPage"]');
    this.phone = page.locator('input[name="phone_numberRegisterPage"]');
    this.country = page.getByRole("listbox");
    this.city = page.locator('input[name="cityRegisterPage"]');
    this.address = page.locator('input[name="addressRegisterPage"]');
    this.state = page.locator(
      'input[name="state_/_province_/_regionRegisterPage"]'
    );
    this.postalCode = page.locator('input[name="postal_codeRegisterPage"]');
    this.iAgree = page.locator('input[name="i_agree"]');
    this.registerBtn = page.locator("#register_btn");
  }

  async register(user) {
    await this.menuUser.click();
    await this.createAccountLink.click();

    await this.username.fill(user.username);
    await this.email.fill(user.email);
    await this.password.fill(user.password);
    await this.confirmPassword.fill(user.password);
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.phone.fill(user.phone);
    await this.country.selectOption(user.country);
    await this.city.fill(user.city);
    await this.address.fill(user.address);
    await this.state.fill(user.state);
    await this.postalCode.fill(user.postalCode);
    await this.iAgree.check();
    await this.registerBtn.click();
  }
}

module.exports = { RegisterPage };
