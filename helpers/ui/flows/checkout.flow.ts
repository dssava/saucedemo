import type { Page } from '@playwright/test';
import type { CheckoutInfo } from '../../constants/checkout';
import { clickCheckout } from '../pages/cart.page';
import { clickContinue, fillFirstName, fillLastName, fillPostalCode } from '../pages/checkout.page';
import { clickAddToCart, clickCartIcon } from '../pages/inventory.page';

/** Add one product, open the cart and press Checkout. */
export const startCheckout = async (page: Page, product: string): Promise<void> => {
  await clickAddToCart(page, product);
  await clickCartIcon(page);
  await clickCheckout(page);
};

export const fillCheckoutInfo = async (page: Page, info: CheckoutInfo): Promise<void> => {
  await fillFirstName(page, info.firstName);
  await fillLastName(page, info.lastName);
  await fillPostalCode(page, info.postalCode);
};

export const submitCheckoutInfo = async (page: Page, info: CheckoutInfo): Promise<void> => {
  await fillCheckoutInfo(page, info);
  await clickContinue(page);
};
