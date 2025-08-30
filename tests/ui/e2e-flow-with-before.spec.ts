import { test,expect } from '@playwright/test'
import { LoginPage} from "../pages/login-page";
import { faker } from '@faker-js/faker/locale/ar'
import {PASSWORD, USERNAME} from '../../config/env-data'

let authPage: LoginPage;

test.beforeEach(async ({page}) => {
    authPage = new LoginPage(page);
    await authPage.open()
})

test('signIn button Disabled when incorrect data inserted', async () => {
    await authPage.usernameField.fill(faker.lorem.word(2));
    await authPage.passwordField.fill(faker.lorem.word(7));
    await expect(authPage.signInButton).toBeDisabled()
})

test('error message when incorrect data inserted', async () => {

})
test('login with correct credentials and verify order creation page', async () => {
    const orderCreationPage = await authPage.signIn(USERNAME, PASSWORD);
    await expect(orderCreationPage.statusButton).toBeVisible();
})
test('verify language at authentication page ', async () => {
    await authPage.verifyLanguageSelector()
})
test('verify cookie at authentication page ', async () => {
    await authPage.verifyCookieSelector()
})
test('verify footer selector at authentication page ', async () => {
    await authPage.verifyFooterSelector()
})
test('verify TermsOfService Selector at authentication page ', async () => {
    await authPage.verifyTermsOfServiceSelector()
})
test('verify language at order page ', async () => {
    const orderCreationPage = await authPage.signIn(USERNAME, PASSWORD);
    await orderCreationPage.verifyLanguageSelector()
    const orderNotFoundPage = await orderCreationPage.fillOrderIdAndSearch('999')
    await expect(orderNotFoundPage.orderNotFoundContainer).toBeVisible()
})