
import { test, expect } from "@playwright/test";
import { InventoryPage } from "../pages/InventoryPage";

test("all search results contain the search term", async ({ page }) => {
  const inventoryPage = new InventoryPage(page);

  await inventoryPage.goto();
  await inventoryPage.searchForProduct("pliers");

  const productTitles = page.locator(".card-title");

  // Wait for the first matching product title.
  await expect(productTitles.first()).toContainText(/pliers/i);

  // Confirm at least one result exists.
  const count = await productTitles.count();
  expect(count, "Expected at least one search result").toBeGreaterThan(0);

  // Verify every returned product title.
  for (let i = 0; i < count; i++) {
    await expect(
      productTitles.nth(i),
      `Product at index ${i} should contain 'pliers'`,
    ).toContainText(/pliers/i);
  }
});
