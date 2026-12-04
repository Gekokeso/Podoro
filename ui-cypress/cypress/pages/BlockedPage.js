class BlockedPage {
  selectors = { title: "[data-cy=blocked-title]", site: "[data-cy=blocked-site]" };

  get title() { return cy.get(this.selectors.title); }
  get site() { return cy.get(this.selectors.site); }
}

export default new BlockedPage();
