import { APIRequestContext } from '@playwright/test';

export class AuthAPI {
  constructor(private readonly api: APIRequestContext) {}

  login(username: string, password: string) {
    return this.api.post('/auth/login', { data: { username, password } });
  }

  me(accessToken?: string) {
    return this.api.get('/auth/me', {
      headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
    });
  }
}
