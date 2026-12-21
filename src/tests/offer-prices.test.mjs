import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const schemaMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!schemaMatch) throw new Error("Missing product structured data");
const product = JSON.parse(schemaMatch[1]);

test("Basic offer costs BRL 27.90", () => {
  const basic = product.offers.find((offer) => offer.name === "Plano Básico");
  expect(basic?.price).toBe("27.90");
  expect(basic?.priceCurrency).toBe("BRL");
});

test("Complete offer costs BRL 67.90", () => {
  const complete = product.offers.find((offer) => offer.name === "Plano Completo");
  expect(complete?.price).toBe("67.90");
  expect(complete?.priceCurrency).toBe("BRL");
});