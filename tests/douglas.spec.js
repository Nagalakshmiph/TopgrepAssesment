const { test } = require('@playwright/test');
const { DouglasPage } = require('../pages/douglasPage');
const filters = require('../tests/test-data.json');

test.describe('Douglas Parfum Listing', () => {

  for (const data of filters) {
    test(`List products for filter: ${data.criteria}`, async ({ page }) => {
      const douglas = new DouglasPage(page);

      await douglas.navigate();
      await douglas.acceptCookies();
      await douglas.clickParfum();
      await douglas.applyFilter(data.criteria);
      await douglas.listProducts();
    });
  }
});
