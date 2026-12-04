const { errorHandler } = require("@sut/backend/middleware/errorMiddleware");
const { mockRes } = require("../../fixtures/factories");

describe("Regression - errorHandler", () => {
  const originalEnv = process.env.NODE_ENV;
  let res;

  beforeEach(() => { res = mockRes(); });                       
  afterEach(() => { process.env.NODE_ENV = originalEnv; });     

  test("UT-RG-14 [Positive][Branch] the stack trace is hidden in production and shown otherwise", () => {
    process.env.NODE_ENV = "production";
    errorHandler(new Error("boom"), {}, res, jest.fn());
    expect(res.json.mock.calls[0][0].stack).toBeNull();

    process.env.NODE_ENV = "development";
    const devRes = mockRes();
    errorHandler(new Error("boom"), {}, devRes, jest.fn());
    expect(devRes.json.mock.calls[0][0].stack).toContain("boom");
  });
});
