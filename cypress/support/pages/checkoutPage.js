class CheckoutPage {
  fillCustomerInformation({ firstName, lastName, postalCode }) {
    cy.get('[data-test="firstName"]').clear().type(firstName);
    cy.get('[data-test="lastName"]').clear().type(lastName);
    cy.get('[data-test="postalCode"]').clear().type(postalCode);
  }

  continue() {
    cy.get('[data-test="continue"]').click();
  }

  finish() {
    cy.get('[data-test="finish"]').click();
  }

  getOverviewTitle() {
    return cy.get('[data-test="title"]');
  }

  getCompleteHeader() {
    return cy.get('[data-test="complete-header"]');
  }

  getCompleteText() {
    return cy.get('[data-test="complete-text"]');
  }
}

export default new CheckoutPage();
