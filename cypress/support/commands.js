Cypress.Commands.add("login", (username = Cypress.env("user"), password = Cypress.env("password")) => {
  cy.visit("/");
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password, { log: false });
  cy.get('[data-test="login-button"]').click();
});
