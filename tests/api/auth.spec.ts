import { requestAuthToken } from '../../helpers/api/auth.api';
import { expect, test } from '../../helpers/fixtures/test';

test('TC-API-06 bad credentials yield no token', async ({ request }) => {
  const res = await requestAuthToken(request, 'nobody', 'wrong');
  // Quirk: API returns 200 with a reason instead of 401 (README BUG-01)
  expect(await res.json()).toEqual({ reason: 'Bad credentials' });
});
