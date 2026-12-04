import { createChromeStub } from "./chromeStub";
import { buildUser, buildRule } from "./factories";

Cypress.Commands.add("visitPopup", (seed = {}) => {
  cy.visit("/popup/popup.html", {
    onBeforeLoad(win) {
      win.PODORO_API_URL = Cypress.env("apiUrl"); 
      Object.defineProperty(win, "chrome", { value: createChromeStub(seed), configurable: true });
    },
  });
});


Cypress.Commands.add("visitBlocked", (site) => {
  const query = site === undefined ? "" : `?site=${encodeURIComponent(site)}`;
  cy.visit(`/blocked.html${query}`);
});


Cypress.Commands.add("registerUser", (overrides = {}) => {
  const user = buildUser(overrides);
  return cy
    .request("POST", `${Cypress.env("apiUrl")}/users`, user)
    .then((res) => ({ ...user, token: res.body.token }));
});

Cypress.Commands.add("createRuleViaApi", (token, overrides = {}) => {
  const { domain, mode, dailyLimitMinutes } = buildRule(overrides);
  return cy
    .request({
      method: "POST",
      url: `${Cypress.env("apiUrl")}/sites`,
      headers: { Authorization: `Bearer ${token}` },
      body: { domain, mode, dailyLimitMinutes },
    })
    .its("body");
});
