class LoginPage {
  selectors = {
    view: "[data-cy=auth-view]",
    title: "[data-cy=auth-title]",
    nameField: "[data-cy=name-field]",
    name: "[data-cy=name-input]",
    email: "[data-cy=email-input]",
    password: "[data-cy=password-input]",
    submit: "[data-cy=auth-submit]",
    toggle: "[data-cy=auth-toggle]",
    message: "[data-cy=auth-message]",
  };

  get view() { return cy.get(this.selectors.view); }
  get title() { return cy.get(this.selectors.title); }
  get nameField() { return cy.get(this.selectors.nameField); }
  get submitButton() { return cy.get(this.selectors.submit); }
  get message() { return cy.get(this.selectors.message); }

  toggleMode() { cy.get(this.selectors.toggle).click(); }

  fill({ name, email, password }) {
    if (name) cy.get(this.selectors.name).clear().type(name);
    if (email) cy.get(this.selectors.email).clear().type(email);
    if (password) cy.get(this.selectors.password).clear().type(password, { log: false }); 
  }

  submit() { cy.get(this.selectors.submit).click(); }

  login(credentials) {
    this.fill(credentials);
    this.submit();
  }
}

export default new LoginPage();
