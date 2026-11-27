/** 'Sauce Labs Backpack' -> 'sauce-labs-backpack' (suffix of the site's data-test ids). */
export const testIdSlug = (product: string): string => product.toLowerCase().replace(/\s+/g, '-');
