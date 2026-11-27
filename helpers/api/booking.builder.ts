import type { Booking } from './types';

/** Valid booking with unique data; override only what a test cares about. */
export const buildBooking = (overrides: Partial<Booking> = {}): Booking => ({
  firstname: 'Test',
  lastname: `User${Date.now()}`,
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2030-01-01', checkout: '2030-01-05' },
  additionalneeds: 'Breakfast',
  ...overrides,
});
