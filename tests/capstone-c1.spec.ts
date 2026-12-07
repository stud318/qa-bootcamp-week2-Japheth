import { test, expect } from "@playwright/test";
import { InventoryPage } from "../pages/InventoryPage";

test.describe("Capstone C1 - Search by name", () => {
  test("C1 Search by name", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.goto();

    // Use the page object method, not manual locators
    await inventoryPage.searchForProduct("pliers");

    // Assert at least one result is shown
    await expect(page.locator(".card-title").first()).toBeVisible();

    // Check ALL results contain "pliers", not just the first one
    await expect(
      page.locator(".card-title").filter({ hasNotText: /pliers/i }),
    ).toHaveCount(0);
  });
});
