
import { Page, Locator, expect } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly firstProduct: Locator;
  readonly addToCartBtn: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByRole("textbox", { name: "Search" });
    this.firstProduct = page.locator("a.card").first();
    this.addToCartBtn = page.getByRole("button", { name: "Add to cart" });
    this.cartBadge = page.locator(".badge.rounded-pill.bg-danger");
  }

  async goto() {
    await this.page.goto("/");
  }

  async searchForProduct(productName: string) {
    await this.searchBox.fill(productName);
    await this.searchBox.press("Enter");

    await expect(this.page.locator(".card-title").first()).toHaveText(
      new RegExp(productName, "i"),
    );
  }

  async addFirstProductToCart() {
    await this.firstProduct.click();

    await Promise.all([
      this.page.waitForResponse(
        (response) =>
          response.url().includes("/carts") && response.status() === 200,
      ),
      this.addToCartBtn.click(),
    ]);
  }

  async verifyCartCount(expectedCount: string) {
    await expect(this.cartBadge).toHaveText(expectedCount);
  }
}
