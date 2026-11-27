import { PRODUCTS } from '../../helpers/constants/products';
import { expect, test } from '../../helpers/fixtures/test';
import { cartItems, clickRemoveInCart, readCartItemNames } from '../../helpers/ui/pages/cart.page';
import { cartBadge, clickAddToCart, clickCartIcon } from '../../helpers/ui/pages/inventory.page';

test.describe('cart', () => {
  test('TC-UI-07 added products appear in the cart and badge', async ({ loggedIn: page }) => {
    await clickAddToCart(page, PRODUCTS.backpack);
    await clickAddToCart(page, PRODUCTS.bikeLight);
    await expect(cartBadge(page)).toHaveText('2');

    await clickCartIcon(page);
    await expect(cartItems(page)).toHaveCount(2);
    expect(await readCartItemNames(page)).toEqual([PRODUCTS.backpack, PRODUCTS.bikeLight]);
  });

  test('TC-UI-08 removing the last product empties the cart', async ({ loggedIn: page }) => {
    await clickAddToCart(page, PRODUCTS.onesie);
    await clickCartIcon(page);
    await clickRemoveInCart(page, PRODUCTS.onesie);
    await expect(cartItems(page)).toHaveCount(0);
    await expect(cartBadge(page)).toBeHidden();
  });
});
