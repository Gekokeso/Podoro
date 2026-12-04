import SitesPage from "../../pages/SitesPage";
import { buildRule } from "../../support/factories";

describe("Regression - site CRUD", () => {
  let rule;

  beforeEach(() => {
    rule = buildRule({ _id: "r1", domain: "youtube.com" });
    cy.intercept("GET", "**/api/sites", { statusCode: 200, body: [rule] }).as("getSites");
    cy.visitPopup({ token: "valid-token" });
    SitesPage.items.should("have.length", 1);
  });

  it("UI-RG-07 [Positive][Decision table] block mode hides the limit field and lists the site as always blocked", () => {
    cy.intercept("POST", "**/api/sites", (req) => {
      req.reply({ statusCode: 201, body: buildRule(req.body) });
    }).as("createSite");

    cy.get(SitesPage.selectors.mode).select("block");
    SitesPage.limitField.should("not.be.visible");
    SitesPage.addSite({ domain: "twitter.com", mode: "block" });

    cy.wait("@createSite").its("request.body.mode").should("eq", "block");
    SitesPage.item("twitter.com").find(SitesPage.selectors.status).should("have.text", "Bloqueado siempre");
  });

  it("UI-RG-08 [Positive][EP] the switch disables a rule: sends enabled=false and greys the row out", () => {
    cy.intercept("PUT", "**/api/sites/r1", { statusCode: 200, body: { ...rule, enabled: false } }).as("updateSite");

    SitesPage.item("youtube.com").find(SitesPage.selectors.toggle).click();

    cy.wait("@updateSite").its("request.body").should("deep.equal", { enabled: false });
    SitesPage.item("youtube.com").should("have.class", "off");
    SitesPage.item("youtube.com").find(SitesPage.selectors.toggle).should("not.be.checked");
  });

  it("UI-RG-09 [Positive][EP] removing the only site empties the list and shows the empty state", () => {
    cy.intercept("DELETE", "**/api/sites/r1", { statusCode: 200, body: { id: "r1" } }).as("deleteSite");

    SitesPage.item("youtube.com").find(SitesPage.selectors.remove).click();

    cy.wait("@deleteSite");
    SitesPage.items.should("have.length", 0);
    SitesPage.empty.should("be.visible");
  });
});
