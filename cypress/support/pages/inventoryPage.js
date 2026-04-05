class InventoryPage {
  getTitle() {
    return cy.get('[data-test="title"]');
  }

  getInventoryItems() {
    return cy.get('[data-test="inventory-item"]');
  }

  getInventoryItemByName(productName) {
    return cy.contains('[data-test="inventory-item-name"]', productName)
      .closest('[data-test="inventory-item"]');
  }

  addProductToCart(productName) {
    this.getInventoryItemByName(productName)
      .find("button")
      .contains("Add to cart")
      .click();
  }

  removeProductFromCart(productName) {
    this.getInventoryItemByName(productName)
      .find("button")
      .contains("Remove")
      .click();
  }

  openCart() {
    cy.get('[data-test="shopping-cart-link"]').click();
  }

  getCartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]');
  }

  sortBy(optionValue) {
    cy.get('[data-test="product-sort-container"]').select(optionValue);
  }
}

export default new InventoryPage();
