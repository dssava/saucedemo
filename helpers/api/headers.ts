/** JSON accept header, plus the auth cookie when a token is given. Never log the result. */
export const buildHeaders = (token?: string): Record<string, string> => ({
  Accept: 'application/json',
  ...(token ? { Cookie: `token=${token}` } : {}),
});
