jest.mock("@sut/backend/models/usersModel");

const bcrypt = require("bcryptjs");
const User = require("@sut/backend/models/usersModel");
const { registerUser, loginUser } = require("@sut/backend/controllers/usersController");
const { buildUser, mockReq, mockRes } = require("../../fixtures/factories");

describe("Regression - usersController", () => {
  let res, hash;

  beforeAll(async () => { hash = await bcrypt.hash("secret1", 4); });   
  beforeEach(() => {                                                    
    res = mockRes();
    User.findOne.mockResolvedValue(null);
    User.create.mockImplementation(async (data) => buildUser(data));
  });

  test("UT-RG-09 [Edge][BVA] a 5-character password is rejected and a 6-character password is accepted", async () => {
    const short = mockReq({ body: { name: "Ana", email: "ana@test.com", password: "12345" } });
    await expect(registerUser(short, res)).rejects.toThrow("al menos 6 caracteres");
    expect(res.status).toHaveBeenCalledWith(400);

    const ok = mockRes();
    await registerUser(mockReq({ body: { name: "Ana", email: "ana@test.com", password: "123456" } }), ok);
    expect(ok.status).toHaveBeenCalledWith(201);
  });

  test("UT-RG-10 [Negative][EP] loginUser with a wrong password returns 401 with a generic message", async () => {
    User.findOne.mockResolvedValue(buildUser({ password: hash }));
    const req = mockReq({ body: { email: "ana@test.com", password: "wrong-pass" } });

    await expect(loginUser(req, res)).rejects.toThrow("Correo o contraseña incorrectos");
    expect(res.status).toHaveBeenCalledWith(401);
  });
});
