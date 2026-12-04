jest.mock("@sut/backend/models/usersModel");

const jwt = require("jsonwebtoken");
const User = require("@sut/backend/models/usersModel");
const { protect } = require("@sut/backend/middleware/authMiddleware");
const { buildUser, mockReq, mockRes } = require("../../fixtures/factories");

describe("Regression - protect", () => {
  let user, res, next;

  beforeAll(() => { user = buildUser(); });          
  beforeEach(() => {                                  
    res = mockRes();
    next = jest.fn();
    User.findById.mockReturnValue({ select: jest.fn().mockResolvedValue(user) });
  });

  const withToken = (token) => mockReq({ headers: { authorization: `Bearer ${token}` } });
  const expectRejected401 = async (req) => {
    await expect(protect(req, res, next)).rejects.toThrow("No autorizado: token inválido o vencido");
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();             
  };

  test("UT-RG-07 [Negative][BVA] an expired token is rejected with 401", async () => {
    const expired = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: -10 });
    await expectRejected401(withToken(expired));
  });

  test("UT-RG-08 [Negative][Error guessing] a token signed with another secret (forged) is rejected with 401", async () => {
    const forged = jwt.sign({ id: user.id }, "other-secret");
    await expectRejected401(withToken(forged));
  });
});
