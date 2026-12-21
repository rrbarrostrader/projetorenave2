import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import {
  CHECKOUT_LINKS,
  OFFER_PRICES,
  bonusesIncludedByPlan,
  isExternalCheckoutUrl,
} from "../lib/offer";

const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const pricingSource = readFileSync(
  new URL("../components/PricingSection.tsx", import.meta.url),
  "utf8"
);

test("Checkout links map exact Hotmart URLs for 27,90 / 47,90 / 67,90 / 37,90 without UTM tracking", () => {
  expect(Object.keys(CHECKOUT_LINKS).sort()).toEqual([
    "basic",
    "complete",
    "exitComplete",
    "upsellComplete",
  ]);

  expect(CHECKOUT_LINKS.basic).toBe(
    "https://pay.hotmart.com/S108526083Y?off=5x2viw2u"
  );
  expect(CHECKOUT_LINKS.complete).toBe(
    "https://pay.hotmart.com/S108526083Y?off=s8bkfw2d"
  );
  expect(CHECKOUT_LINKS.upsellComplete).toBe(
    "https://pay.hotmart.com/S108526083Y?off=jtaaofwy"
  );
  expect(CHECKOUT_LINKS.exitComplete).toBe(
    "https://pay.hotmart.com/S108526083Y?off=mdnigxbl"
  );

  expect(isExternalCheckoutUrl(CHECKOUT_LINKS.basic)).toBe(true);
  expect(isExternalCheckoutUrl(CHECKOUT_LINKS.complete)).toBe(true);
  expect(isExternalCheckoutUrl(CHECKOUT_LINKS.upsellComplete)).toBe(true);
  expect(isExternalCheckoutUrl(CHECKOUT_LINKS.exitComplete)).toBe(true);

  for (const url of Object.values(CHECKOUT_LINKS)) {
    expect(url.toLowerCase()).not.toContain("utm_");
  }
});

test("Offer prices match confirmed promotional values", () => {
  expect(OFFER_PRICES.basicCurrent).toBe("R$ 27,90");
  expect(OFFER_PRICES.upsellComplete).toBe("R$ 47,90");
  expect(OFFER_PRICES.completeCurrent).toBe("R$ 67,90");
  expect(OFFER_PRICES.exitComplete).toBe("R$ 37,90");
});

test("index.html includes authorized pixel and UTM scripts and excludes legacy tracking", () => {
  expect(html).toContain('src="https://rrbfyutm.vercel.app/api/utm-script.js"');
  expect(html).toContain(
    'src="https://rrbfyutm.vercel.app/api/pixel.js?id=64b0f992-cf97-4583-ba8e-5ab6c34366bf"'
  );
  expect(html).not.toMatch(
    /utmify|fec7629e-53c3-421c-8f57-0f8fff9694e7|c8215ca6-9699-460a-a043-6699f58a4ad0/i
  );
});

test("PricingSection obeys bonusesIncludedByPlan and uses distinct mockups per plan", () => {
  expect(bonusesIncludedByPlan.basic).toBe(false);
  expect(bonusesIncludedByPlan.complete).toBe(true);
  expect(pricingSource).toContain("bonusesIncludedByPlan.basic");
  expect(pricingSource).toContain("bonusesIncludedByPlan.complete");
  expect(pricingSource).toContain("src={principal.url}");
  expect(pricingSource).toContain("src={composition.url}");
});
