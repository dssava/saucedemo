// Expected catalog data (verified against the live site).
export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  onesie: 'Sauce Labs Onesie',
} as const;

export const CATALOG_SIZE = 6;

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';
