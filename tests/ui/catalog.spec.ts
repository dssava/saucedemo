import { CATALOG_SIZE } from '../../helpers/constants/products';
import { expect, test } from '../../helpers/fixtures/test';
import { productCards, readProductNames, readProductPrices, selectSortOption } from '../../helpers/ui/pages/inventory.page';

test.describe('catalog', () => {
  test('TC-UI-04 shows all products', async ({ loggedIn: page }) => {
    await expect(productCards(page)).toHaveCount(CATALOG_SIZE);
  });

  test('TC-UI-05 sorts by name A→Z and Z→A', async ({ loggedIn: page }) => {
    await selectSortOption(page, 'az');
    const az = await readProductNames(page);
    expect(az).toEqual([...az].sort());

    await selectSortOption(page, 'za');
    expect(await readProductNames(page)).toEqual([...az].reverse());
  });

  test('TC-UI-06 sorts by price low→high and high→low', async ({ loggedIn: page }) => {
    await selectSortOption(page, 'lohi');
    const lohi = await readProductPrices(page);
    expect(lohi).toEqual([...lohi].sort((a, b) => a - b));

    await selectSortOption(page, 'hilo');
    expect(await readProductPrices(page)).toEqual([...lohi].reverse());
  });
});
