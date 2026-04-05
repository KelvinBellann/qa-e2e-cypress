import inventoryPage from "../../support/pages/inventoryPage";

describe("Inventory", () => {
  let products;

  beforeEach(() => {
    cy.fixture("products").then((fixtureData) => {
      products = fixtureData;
    });

    cy.login();
  });

  it("deve validar a listagem basica de produtos e a ordenacao disponivel", () => {
    inventoryPage.getTitle().should("have.text", "Products");
    inventoryPage.getInventoryItems().should("have.length", 6);
    inventoryPage.getInventoryItemByName(products.backpack.name).should("be.visible");
    inventoryPage.getInventoryItemByName(products.bikeLight.name).should("be.visible");

    inventoryPage.sortBy("az");

    cy.get('[data-test="inventory-item-name"]')
      .first()
      .should("have.text", "Sauce Labs Backpack");
  });

  it("deve adicionar um produto ao carrinho a partir da listagem", () => {
    inventoryPage.addProductToCart(products.backpack.name);

    inventoryPage.getCartBadge().should("have.text", "1");
    inventoryPage
      .getInventoryItemByName(products.backpack.name)
      .find("button")
      .should("have.text", "Remove");
  });
});
