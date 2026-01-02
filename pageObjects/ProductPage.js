const { expect } = require("@playwright/test");
class ProductPage {
  constructor(page) {
    this.page = page;
    this.firstProduct = page.locator(".productPrice").first();
    this.addToCartBtn = page.getByRole("button", { name: "ADD TO CART" });
  }

  async selectFirstProduct() {
    await this.firstProduct.click();
    await this.page.waitForLoadState("networkidle");
  }

  async addToCart() {
    await expect(this.addToCartBtn).toBeVisible();
    await this.addToCartBtn.click();
  }
}

module.exports = { ProductPage };
