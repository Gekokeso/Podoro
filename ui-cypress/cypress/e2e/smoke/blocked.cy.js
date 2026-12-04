// SMOKE - página de bloqueo.
import BlockedPage from "../../pages/BlockedPage";

describe("Smoke - blocked page", () => {
  beforeEach(() => cy.visitBlocked("youtube.com"));

  it("UI-SM-05 [Positive][EP] the blocked page names the blocked site", () => {
    BlockedPage.title.should("contain.text", "Sitio bloqueado");
    BlockedPage.site.should("have.text", "youtube.com");
  });
});
