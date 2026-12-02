const EU_COUNTRIES = [
  "AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GR",
  "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PL", "PT", "RO",
  "SE", "SI", "SK",
];

export function buildMerchantPolicies(baseUrl: string) {
  const shippingUrl = new URL("/shipping-policy", baseUrl).href;
  const returnUrl = new URL("/refund-policy", baseUrl).href;
  const shippingId = shippingUrl + "#shipping-service";
  const returnId = returnUrl + "#return-policy";

  return {
    store: {
      "@context": "https://schema.org",
      "@type": "OnlineStore",
      "@id": new URL("/#store", baseUrl).href,
      name: "Pawlira",
      url: new URL("/", baseUrl).href,
      hasShippingService: {
        "@type": "ShippingService",
        "@id": shippingId,
        name: "Fri standardfrakt inom EU",
        description: "Beräknad leveranstid är 2–7 arbetsdagar från beställning, inklusive orderbehandling.",
        url: shippingUrl,
        fulfillmentType: "https://schema.org/FulfillmentTypeDelivery",
        shippingConditions: {
          "@type": "ShippingConditions",
          shippingDestination: EU_COUNTRIES.map(addressCountry => ({
            "@type": "DefinedRegion",
            addressCountry,
          })),
          shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "SEK" },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        "@id": returnId,
        applicableCountry: EU_COUNTRIES,
        merchantReturnLink: returnUrl,
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
      },
    },
    offerPolicy: {
      shippingDetails: {
        "@type": "OfferShippingDetails",
        hasShippingService: { "@id": shippingId },
      },
      hasMerchantReturnPolicy: { "@id": returnId },
    },
  };
}
