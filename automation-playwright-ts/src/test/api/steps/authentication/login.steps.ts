import { When } from '@cucumber/cucumber';
import { AuthAPI } from '../../../../api/AuthAPI';
import { CustomWorld } from '../../../../support/world';

When('I log in via API with username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
  this.response = await new AuthAPI(this.api).login(username, password);
});
