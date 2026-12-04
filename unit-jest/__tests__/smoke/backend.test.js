jest.mock("@sut/backend/models/usersModel");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("@sut/backend/models/usersModel");
const { registerUser, loginUser } = require("@sut/backend/controllers/usersController");
const { protect } = require("@sut/backend/middleware/authMiddleware");
const { buildUser, mockReq, mockRes } = require("../fixtures/factories");

describe("Smoke - backend", () => {
  let hash, res;

  beforeAll(async () => {            
    hash = await bcrypt.hash("secret1", 4);
  });
  beforeEach(() => {               
    res = mockRes();
  });

  test("UT-SM-01 [Positive][EP] registerUser with valid data returns 201, a 30-day token and no password", async () => {
    
    const req = mockReq({ body: { name: "Ana", email: "ana@test.com", password: "secret1" } });
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue(buildUser({ name: "Ana", email: "ana@test.com" }));
    
    await registerUser(req, res);
    
    const body = res.json.mock.calls[0][0];
    const decoded = jwt.verify(body.token, process.env.JWT_SECRET);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(Object.keys(body)).toContain("token");
    expect(body).not.toHaveProperty("password");
    expect((decoded.exp - decoded.iat) / 86400).toBeCloseTo(30, 5);
  });

  test("UT-SM-02 [Positive][EP] loginUser with correct credentials returns 200 and a token", async () => {
    const req = mockReq({ body: { email: "ana@test.com", password: "secret1" } });
    User.findOne.mockResolvedValue(buildUser({ password: hash }));

    await loginUser(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json.mock.calls[0][0].token).toBeTruthy();
  });

  test("UT-SM-03 [Positive][EP] protect lets a valid token through and sets req.user", async () => {
    const user = buildUser();
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
    const req = mockReq({ headers: { authorization: `Bearer ${token}` } });
    const next = jest.fn();
    User.findById.mockReturnValue({ select: jest.fn().mockResolvedValue(user) });

    await protect(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(req.user).toEqual(user);
  });

  test("UT-SM-04 [Negative][EP] protect rejects a request without token with 401", async () => {
    const req = mockReq({ headers: {} });
    const next = jest.fn();

    await expect(protect(req, res, next)).rejects.toThrow("No autorizado: falta el token");
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });
});
