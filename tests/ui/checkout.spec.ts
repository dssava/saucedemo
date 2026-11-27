import { CHECKOUT_INFO } from '../../helpers/constants/checkout';
import { PRODUCTS } from '../../helpers/constants/products';
import { expect, test } from '../../helpers/fixtures/test';
import { startCheckout, submitCheckoutInfo } from '../../helpers/ui/flows/checkout.flow';
import {
  checkoutError,
  clickContinue,
  clickFinish,
  orderCompleteHeader,
  readSubtotal,
  readTax,
  readTotal,
} from '../../helpers/ui/pages/checkout.page';

test.describe('checkout', () => {
  test('TC-UI-09 completes an order; total = items + tax', async ({ loggedIn: page }) => {
    await startCheckout(page, PRODUCTS.backpack);
    await submitCheckoutInfo(page, CHECKOUT_INFO);

    await expect(page).toHaveURL(/checkout-step-two/);
    expect(await readTotal(page)).toBeCloseTo((await readSubtotal(page)) + (await readTax(page)), 2);

    await clickFinish(page);
    await expect(orderCompleteHeader(page)).toHaveText('Thank you for your order!');
  });

  test('TC-UI-10 empty form is rejected', async ({ loggedIn: page }) => {
    await startCheckout(page, PRODUCTS.backpack);
    await clickContinue(page);
    await expect(checkoutError(page)).toContainText('First Name is required');
  });
});
