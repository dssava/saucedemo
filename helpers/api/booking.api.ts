import type { APIRequestContext, APIResponse } from '@playwright/test';
import { buildHeaders } from './headers';
import type { Booking } from './types';

export const createBooking = (request: APIRequestContext, booking: Booking): Promise<APIResponse> =>
  request.post('/booking', { data: booking, headers: buildHeaders() });

export const getBooking = (request: APIRequestContext, id: number): Promise<APIResponse> =>
  request.get(`/booking/${id}`, { headers: buildHeaders() });

/** Pass no token to test the unauthorised case. */
export const updateBooking = (
  request: APIRequestContext,
  id: number,
  booking: Booking,
  token?: string,
): Promise<APIResponse> => request.put(`/booking/${id}`, { data: booking, headers: buildHeaders(token) });

/** Pass no token to test the unauthorised case. */
export const deleteBooking = (request: APIRequestContext, id: number, token?: string): Promise<APIResponse> =>
  request.delete(`/booking/${id}`, { headers: buildHeaders(token) });
