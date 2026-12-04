import LoginPage from "../../pages/LoginPage";
import SitesPage from "../../pages/SitesPage";

describe("Regression - auth", () => {
  beforeEach(() => {
    cy.fixture("users").as("fx");
    cy.intercept("GET", "**/api/sites", { statusCode: 200, body: [] }).as("getSites");
    cy.visitPopup();
  });

  it("UI-RG-01 [Negative][EP] submitting empty fields shows a validation message and sends nothing", () => {
    cy.intercept("POST", "**/api/users/login", { statusCode: 200, body: {} }).as("login");

    LoginPage.submit();

    LoginPage.message.should("have.text", "Completa todos los campos.");
    LoginPage.view.should("be.visible");
    cy.get("@login.all").should("have.length", 0);
  });

  it("UI-RG-02 [Positive][EP] registering a new user opens the sites view and stores the session", () => {
    cy.intercept("POST", "**/api/users", (req) => {
      req.reply({ statusCode: 201, body: { _id: "u1", name: req.body.name, email: req.body.email, token: "token-abc" } });
    }).as("register");

    cy.get("@fx").then(({ newUser }) => {
      LoginPage.toggleMode();
      LoginPage.fill(newUser);
      LoginPage.submit();

      cy.wait("@register").its("request.body").should("deep.equal", newUser);
    });

    SitesPage.view.should("be.visible");
    cy.window().its("chrome.__store.token").should("eq", "token-abc");
  });
});
