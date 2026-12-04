import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { detectIndustry } from "./enhancer";

describe("detectIndustry", () => {
  const cases: Array<{ brief: string; expected: string }> = [
    { brief: "Build a CrossFit gym and personal training studio website", expected: "fitness" },
    { brief: "Specialty coffee roastery and espresso cafe menu", expected: "coffee" },
    { brief: "Italian bistro restaurant with online table reservations", expected: "restaurant" },
    { brief: "B2B SaaS workflow automation platform with team billing", expected: "saas" },
    { brief: "Direct-to-consumer skincare ecommerce store and checkout", expected: "ecommerce" },
    { brief: "Creative branding and digital design agency studio", expected: "agency" },
    { brief: "Minimalist photographer and product designer portfolio", expected: "portfolio" },
    { brief: "Luxury residential real estate brokerage and property listings", expected: "realestate" },
    { brief: "Telehealth clinic and patient care medical practice", expected: "health" },
    { brief: "Online coding bootcamp and interactive course platform", expected: "education" },
    { brief: "Personal wealth management and fintech banking dashboard", expected: "fintech" },
    { brief: "Boutique travel agency for curated adventure tours", expected: "travel" },
    { brief: "AI copilot and LLM prompt evaluation workbench", expected: "ai" },
    { brief: "Corporate law firm and legal advisory practice", expected: "legal" },
  ];

  for (const { brief, expected } of cases) {
    it(`detects "${expected}" for brief: ${brief}`, () => {
      const result = detectIndustry(brief);
      assert.equal(result.industry.id, expected);
      assert.ok(result.matched.length > 0);
      assert.ok(result.confidence > 0);
    });
  }

  it("falls back to generic when no industry keywords match", () => {
    const result = detectIndustry("Build something neat for my Tuesday afternoon hobby");
    assert.equal(result.industry.id, "generic");
    assert.deepEqual(result.matched, []);
  });
});
