import type { Locator, Page } from '@playwright/test';
import { parseMoney } from '../../utils/money';

export const checkoutError = (page: Page): Locator => page.getByTestId('error');

export const orderCompleteHeader = (page: Page): Locator => page.getByTestId('complete-header');

export const fillFirstName = (page: Page, value: string): Promise<void> => page.getByTestId('firstName').fill(value);

export const fillLastName = (page: Page, value: string): Promise<void> => page.getByTestId('lastName').fill(value);

export const fillPostalCode = (page: Page, value: string): Promise<void> => page.getByTestId('postalCode').fill(value);

export const clickContinue = (page: Page): Promise<void> => page.getByTestId('continue').click();

export const clickFinish = (page: Page): Promise<void> => page.getByTestId('finish').click();

export const readSubtotal = async (page: Page): Promise<number> =>
  parseMoney(await page.getByTestId('subtotal-label').innerText());

export const readTax = async (page: Page): Promise<number> => parseMoney(await page.getByTestId('tax-label').innerText());

export const readTotal = async (page: Page): Promise<number> =>
  parseMoney(await page.getByTestId('total-label').innerText());
