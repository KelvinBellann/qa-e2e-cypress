import inventoryPage from "../../support/pages/inventoryPage";
import cartPage from "../../support/pages/cartPage";
import checkoutPage from "../../support/pages/checkoutPage";

describe("Checkout", () => {
  let products;
  let users;

  beforeEach(() => {
    cy.fixture("products").then((productData) => {
      products = productData;
    });

    cy.fixture("users").then((userData) => {
      users = userData;
    });

    cy.login();
  });

  it("deve realizar checkout com sucesso", () => {
    inventoryPage.addProductToCart(products.backpack.name);
    inventoryPage.openCart();

    cartPage.getCartItemByName(products.backpack.name).should("be.visible");
    cartPage.proceedToCheckout();

    checkoutPage.fillCustomerInformation(users.checkoutUser);
    checkoutPage.continue();

    checkoutPage.getOverviewTitle().should("have.text", "Checkout: Overview");
    cy.contains('[data-test="inventory-item-name"]', products.backpack.name).should("be.visible");
    cy.contains('[data-test="subtotal-label"]', products.backpack.price).should("be.visible");

    checkoutPage.finish();

    checkoutPage.getCompleteHeader().should("have.text", "Thank you for your order!");
    checkoutPage
      .getCompleteText()
      .should("contain.text", "Your order has been dispatched");
  });
});
