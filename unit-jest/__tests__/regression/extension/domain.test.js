import { normalizeDomain } from "@sut/extension/utils/domain.js";
const urls = require("../../fixtures/urls.json");   

describe("Regression - normalizeDomain", () => {
  test("UT-RG-01 [Positive][EP] valid inputs are normalized to a clean domain", () => {
    urls.valid.forEach(({ input, expected }) => {
      expect(normalizeDomain(input)).toBe(expected);
    });
  });

  test("UT-RG-02 [Negative][EP] invalid inputs return null", () => {
    urls.invalid.forEach((input) => {
      expect(normalizeDomain(input)).toBeNull();
    });
  });

  test("UT-RG-03 [Edge][Error guessing] null and undefined return null instead of throwing", () => {
    expect(normalizeDomain(null)).toBeNull();
    expect(normalizeDomain(undefined)).toBeNull();
  });
});
