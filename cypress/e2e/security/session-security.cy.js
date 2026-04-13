describe("Security | Session handling", () => {
  it("should redirect direct access to inventory when the session is missing", () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit("/inventory.html", { failOnStatusCode: false });

    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
    cy.get('[data-test="login-button"]').should("be.visible");
  });

  it("should block stale navigation after logout", () => {
    cy.login();

    cy.get("#react-burger-menu-btn").click();
    cy.get('[data-test="logout-sidebar-link"]').click();

    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
    cy.visit("/inventory.html", { failOnStatusCode: false });
    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
  });
});
