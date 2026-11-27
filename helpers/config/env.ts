import 'dotenv/config';

// Public demo values as defaults; anything can be overridden via .env / CI env.
const get = (key: string, fallback: string): string => process.env[key] || fallback;

export const env = {
  uiUrl: get('UI_URL', 'https://www.saucedemo.com'),
  uiUser: get('UI_USER', 'standard_user'),
  uiPassword: get('UI_PASSWORD', 'secret_sauce'),
  apiUrl: get('API_URL', 'https://restful-booker.herokuapp.com'),
  apiUser: get('API_USER', 'admin'),
  apiPassword: get('API_PASSWORD', 'password123'),
};
