let seq = 0;

const buildUser = (overrides = {}) => {
  seq += 1;
  return {
    id: `user${seq}`,
    _id: `user${seq}`,
    name: `Test User ${seq}`,
    email: `user${seq}@test.com`,
    password: "secret1",
    ...overrides,
  };
};

const buildRule = (overrides = {}) => {
  seq += 1;
  return {
    _id: `rule${seq}`,
    user: "user1",
    domain: `site${seq}.com`,
    mode: "limit",
    dailyLimitMinutes: 30,
    enabled: true,
    deleteOne: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };
};

const mockReq = (overrides = {}) => ({
  body: {}, params: {}, headers: {}, user: { id: "user1" }, ...overrides,
});

const mockRes = () => {
  const res = { statusCode: 200 };
  res.status = jest.fn((code) => { res.statusCode = code; return res; });
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

module.exports = { buildUser, buildRule, mockReq, mockRes };
