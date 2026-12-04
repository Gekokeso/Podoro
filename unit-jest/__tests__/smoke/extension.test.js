import { normalizeDomain } from "@sut/extension/utils/domain.js";
import { shouldBlock, today, usageKey } from "@sut/extension/utils/rules.js";

describe("Smoke - extension", () => {
  test("UT-SM-05 [Positive][EP] normalizeDomain turns a full URL into a clean domain", () => {
    expect(normalizeDomain("https://www.YouTube.com/watch?v=1")).toBe("youtube.com");
  });

  test("UT-SM-06 [Positive][BVA] shouldBlock blocks a site once today usage reaches the daily limit", () => {
    const rule = { domain: "youtube.com", mode: "limit", enabled: true, dailyLimitMinutes: 30 };
    const usage = { [usageKey(today(), "youtube.com")]: 1800 };   
    expect(shouldBlock(rule, usage, today())).toBe(true);
  });
});
