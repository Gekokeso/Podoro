import BlockedPage from "../../pages/BlockedPage";

describe("Regression - blocked page", () => {
  it("UI-RG-11 [Edge][Error guessing] the site parameter is shown as plain text and a missing parameter shows nothing", () => {
    const payload = "<script>alert(1)</script>";

    cy.visitBlocked(payload);
    BlockedPage.site.should("have.text", payload);       
    cy.get("strong script").should("not.exist");

    cy.visitBlocked();                                   
    BlockedPage.site.should("have.text", "");
  });
});
