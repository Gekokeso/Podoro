class SitesPage {
  selectors = {
    view: "[data-cy=main-view]",
    list: "[data-cy=site-list]",
    item: "[data-cy=site-item]",
    domainText: "[data-cy=site-domain]",
    status: "[data-cy=site-status]",
    bar: "[data-cy=site-bar]",
    toggle: "[data-cy=site-toggle]",
    remove: "[data-cy=site-delete]",
    empty: "[data-cy=empty-state]",
    domainInput: "[data-cy=domain-input]",
    mode: "[data-cy=mode-select]",
    limitField: "[data-cy=limit-field]",
    limit: "[data-cy=limit-input]",
    add: "[data-cy=add-site-submit]",
    message: "[data-cy=main-message]",
  };

  get view() { return cy.get(this.selectors.view); }
  get items() { return cy.get(this.selectors.item); }
  get empty() { return cy.get(this.selectors.empty); }
  get message() { return cy.get(this.selectors.message); }
  get limitField() { return cy.get(this.selectors.limitField); }

  item(domain) { return cy.contains(this.selectors.item, domain); }

  addSite({ domain, mode = "limit", limit }) {
    cy.get(this.selectors.domainInput).clear();
    if (domain) cy.get(this.selectors.domainInput).type(domain);
    cy.get(this.selectors.mode).select(mode);
    if (limit !== undefined) cy.get(this.selectors.limit).clear().type(String(limit));
    cy.get(this.selectors.add).click();
  }
}

export default new SitesPage();
