import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly logo: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    // Prefer user-facing locators (role, test id) over CSS classes that change with styling.
    this.logo = page.getByText('Swag Labs');
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }

  async assertLoginSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
  }

  async assertErrorContains(expected: string): Promise<void> {
    await expect(this.errorMessage).toContainText(expected, { ignoreCase: true });
  }

  async assertFormVisible(): Promise<void> {
    await expect(this.logo).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }
}
