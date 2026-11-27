import { buildBooking } from '../../helpers/api/booking.builder';
import { createBooking, deleteBooking, getBooking, updateBooking } from '../../helpers/api/booking.api';
import { expect, test } from '../../helpers/fixtures/test';

test.describe('booking lifecycle', () => {
  test('TC-API-01 auth → create → update → delete → gone', async ({ request, authToken }) => {
    const original = buildBooking();
    let id = 0;

    await test.step('create', async () => {
      const res = await createBooking(request, original);
      expect(res.status()).toBe(200);
      const body = await res.json();
      id = body.bookingid;
      expect(body.booking).toEqual(original);
    });

    await test.step('update', async () => {
      const updated = buildBooking({ firstname: 'Changed', totalprice: 999 });
      const res = await updateBooking(request, id, updated, authToken);
      expect(res.status()).toBe(200);
      expect(await res.json()).toEqual(updated);
      expect(await (await getBooking(request, id)).json()).toEqual(updated);
    });

    await test.step('delete', async () => {
      // restful-booker answers 201 (not 204) on successful delete
      expect((await deleteBooking(request, id, authToken)).status()).toBe(201);
    });

    await test.step('verify gone', async () => {
      expect((await getBooking(request, id)).status()).toBe(404);
    });
  });
});

test.describe('booking negative', () => {
  test('TC-API-02 update without token is forbidden', async ({ request, booking }) => {
    const res = await updateBooking(request, booking.bookingid, buildBooking({ firstname: 'Hacker' }));
    expect(res.status()).toBe(403);
    expect((await (await getBooking(request, booking.bookingid)).json()).firstname).toBe(booking.booking.firstname);
  });

  test('TC-API-03 delete without token is forbidden and booking survives', async ({ request, booking }) => {
    expect((await deleteBooking(request, booking.bookingid)).status()).toBe(403);
    expect((await getBooking(request, booking.bookingid)).status()).toBe(200);
  });

  test('TC-API-04 unknown id returns 404', async ({ request }) => {
    expect((await getBooking(request, 999_999_999)).status()).toBe(404);
  });

  test('TC-API-05 invalid body is not accepted (API answers 500, README BUG-02)', async ({ request }) => {
    const res = await createBooking(request, { firstname: 'OnlyName' } as never);
    expect(res.ok()).toBeFalsy();
    expect(res.status()).toBe(500);
  });
});
