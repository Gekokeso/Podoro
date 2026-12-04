jest.mock("@sut/backend/models/siteRulesModel");

const SiteRule = require("@sut/backend/models/siteRulesModel");
const { updateSite, deleteSite } = require("@sut/backend/controllers/sitesController");
const { buildRule, mockReq, mockRes } = require("../../fixtures/factories");

describe("Regression - sitesController", () => {
  let res;
  beforeEach(() => { res = mockRes(); });   

  test("UT-RG-11 [Positive][EP] deleteSite on an own rule deletes it and returns its id", async () => {
    const rule = buildRule({ user: "user1" });
    SiteRule.findById.mockResolvedValue(rule);

    await deleteSite(mockReq({ params: { id: "r1" }, user: { id: "user1" } }), res);

    expect(rule.deleteOne).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ id: "r1" });
  });

  test.failing("UT-RG-12 [Negative][Decision table] DEFECT D1: updateSite must reject a rule owned by another user", async () => {
    SiteRule.findById.mockResolvedValue(buildRule({ user: "user2" }));
    SiteRule.findByIdAndUpdate.mockResolvedValue(buildRule());
    const req = mockReq({ params: { id: "r1" }, body: { enabled: false }, user: { id: "user1" } });

    await expect(updateSite(req, res)).rejects.toThrow("No autorizado");
  });
});
