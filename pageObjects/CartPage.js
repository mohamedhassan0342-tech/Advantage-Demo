class CartPage {
  constructor(page) {
    this.page = page;
    this.menuCart = page.locator("#menuCart");
    this.checkoutBtn = page.locator("#checkOutButton");
  }

  async openCart() {
    await this.menuCart.click();
  }

  async checkout() {
    await this.checkoutBtn.click();
  }
}

module.exports = { CartPage };
