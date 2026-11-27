import { expect, test as base, type Page } from '@playwright/test';
import { env } from '../config/env';
import { requestAuthToken } from '../api/auth.api';
import { buildBooking } from '../api/booking.builder';
import { createBooking, deleteBooking } from '../api/booking.api';
import type { CreatedBooking } from '../api/types';
import { loginAsDefaultUser } from '../ui/flows/login.flow';

interface Fixtures {
  /** Page with standard_user already logged in (catalog is open). */
  loggedIn: Page;
  /** Valid API token. */
  authToken: string;
  /** A booking created for the test and removed in teardown (idempotent). */
  booking: CreatedBooking;
}

export const test = base.extend<Fixtures>({
  loggedIn: async ({ page }, use) => {
    await loginAsDefaultUser(page);
    await expect(page).toHaveURL(/inventory\.html/);
    await use(page);
  },

  authToken: async ({ request }, use) => {
    const res = await requestAuthToken(request, env.apiUser, env.apiPassword);
    expect(res.ok(), 'auth request failed').toBeTruthy();
    const { token } = (await res.json()) as { token?: string };
    expect(token, 'auth returned no token').toBeTruthy();
    await use(token as string);
  },

  booking: async ({ request, authToken }, use) => {
    const res = await createBooking(request, buildBooking());
    expect(res.status()).toBe(200);
    const created = (await res.json()) as CreatedBooking;
    await use(created);
    await deleteBooking(request, created.bookingid, authToken); // may already be deleted by the test
  },
});

export { expect };
