import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { buildMerchantPolicies } from "../src/lib/merchantPolicies.ts";

test("the store marks up free EU shipping and 14-day returns by mail", () => {
  const { store, offerPolicy } = buildMerchantPolicies("https://pawlira.se/");
  const shipping = store.hasShippingService;
  const returns = store.hasMerchantReturnPolicy;
  const destinations = shipping.shippingConditions.shippingDestination.map(region => region.addressCountry);
  assert.equal(new Set(destinations).size, 27);
  assert.ok(destinations.includes("SE"));
  assert.ok(!destinations.includes("GB"));
  assert.deepEqual(shipping.shippingConditions.shippingRate, {
    "@type": "MonetaryAmount", value: 0, currency: "SEK",
  });
  assert.equal(returns.merchantReturnDays, 14);
  assert.equal(returns.merchantReturnLink, "https://pawlira.se/refund-policy");
  assert.deepEqual(returns.applicableCountry, destinations);
  assert.equal(returns.returnFees, "https://schema.org/ReturnFeesCustomerResponsibility");
  assert.equal(returns.returnMethod, "https://schema.org/ReturnByMail");
  assert.equal(offerPolicy.shippingDetails.hasShippingService["@id"], shipping["@id"]);
  assert.equal(offerPolicy.hasMerchantReturnPolicy["@id"], returns["@id"]);
});

test("store and product routes publish the store definition and offer references", () => {
  const source = path => readFileSync(new URL(path, import.meta.url), "utf8");
  assert.match(source("../src/app/layout.tsx"), /JSON\.stringify\(store\)/);
  assert.match(source("../src/app/products/[slug]/page.tsx"), /\.\.\.offerPolicy/);
});
