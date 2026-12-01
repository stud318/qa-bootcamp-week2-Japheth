import { expect, test } from "@playwright/test";

test("add one product and verify it in the cart", async ({ page }) => {
  await page.goto("/");

  await page
    .getByRole("link", { name: /Combination Pliers.*\$14\.15/ })
    .click();

  await expect(
    page.getByRole("heading", { name: "Combination Pliers", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("$14.15", { exact: true })).toBeVisible();

  const quantity = page.getByRole("spinbutton", { name: "Quantity" });
  await expect(quantity).toHaveValue("1");

  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "Product added to shopping cart.",
  );

  await page.getByRole("link", { name: /cart/i }).click();

  const productRow = page.getByRole("row", {
    name: /Combination Pliers/,
  });
  await expect(productRow).toBeVisible();
  await expect(
    productRow.getByRole("spinbutton", {
      name: "Quantity for Combination Pliers",
    }),
  ).toHaveValue("1");
  const productCells = productRow.getByRole("cell");
  const unitPrice = productCells.nth(2);
  const lineTotal = productCells.nth(3);
  await expect(unitPrice).toHaveText("$14.15");
  await expect(lineTotal).toHaveText("$14.15");

  const totalRow = page.getByRole("row", { name: /^Total \$14\.15$/ });
  await expect(totalRow).toBeVisible();
  const cartTotal = totalRow.getByRole("cell").nth(3);
  await expect(cartTotal).toHaveText("$14.15");
});
