class PaymentPage {
  constructor(page) {
    this.page = page;

    this.nextBtn = page.locator(
      "body > div:nth-child(8) > section:nth-child(2) > article:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > button:nth-child(1)"
    );

    this.safePayUser = page.locator('input[name="safepay_username"]');
    this.safePayPass = page.locator('input[name="safepay_password"]');
    this.payNowBtn = page.locator("#pay_now_btn_SAFEPAY");
    this.thankYouMsg = page.locator("h2");
  }

  async proceedShipping() {
    await this.nextBtn.click();
  }

  async pay(username, password) {
    await this.safePayUser.fill(username);
    await this.safePayPass.fill(password);
    await this.payNowBtn.click();
  }
}

module.exports = { PaymentPage };
