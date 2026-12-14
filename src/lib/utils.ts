import { ReadonlyURLSearchParams } from "next/navigation";

export const createUrl = (
  pathname: string,
  params: URLSearchParams | ReadonlyURLSearchParams,
) => {
  const paramsString = params.toString();
  const queryString = `${paramsString.length ? "?" : ""}${paramsString}`;

  return `${pathname}${queryString}`;
};

export const ensureStartsWith = (stringToCheck: string, startsWith: string) =>
  stringToCheck.startsWith(startsWith)
    ? stringToCheck
    : `${startsWith}${stringToCheck}`;

export const validateEnvironmentVariables = () => {
  const missingEnvironmentVariables = [] as string[];

  if (!process.env.SHOPIFY_STORE_DOMAIN) {
    missingEnvironmentVariables.push("SHOPIFY_STORE_DOMAIN");
  }

  if (
    !process.env.SHOPIFY_STOREFRONT_PRIVATE_ACCESS_TOKEN &&
    !process.env.SHOPIFY_STOREFRONT_PUBLIC_ACCESS_TOKEN &&
    !process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN
  ) {
    missingEnvironmentVariables.push(
      "SHOPIFY_STOREFRONT_PRIVATE_ACCESS_TOKEN (or SHOPIFY_STOREFRONT_PUBLIC_ACCESS_TOKEN)",
    );
  }

  if (missingEnvironmentVariables.length) {
    throw new Error(
      `The following environment variables are missing. Your site will not work without them.\n\n${missingEnvironmentVariables.join(
        "\n",
      )}\n`,
    );
  }

  if (
    process.env.SHOPIFY_STORE_DOMAIN?.includes("[") ||
    process.env.SHOPIFY_STORE_DOMAIN?.includes("]")
  ) {
    throw new Error(
      "Your `SHOPIFY_STORE_DOMAIN` environment variable includes brackets (ie. `[` and / or `]`). Your site will not work with them there. Please remove them.",
    );
  }
};
