import { expect, test } from '@playwright/test';

test('redirects unauthenticated users, switches auth modes and opens Discover after login', async ({ page }) => {
  const errors: Error[] = [];
  page.on('pageerror', (error) => errors.push(error));
  await page.route(/identitytoolkit\.googleapis\.com\/v1\/accounts:signInWithPassword/, (route) =>
    route.fulfill({
      json: {
        localId: 'example-user',
        idToken: 'local-test-token',
        email: 'local@example.test',
        expiresIn: '3600',
      },
    }),
  );
  await page.route(/ivan-booking\.firebaseio\.com\/offered-places\.json/, (route) =>
    route.fulfill({ json: {} }),
  );
  await page.goto('/');
  await expect(page).toHaveURL(/\/auth$/);
  const title = page.locator('app-auth ion-title');
  await expect(title).toHaveText('Login');

  await page.getByText('Switch to Signup').click();
  await expect(title).toHaveText('Signup');
  await page.getByText('Switch to Login').click();
  await expect(title).toHaveText('Login');

  await page.locator('ion-input[name="email"] input').fill('local@example.test');
  await page.locator('ion-input[name="password"] input').fill('local-example-password');
  await page.getByText('LogIn', { exact: true }).click();
  await expect(page).toHaveURL(/\/places\/tabs\/discover$/);
  await expect(page.getByText('There are no bookable places right now', { exact: false })).toBeVisible();
  expect(errors).toEqual([]);
});
