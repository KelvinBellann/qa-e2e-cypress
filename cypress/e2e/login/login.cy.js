import loginPage from "../../support/pages/loginPage";
import inventoryPage from "../../support/pages/inventoryPage";

describe("Login", () => {
  let users;

  beforeEach(() => {
    cy.fixture("users").then((fixtureData) => {
      users = fixtureData;
    });

    loginPage.visit();
  });

  it("deve realizar login com sucesso usando credenciais validas", () => {
    loginPage.login(users.validUser.username, users.validUser.password);

    cy.url().should("include", "/inventory.html");
    inventoryPage.getTitle().should("have.text", "Products");
    inventoryPage.getInventoryItems().should("have.length.greaterThan", 0);
  });

  it("deve exibir mensagem de erro ao tentar login invalido", () => {
    loginPage.login(users.invalidUser.username, users.invalidUser.password);

    loginPage
      .getErrorMessage()
      .should("be.visible")
      .and("contain.text", "Username and password do not match");
    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
  });
});
