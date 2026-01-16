class DouglasPage {
  constructor(page) {
    this.page = page;

    // Locators
   this.acceptCookiesBtn = page.locator('[data-testid="uc-accept-all-button"]');

    this.parfumMenu = page.locator("#navigation-main-entry-1");
    this.productCards = page.locator('//div[@data-testid="product-tile"]//div[@class="text top-brand"]');
    this.alleFilter = page.locator('//div[@class="quick-filter-menu"]/div/span')
    this.SaleCheckbox = page.locator('#Sale')
    this.NeuCheckbox = page.locator('#NEU')
    this.Aktionen = page.getByText('Aktionen')
  }

  async navigate() {
    await this.page.goto('https://www.douglas.de/de', {
      waitUntil: 'domcontentloaded'
    });
  }

  async acceptCookies() {
      await this.acceptCookiesBtn.waitFor({ state: 'visible', timeout: 10000 });

    if (await this.acceptCookiesBtn.isVisible()) {
      await this.acceptCookiesBtn.click();
    }
  }

  async clickParfum() {
    await this.parfumMenu.dblclick();

  }

  async applyFilter(filterName) {
    // await this.alleFilter.waitFor({ state: 'visible', timeout: 15000 });
    await this.alleFilter.click({force : true})
    await this.Aktionen.click()
    //check box 
    await this.page.locator(`//input[@type="checkbox"][@id="${filterName}"]`).check()
  }

  async listProducts() {
  


      const count = await this.productCards.count();

    if(count>0){

      console.log(`Total products found: ${count}`);

    for (let i = 0; i < count; i++) {
      const product = this.productCards.nth(i);
      const name = await product.textContent();
      console.log(`Product ${i + 1}: ${name}`);
    }
    }
    else {
      
       console.log(`Total products found: ${count}`);

    }
  
    
  }
}

module.exports = { DouglasPage };
