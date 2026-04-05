class CartPage {
  getTitle() {
    return cy.get('[data-test="title"]');
  }

  getCartItems() {
    return cy.get(".cart_item");
  }

  getCartItemByName(productName) {
    return cy.contains(".inventory_item_name", productName)
      .closest(".cart_item");
  }

  removeProduct(productName) {
    this.getCartItemByName(productName)
      .find("button")
      .contains("Remove")
      .click();
  }

  proceedToCheckout() {
    cy.get('[data-test="checkout"]').click();
  }
}

export default new CartPage();
