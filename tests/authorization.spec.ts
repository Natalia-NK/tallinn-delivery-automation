import {test, expect} from '@playwright/test';
import {faker} from "@faker-js/faker/locale/en";

test.beforeEach(async ({ page }) => {
  const path: any = require('path');
  const filePath: any = `file://${path.resolve('tests/authorization.spec.ts')}`;
  await page.goto(filePath);
});

test('Sign-In button is enabled', async ({ page }) => {
  await page.goto('https://fe-delivery.tallinn-learning.ee/');
  await page.getByTestId('username-input').fill('username123');
  await page.getByTestId('password-input').fill('password123');
  await expect(page.getByTestId('signIn-button')).toBeEnabled();
});

test('Authorization error popup is displayed', async ({ page }) => {
  await page.goto('https://fe-delivery.tallinn-learning.ee/');
  await page.getByTestId('username-input').fill('username123');
  await page.getByTestId('password-input').fill('password123');
  await page.getByTestId('signIn-button').click();
  await expect(page.getByTestId('authorizationError-popup')).toBeVisible();
});

test('Authorization error popup is displayed with new creation', async ({ page }) => {
  const randomUsername = faker.internet.username();
  const randomPassword = faker.internet.password();
  await page.goto('https://fe-delivery.tallinn-learning.ee/');
  await page.getByTestId('username-input').fill(randomUsername);
  await page.getByTestId('password-input').fill(randomPassword);
  await page.getByTestId('signIn-button').click();
  await expect(page.getByTestId('authorizationError-popup')).toBeVisible();
});