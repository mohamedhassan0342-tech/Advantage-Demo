class HomePage {
  constructor(page) {
    this.page = page;
    this.userMenu = page.locator("#menuUser");
    this.laptopsMenu = page.locator("#laptopsTxt");
    this.cartMenu = page.locator("#menuCart");
  }
  async open() {
    await this.page.goto("/");
  }
  async openUserMenu() {
    await this.userMenu.click();
  }

  async goToLaptops() {
    await this.laptopsMenu.click();
  }

  async openCart() {
    await this.cartMenu.click();
  }
}

module.exports = { HomePage };
