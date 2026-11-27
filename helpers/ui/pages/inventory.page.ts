import type { Locator, Page } from '@playwright/test';
import type { SortOption } from '../../constants/products';
import { parseMoney } from '../../utils/money';
import { testIdSlug } from '../../utils/test-id';

export const productCards = (page: Page): Locator => page.getByTestId('inventory-item');

export const cartBadge = (page: Page): Locator => page.getByTestId('shopping-cart-badge');

export const selectSortOption = async (page: Page, option: SortOption): Promise<void> => {
  await page.getByTestId('product-sort-container').selectOption(option);
};

export const readProductNames = (page: Page): Promise<string[]> =>
  page.getByTestId('inventory-item-name').allTextContents();

export const readProductPrices = async (page: Page): Promise<number[]> =>
  (await page.getByTestId('inventory-item-price').allTextContents()).map(parseMoney);

export const clickAddToCart = (page: Page, product: string): Promise<void> =>
  page.getByTestId(`add-to-cart-${testIdSlug(product)}`).click();

export const clickRemoveFromCart = (page: Page, product: string): Promise<void> =>
  page.getByTestId(`remove-${testIdSlug(product)}`).click();

export const clickCartIcon = (page: Page): Promise<void> => page.getByTestId('shopping-cart-link').click();
