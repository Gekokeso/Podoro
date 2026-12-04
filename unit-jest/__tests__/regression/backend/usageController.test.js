jest.mock("@sut/backend/models/usageModel");

const Usage = require("@sut/backend/models/usageModel");
const { addUsage } = require("@sut/backend/controllers/usageController");
const { mockReq, mockRes } = require("../../fixtures/factories");

describe("Regression - usageController", () => {
  let res;
  beforeEach(() => { res = mockRes(); });   

  test("UT-RG-13 [Positive][EP] addUsage adds seconds atomically with $inc and upsert", async () => {
    const saved = { domain: "youtube.com", seconds: 30 };
    Usage.findOneAndUpdate.mockResolvedValue(saved);
    const body = { domain: "youtube.com", date: "2026-11-11", seconds: 30 };

    await addUsage(mockReq({ body, user: { id: "user1" } }), res);

    expect(Usage.findOneAndUpdate).toHaveBeenCalledWith(
      { user: "user1", domain: "youtube.com", date: "2026-11-11" },
      { $inc: { seconds: 30 } },
      { upsert: true, new: true }
    );
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(saved);
  });
});
