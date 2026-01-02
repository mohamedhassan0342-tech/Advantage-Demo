class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.signInBtn = page.locator("#sign_in_btn");
    this.checkoutUsername = page.locator(
      'input[name="usernameInOrderPayment"]'
    );
    this.checkoutPassword = page.locator(
      'input[name="passwordInOrderPayment"]'
    );
    this.checkoutLoginButton = page.locator("#login_btn");
    this.errorMsg = page.locator("#signInResultMessage");
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.signInBtn.click();
  }
  async checkoutLogin(username, password) {
    await this.checkoutUsername.fill(username);
    await this.checkoutPassword.fill(password);
    await this.checkoutLoginButton.click();
  }
  getErrorMessage() {
    return this.errorMsg;
  }
}
module.exports = { LoginPage };
