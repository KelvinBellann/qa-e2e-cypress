import loginPage from "../../support/pages/loginPage";
import { securityPayloads } from "../../support/security";

describe("Security | Authentication", () => {
  it("should reject injection-like credentials with a generic error", () => {
    loginPage.visit();
    loginPage.login(securityPayloads.sqlInjection, securityPayloads.xss);

    loginPage
      .getErrorMessage()
      .should("be.visible")
      .and("contain.text", "Username and password do not match");
    loginPage.getErrorMessage().should("not.contain.text", "secret_sauce");
  });

  it("should keep the locked out user blocked", () => {
    cy.fixture("users").then((users) => {
      loginPage.visit();
      loginPage.login(users.lockedOutUser.username, users.lockedOutUser.password);

      loginPage
        .getErrorMessage()
        .should("be.visible")
        .and("contain.text", "Sorry, this user has been locked out.");
    });
  });
});
