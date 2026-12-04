import { getDomain, matches, usageKey, shouldBlock } from "@sut/extension/utils/rules.js";

const limitRule = (overrides = {}) => ({
  domain: "youtube.com", mode: "limit", enabled: true, dailyLimitMinutes: 30, ...overrides,
});
const DAY = "2026-11-11";

describe("Regression - rules", () => {
  test("UT-RG-04 [Edge][BVA] shouldBlock is false at 1799 s and true at exactly 1800 s (30 min limit)", () => {
    expect(shouldBlock(limitRule(), { [usageKey(DAY, "youtube.com")]: 1799 }, DAY)).toBe(false);
    expect(shouldBlock(limitRule(), { [usageKey(DAY, "youtube.com")]: 1800 }, DAY)).toBe(true);
  });

  test("UT-RG-05 [Edge][Error guessing] matches accepts subdomains but rejects a look-alike domain", () => {
    expect(matches(getDomain("https://music.youtube.com/x"), "youtube.com")).toBe(true);
    expect(matches("notyoutube.com", "youtube.com")).toBe(false);
  });

  test("UT-RG-06 [Negative][Decision table] a disabled rule never blocks, even over the limit or in block mode", () => {
    const overLimit = { [usageKey(DAY, "youtube.com")]: 99999 };
    expect(shouldBlock(limitRule({ enabled: false }), overLimit, DAY)).toBe(false);
    expect(shouldBlock(limitRule({ enabled: false, mode: "block" }), {}, DAY)).toBe(false);
  });
});
