import { expect, test } from "bun:test";
import { bonusesIncludedByPlan } from "../lib/offer";

test("Bônus disponíveis somente no Plano Completo", () => {
  expect(bonusesIncludedByPlan.basic).toBe(false);
  expect(bonusesIncludedByPlan.complete).toBe(true);
});