// SMOKE - acceso. Usa el API REAL de pruebas (puerto 5001): npm run start:test
import LoginPage from "../../pages/LoginPage";
import SitesPage from "../../pages/SitesPage";

describe("Smoke - login (real test API)", () => {
  beforeEach(() => {
    cy.registerUser().as("user");     // usuario nuevo en la BD de pruebas (comando + fábrica)
    cy.fixture("users").as("fx");     // datos fijos
    cy.visitPopup();                  // sin token -> vista de acceso
  });

  it("UI-SM-01 [Positive][EP] valid login opens the sites view and stores the token", () => {
    cy.get("@user").then((user) => {
      LoginPage.login({ email: user.email, password: user.password });
    });

    SitesPage.view.should("be.visible");
    cy.contains("h1", "Mis sitios").should("be.visible");
    SitesPage.empty.should("be.visible");
    LoginPage.view.should("not.be.visible");
    cy.window().its("chrome.__store.token").should("be.a", "string");
  });

  it("UI-SM-02 [Negative][EP] wrong password shows an error and stays on the login view", () => {
    cy.get("@user").then((user) => {
      cy.get("@fx").then((fx) => {
        LoginPage.login({ email: user.email, password: fx.wrongPassword });
      });
    });

    LoginPage.message.should("have.text", "Correo o contraseña incorrectos");
    LoginPage.view.should("be.visible");
    SitesPage.view.should("not.be.visible");
  });
});

describe("Smoke - access view", () => {
  beforeEach(() => cy.visitPopup());

  it("UI-SM-03 [Positive][State transition] the toggle switches between login and register mode", () => {
    LoginPage.title.should("have.text", "Inicia sesión");
    LoginPage.nameField.should("not.be.visible");

    LoginPage.toggleMode();
    LoginPage.title.should("have.text", "Crea tu cuenta");
    LoginPage.nameField.should("be.visible");
    LoginPage.submitButton.should("have.text", "Crear cuenta");

    LoginPage.toggleMode();
    LoginPage.title.should("have.text", "Inicia sesión");
    LoginPage.nameField.should("not.be.visible");
  });
});
