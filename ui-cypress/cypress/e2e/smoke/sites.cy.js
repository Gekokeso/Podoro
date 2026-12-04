// SMOKE - sitios. Usa el API REAL de pruebas (puerto 5001).
import SitesPage from "../../pages/SitesPage";

describe("Smoke - sites (real test API)", () => {
  beforeEach(() => {
    cy.registerUser().then((user) => {
      cy.visitPopup({ token: user.token, user: { name: user.name, email: user.email } });
    });
    cy.intercept("POST", "**/api/sites").as("createSite");   // solo observa: la petición llega al API real
  });

  it("UI-SM-04 [Positive][EP] adding a site creates the rule and lists it with 0 minutes used", () => {
    SitesPage.addSite({ domain: "youtube.com", limit: 30 });

    cy.wait("@createSite").its("response.statusCode").should("eq", 201);
    SitesPage.items.should("have.length", 1);
    SitesPage.item("youtube.com")
      .find(SitesPage.selectors.status)
      .should("have.text", "0 de 30 min hoy");
  });
});
