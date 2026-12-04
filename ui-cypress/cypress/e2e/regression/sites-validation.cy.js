import SitesPage from "../../pages/SitesPage";
import { buildRule } from "../../support/factories";

describe("Regression - site form validation", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/sites", { statusCode: 200, body: [] }).as("getSites");
    cy.intercept("POST", "**/api/sites", (req) => {
      req.reply({ statusCode: 201, body: buildRule(req.body) });
    }).as("createSite");
    cy.fixture("invalidDomains").as("invalidDomains");
    cy.visitPopup({ token: "valid-token" });
  });

  it("UI-RG-05 [Negative][EP] every invalid domain from the fixture is rejected without calling the API", () => {
    cy.get("@invalidDomains").then((cases) => {
      cases.forEach(({ value }) => {
        SitesPage.addSite({ domain: value });
        SitesPage.message.should("have.text", "Escribe un sitio válido, por ejemplo youtube.com.");
      });
    });

    SitesPage.items.should("have.length", 0);
    cy.get("@createSite.all").should("have.length", 0);
  });

  it("UI-RG-06 [Edge][BVA] a limit of 0 minutes is rejected and a limit of 1 minute is accepted", () => {
    SitesPage.addSite({ domain: "youtube.com", limit: 0 });
    SitesPage.message.should("have.text", "El límite debe ser de al menos 1 minuto.");
    cy.get("@createSite.all").should("have.length", 0);

    SitesPage.addSite({ domain: "youtube.com", limit: 1 });
    cy.wait("@createSite")
      .its("request.body")
      .should("deep.equal", { domain: "youtube.com", mode: "limit", dailyLimitMinutes: 1 });
    SitesPage.item("youtube.com").find(SitesPage.selectors.status).should("have.text", "0 de 1 min hoy");
  });
});
