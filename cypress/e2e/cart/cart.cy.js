import inventoryPage from "../../support/pages/inventoryPage";
import cartPage from "../../support/pages/cartPage";

describe("Cart", () => {
  let products;

  beforeEach(() => {
    cy.fixture("products").then((fixtureData) => {
      products = fixtureData;
    });

    cy.login();
  });

  it("deve adicionar um produto ao carrinho com sucesso", () => {
    inventoryPage.addProductToCart(products.backpack.name);
    inventoryPage.openCart();

    cartPage.getTitle().should("have.text", "Your Cart");
    cartPage.getCartItems().should("have.length", 1);
    cartPage.getCartItemByName(products.backpack.name).should("be.visible");
  });

  it("deve remover um produto do carrinho com sucesso", () => {
    inventoryPage.addProductToCart(products.backpack.name);
    inventoryPage.openCart();

    cartPage.removeProduct(products.backpack.name);

    cartPage.getCartItems().should("have.length", 0);
    cy.get('[data-test="shopping-cart-badge"]').should("not.exist");
  });
});
