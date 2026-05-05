import { expect, type Page } from "@playwright/test";

const defaultUser = "admin";
const defaultPassword = "petcare123";

/**
 * Preenche o formulário de login e espera sair de `/login`.
 * Requer Spring Boot + DB com utilizador seed (ou credenciais em E2E_USER / E2E_PASSWORD).
 */
export async function loginAsAdmin(page: Page) {
  const user = process.env.E2E_USER ?? defaultUser;
  const pass = process.env.E2E_PASSWORD ?? defaultPassword;

  await page.goto("/login");
  await page.getByTestId("login-username").fill(user);
  await page.getByTestId("login-password").fill(pass);
  await page.getByTestId("login-submit").click();

  await expect(page.getByRole("heading", { name: "Painel" })).toBeVisible({
    timeout: 30_000,
  });
}
