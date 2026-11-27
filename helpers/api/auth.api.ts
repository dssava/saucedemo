import type { APIRequestContext, APIResponse } from '@playwright/test';

export const requestAuthToken = (request: APIRequestContext, username: string, password: string): Promise<APIResponse> =>
  request.post('/auth', { data: { username, password } });
