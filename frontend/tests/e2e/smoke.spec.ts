import { expect, test } from "@playwright/test";
import { loginAsAdmin } from "./helpers/login";

test.describe("Smoke autenticado", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
  });

  test("painel mostra título", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Painel" })).toBeVisible();
  });

  test("secção Clientes acessível pela navegação", async ({ page }) => {
    await page.getByTestId("nav-clientes").click();
    await expect(page.getByRole("heading", { name: "Clientes" })).toBeVisible();
  });

  test("secção Pets acessível pela navegação", async ({ page }) => {
    await page.getByTestId("nav-pets").click();
    await expect(page.getByRole("heading", { name: "Pets" })).toBeVisible();
  });
});
