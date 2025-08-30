import { Locator, Page } from '@playwright/test'
import {BasePage} from "./base-page";
import {OrderNotFoundPage} from "./orderNotFound-page";

export class OrderPage extends BasePage{
    readonly page: Page;
    readonly statusButton: Locator;
    readonly logoutButton: Locator;
    readonly orderCreationButton: Locator;
    readonly usernameInput: Locator;
    readonly phoneInput: Locator;
    readonly commentInput: Locator;
    readonly orderCreatedOkButton: Locator;
    readonly phoneInputError: Locator;
    readonly searchOrderInput: Locator;
    readonly searchOrderSubmitButton: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.statusButton = page.getByTestId('openStatusPopup-button');
        this.logoutButton = page.getByTestId('logout-button');
        this.orderCreationButton = page.getByTestId('createOrder-button');
        this.usernameInput = page.getByTestId('username-input');
        this.phoneInput = page.getByTestId('phone-input');
        this.commentInput = page.getByTestId('comment-input');
        this.orderCreatedOkButton = page.getByTestId('orderSuccessfullyCreated-popup-ok-button');
        this.phoneInputError = page.getByTestId('phone-input-error');
        this.searchOrderInput = page.getByTestId('searchOrder-input');
        this.searchOrderSubmitButton = page.getByTestId('searchOrder-submitButton');
    }
    async fillOrderIdAndSearch (orderId: string): Promise<OrderNotFoundPage> {
        await this.statusButton.click();
        await this.fillElement(this.searchOrderInput, orderId);
        await this.clickElement(this.searchOrderSubmitButton);
        return new OrderNotFoundPage(this.page)
    }
}