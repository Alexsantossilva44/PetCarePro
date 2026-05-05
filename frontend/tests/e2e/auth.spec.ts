import { expect, test } from "@playwright/test";

test.describe("Autenticação", () => {
  test("login com credenciais válidas redireciona para o painel", async ({ page }) => {
    await page.goto("/login");
    await page.getByTestId("login-username").fill(process.env.E2E_USER ?? "admin");
    await page.getByTestId("login-password").fill(process.env.E2E_PASSWORD ?? "petcare123");
    await page.getByTestId("login-submit").click();

    await expect(page.getByRole("heading", { name: "Painel" })).toBeVisible({
      timeout: 30_000,
    });
    await expect(page).toHaveURL(/\/$/);
  });

  test("credenciais inválidas mantêm na página de entrar", async ({ page }) => {
    await page.goto("/login");
    await page.getByTestId("login-username").fill("admin");
    await page.getByTestId("login-password").fill("senha-certa-que-nao-e");
    await page.getByTestId("login-submit").click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("heading", { name: "Entrar" })).toBeVisible();
  });
});
