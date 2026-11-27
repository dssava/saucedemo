import type { Locator, Page } from '@playwright/test';
import { testIdSlug } from '../../utils/test-id';

export const cartItems = (page: Page): Locator => page.getByTestId('inventory-item');

export const readCartItemNames = (page: Page): Promise<string[]> =>
  page.getByTestId('inventory-item-name').allTextContents();

export const clickRemoveInCart = (page: Page, product: string): Promise<void> =>
  page.getByTestId(`remove-${testIdSlug(product)}`).click();

export const clickCheckout = (page: Page): Promise<void> => page.getByTestId('checkout').click();
