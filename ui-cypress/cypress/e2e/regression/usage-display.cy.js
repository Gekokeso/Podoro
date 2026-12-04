import SitesPage from "../../pages/SitesPage";
import { buildRule, usageKey } from "../../support/factories";

describe("Regression - usage display", () => {
  const rule = buildRule({ domain: "youtube.com", dailyLimitMinutes: 30 });  

  beforeEach(() => {
    cy.intercept("GET", "**/api/sites", { statusCode: 200, body: [rule] }).as("getSites");
  });

  const visitWithUsage = (seconds) =>
    cy.visitPopup({ token: "valid-token", usage: { [usageKey("youtube.com")]: seconds } });

  it("UI-RG-10 [Edge][BVA] the bar is normal below 80 %, warns at 80 % and is full at 100 %", () => {
    visitWithUsage(1439);                                   
    SitesPage.item("youtube.com").find(SitesPage.selectors.status).should("have.text", "23 de 30 min hoy");
    SitesPage.item("youtube.com").find(SitesPage.selectors.bar)
      .should("not.have.class", "warn")
      .and("not.have.class", "full");

    visitWithUsage(1440);                                   
    SitesPage.item("youtube.com").find(SitesPage.selectors.status).should("have.text", "24 de 30 min hoy");
    SitesPage.item("youtube.com").find(SitesPage.selectors.bar).should("have.class", "warn");

    visitWithUsage(1800);                                   
    SitesPage.item("youtube.com").find(SitesPage.selectors.status).should("have.text", "Límite alcanzado (30 min)");
    SitesPage.item("youtube.com").find(SitesPage.selectors.bar).should("have.class", "full");
  });
});
