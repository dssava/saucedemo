/** 'Item total: $29.99' -> 29.99 */
export const parseMoney = (text: string): number => Number(text.replace(/[^0-9.]/g, ''));
