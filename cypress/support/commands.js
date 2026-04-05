const selectors = {
  username: '[data-test="username"]',
  password: '[data-test="password"]',
  loginButton: '[data-test="login-button"]'
};

Cypress.Commands.add("login", (username = Cypress.env("user"), password = Cypress.env("password")) => {
  cy.visit("/");
  cy.get(selectors.username).clear().type(username);
  cy.get(selectors.password).clear().type(password, { log: false });
  cy.get(selectors.loginButton).click();
  cy.url().should("include", "/inventory.html");
});
