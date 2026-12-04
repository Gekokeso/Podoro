import LoginPage from "../../pages/LoginPage";
import SitesPage from "../../pages/SitesPage";
import { buildRule } from "../../support/factories";

describe("Regression - resilience", () => {
  it("UI-RG-03 [Negative][Error guessing] an expired token (401) sends the user back to login and clears the session", () => {
    cy.intercept("GET", "**/api/sites", {
      statusCode: 401,
      body: { message: "No autorizado: token inválido o vencido" },
    }).as("getSites");

    cy.visitPopup({ token: "expired-token" });
    cy.wait("@getSites");

    LoginPage.view.should("be.visible");
    SitesPage.view.should("not.be.visible");
    cy.window().its("chrome.__store").should("not.have.property", "token");
  });

  it("UI-RG-04 [Edge][Error guessing] with no connection the popup shows the saved rules and a warning", () => {
    const savedRule = buildRule({ domain: "reddit.com" });
    cy.intercept("GET", "**/api/sites", { forceNetworkError: true }).as("getSites");

    cy.visitPopup({ token: "valid-token", rules: [savedRule] });

    SitesPage.message.should("have.text", "Sin conexión: mostrando los datos guardados.");
    SitesPage.item("reddit.com").should("be.visible");
  });
});
