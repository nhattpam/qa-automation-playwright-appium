import { When } from '@cucumber/cucumber';
import { InventoryAPI } from '../../../../api/InventoryAPI';
import { CustomWorld } from '../../../../support/world';

When('I request the inventory list', async function (this: CustomWorld) {
  this.response = await new InventoryAPI(this.api).getInventory();
});
