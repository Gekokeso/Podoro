let seq = 0;

export const buildUser = (overrides = {}) => {
  seq += 1;
  return {
    name: `QA User ${seq}`,
    email: `qa_cy_${Date.now()}_${seq}@test.com`,
    password: "secret1",
    ...overrides,
  };
};

export const buildRule = (overrides = {}) => {
  seq += 1;
  return {
    _id: `rule${seq}`,
    domain: `site${seq}.com`,
    mode: "limit",
    dailyLimitMinutes: 30,
    enabled: true,
    ...overrides,
  };
};

export const todayKey = () => new Date().toLocaleDateString("en-CA");
export const usageKey = (domain) => `${todayKey()}|${domain}`;
