"use server";
import {
  HIDDEN_PRODUCT_TAG,
  SHOPIFY_GRAPHQL_API_ENDPOINT,
  TAGS,
} from "@/lib/constants";
import { isShopifyError } from "@/lib/typeGuards";
import { ensureStartsWith } from "@/lib/utils";
import { revalidateTag } from "next/cache";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  addToCartMutation,
  createCartMutation,
  editCartItemsMutation,
  removeFromCartMutation,
} from "./mutations/cart";
import {
  createCustomerMutation,
  getCustomerAccessTokenMutation,
  getUserDetailsQuery,
} from "./mutations/customer";
import { getCartQuery } from "./queries/cart";
import {
  getCollectionProductsQuery,
  getCollectionQuery,
  getCollectionsQuery,
} from "./queries/collection";
import { getMenuQuery } from "./queries/menu";
import { getPageQuery, getPagesQuery } from "./queries/page";
import {
  getHighestProductPriceQuery,
  getProductQuery,
  getProductRecommendationsQuery,
  getProductsQuery,
} from "./queries/product";
import { getVendorsQuery } from "./queries/vendor";
import {
  Cart,
  Collection,
  Connection,
  CustomerInput,
  Image,
  Menu,
  Page,
  PageInfo,
  Product,
  ShopifyAddToCartOperation,
  ShopifyCart,
  ShopifyCartOperation,
  ShopifyCollection,
  ShopifyCollectionOperation,
  ShopifyCollectionProductsOperation,
  ShopifyCollectionsOperation,
  ShopifyCreateCartOperation,
  ShopifyMenuOperation,
  ShopifyPageOperation,
  ShopifyPagesOperation,
  ShopifyProduct,
  ShopifyProductOperation,
  ShopifyProductRecommendationsOperation,
  ShopifyProductsOperation,
  ShopifyRemoveFromCartOperation,
  ShopifyUpdateCartOperation,
  registerOperation,
  user,
  userOperation,
} from "./types";

let warnedMissingConfig = false;

function cleanEnv(value: string | undefined): string {
  return (value || "").trim().replace(/^["']|["']$/g, "");
}

function normalizeDomain(raw: string): string {
  if (!raw || raw.includes("[") || raw.includes("]")) return "";
  const withoutProtocol = raw.replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
  return withoutProtocol ? ensureStartsWith(withoutProtocol, "https://") : "";
}

const DEFAULT_SHOPIFY_STORE_DOMAIN = "pawlira.myshopify.com";

function getShopifyConfig() {
  const rawDomain = cleanEnv(
    process.env.SHOPIFY_STORE_DOMAIN ||
      process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
  );
  const domain =
    normalizeDomain(rawDomain) || normalizeDomain(DEFAULT_SHOPIFY_STORE_DOMAIN);
  const rawApiVersion = cleanEnv(process.env.SHOPIFY_API_VERSION);
  const validApiVersion = /^(?:\d{4}-\d{2}|unstable)$/i.test(rawApiVersion)
    ? rawApiVersion
    : "";
  const apiPath = validApiVersion
    ? `/api/${validApiVersion}/graphql.json`
    : SHOPIFY_GRAPHQL_API_ENDPOINT;
  const endpoint = domain ? `${domain}${apiPath}` : "";

  const privateToken = cleanEnv(
    process.env.SHOPIFY_STOREFRONT_PRIVATE_ACCESS_TOKEN,
  );
  const publicToken = cleanEnv(
    process.env.SHOPIFY_STOREFRONT_PUBLIC_ACCESS_TOKEN,
  );
  const legacyToken = cleanEnv(
    process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
      process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
  );

  const token = privateToken || publicToken || legacyToken;
  const isPrivateToken = Boolean(
    privateToken &&
      (/^shpat_/i.test(privateToken) || !/^[a-f0-9]{32}$/i.test(privateToken)),
  );

  return { domain, endpoint, token, isPrivateToken };
}

export async function isShopifyConfigured(): Promise<boolean> {
  const { endpoint, token } = getShopifyConfig();
  return Boolean(endpoint && token);
}

type ExtractVariables<T> = T extends { variables: object }
  ? T["variables"]
  : never;

async function sendStorefrontRequest(
  endpoint: string,
  token: string,
  usePrivateHeader: boolean,
  additionalHeaders: Record<string, string> | undefined,
  payload: string,
  cache: RequestCache,
  tags?: string[],
) {
  const requestHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(usePrivateHeader
      ? { "Shopify-Storefront-Private-Token": token }
      : { "X-Shopify-Storefront-Access-Token": token }),
    ...(additionalHeaders || {}),
  };

  return fetch(endpoint, {
    method: "POST",
    headers: requestHeaders,
    body: payload,
    cache,
    ...(tags && { next: { tags } }),
  });
}

export async function shopifyFetch<T>({
  cache = "no-store",
  headers,
  query,
  tags,
  variables,
}: {
  cache?: RequestCache;
  headers?: HeadersInit;
  query: string;
  tags?: string[];
  variables?: ExtractVariables<T>;
}): Promise<{ status: number; body: T } | never> {
  const { endpoint, token, isPrivateToken } = getShopifyConfig();

  if (!endpoint || !token) {
    if (!warnedMissingConfig) {
      warnedMissingConfig = true;
      console.error(
        "Shopify Storefront API is not configured. Set SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_PRIVATE_ACCESS_TOKEN (or SHOPIFY_STOREFRONT_PUBLIC_ACCESS_TOKEN).",
      );
    }
    throw {
      cause: "missing_configuration",
      status: 503,
      message: "Shopify Storefront API credentials are not configured.",
      query,
    };
  }

  try {
    const additionalHeaders = headers as Record<string, string> | undefined;
    const payload = JSON.stringify({
      ...(query && { query }),
      ...(variables && { variables }),
    });

    let result = await sendStorefrontRequest(
      endpoint,
      token,
      isPrivateToken,
      additionalHeaders,
      payload,
      cache,
      tags,
    );

    if (result.status === 401 || result.status === 403) {
      const retry = await sendStorefrontRequest(
        endpoint,
        token,
        !isPrivateToken,
        additionalHeaders,
        payload,
        cache,
        tags,
      );
      if (retry.ok) {
        result = retry;
      }
    }

    const rawText = await result.text();
    let body: any = null;
    try {
      body = rawText ? JSON.parse(rawText) : null;
    } catch {
      throw {
        cause: "invalid_json",
        status: result.status || 500,
        message: `Shopify returned HTTP ${result.status}: ${rawText.slice(0, 200)}`,
        query,
      };
    }

    if (!result.ok) {
      const firstError = Array.isArray(body?.errors) ? body.errors[0] : body?.errors;
      throw {
        cause: "http_error",
        status: result.status,
        message:
          (typeof firstError === "string" ? firstError : firstError?.message) ||
          `Shopify Storefront API returned HTTP ${result.status}`,
        query,
      };
    }

    if (body?.errors) {
      throw Array.isArray(body.errors) ? body.errors[0] : body.errors;
    }

    return { status: result.status, body };
  } catch (e) {
    if (isShopifyError(e)) {
      throw {
        cause: e.cause?.toString() || "unknown",
        status: e.status || 500,
        message: e.message,
        query,
      };
    }

    throw { error: e, query };
  }
}

const removeEdgesAndNodes = <T>(array?: Connection<T> | null): T[] => {
  return (array?.edges || [])
    .map((edge) => edge?.node)
    .filter((node): node is T => Boolean(node));
};

const reshapeCart = (cart: ShopifyCart): Cart => ({ ...cart, lines: removeEdgesAndNodes(cart.lines) });

function checkedCart(result: {cart: ShopifyCart | null;userErrors?: {message:string}[]}): Cart {
  if (!result.cart || result.userErrors?.length) throw new Error("Shopify rejected the cart operation");
  return reshapeCart(result.cart);
}

const reshapeCollection = (
  collection: ShopifyCollection,
): Collection | undefined => {
  if (!collection) {
    return undefined;
  }

  return { ...collection, path: `/products/${collection.handle}` };
};

const reshapeCollections = (collections: ShopifyCollection[]) => {
  const reshapedCollections = [];

  for (const collection of collections) {
    if (collection) {
      const reshapedCollection = reshapeCollection(collection);

      if (reshapedCollection) {
        reshapedCollections.push(reshapedCollection);
      }
    }
  }

  return reshapedCollections;
};

const reshapeImages = (images: Connection<Image>, productTitle: string) => {
  const flattened = removeEdgesAndNodes(images);

  return flattened.map((image) => {
    const filename = image.url.match(/.*\/(.*)\..*/)?.[1] || "produktbild";
    return {
      ...image,
      altText: image.altText || `${productTitle} - ${filename}`,
    };
  });
};

const reshapeProduct = (
  product: ShopifyProduct | null | undefined,
  filterHiddenProducts: boolean = true,
) => {
  if (
    !product ||
    (filterHiddenProducts && (product.tags || []).includes(HIDDEN_PRODUCT_TAG))
  ) {
    return undefined;
  }

  const { images, variants, ...rest } = product;

  return {
    ...rest,
    tags: product.tags || [],
    images: reshapeImages(images, product.title),
    variants: removeEdgesAndNodes(variants),
  };
};

const reshapeProducts = (products: ShopifyProduct[]) => {
  const reshapedProducts = [];

  for (const product of products) {
    if (product) {
      const reshapedProduct = reshapeProduct(product);

      if (reshapedProduct) {
        reshapedProducts.push(reshapedProduct);
      }
    }
  }

  return reshapedProducts;
};

export async function createCart(): Promise<Cart> {
  const res = await shopifyFetch<ShopifyCreateCartOperation>({
    query: createCartMutation,
    cache: "no-store",
  });

  return checkedCart(res.body.data.cartCreate);
}

export async function addToCart(
  cartId: string,
  lines: { merchandiseId: string; quantity: number }[],
): Promise<Cart> {
  const res = await shopifyFetch<ShopifyAddToCartOperation>({
    query: addToCartMutation,
    variables: { cartId, lines },
    cache: "no-store",
  });
  return checkedCart(res.body.data.cartLinesAdd);
}

export async function removeFromCart(
  cartId: string,
  lineIds: string[],
): Promise<Cart> {
  const res = await shopifyFetch<ShopifyRemoveFromCartOperation>({
    query: removeFromCartMutation,
    variables: { cartId, lineIds },
    cache: "no-store",
  });

  return checkedCart(res.body.data.cartLinesRemove);
}

export async function updateCart(
  cartId: string,
  lines: { id: string; merchandiseId: string; quantity: number }[],
): Promise<Cart> {
  const res = await shopifyFetch<ShopifyUpdateCartOperation>({
    query: editCartItemsMutation,
    variables: { cartId, lines },
    cache: "no-store",
  });

  return checkedCart(res.body.data.cartLinesUpdate);
}

export async function getCart(cartId: string): Promise<Cart | undefined> {
  const res = await shopifyFetch<ShopifyCartOperation>({
    query: getCartQuery,
    variables: { cartId },
    tags: [TAGS.cart],
    cache: "no-store",
  });

  // Old carts becomes `null` when you checkout.
  if (!res.body.data.cart) {
    return undefined;
  }

  return reshapeCart(res.body.data.cart);
}

export async function getCollection(
  handle: string,
): Promise<Collection | undefined> {
  const res = await shopifyFetch<ShopifyCollectionOperation>({
    query: getCollectionQuery,
    tags: [TAGS.collections],
    variables: { handle },
  });

  return reshapeCollection(res.body.data.collection);
}

export async function getCollectionProducts({
  collection,
  reverse,
  sortKey,
  filterCategoryProduct,
  cursor,
  first = 100,
}: {
  collection: string;
  reverse?: boolean;
  sortKey?: string;
  cursor?: string;
  first?: number;
  filterCategoryProduct?: any[]; // Update the type based on your GraphQL schema
}): Promise<{ pageInfo: PageInfo | null; products: Product[] }> {
  const res = await shopifyFetch<ShopifyCollectionProductsOperation>({
    query: getCollectionProductsQuery,
    tags: [TAGS.collections, TAGS.products],
    variables: {
      handle: collection,
      reverse,
      sortKey: sortKey === "CREATED_AT" ? "CREATED" : sortKey,
      cursor,
      first,
      filterCategoryProduct, // Pass the filters variable to the query
    } as {
      handle: string;
      reverse?: boolean;
      sortKey?: string;
      filterCategoryProduct?: any[];
      cursor?: string;
      first?: number;
    },
  });

  if (!res.body.data.collection) {
    // console.log(`No collection found for \`${collection}\``);
    return { pageInfo: null, products: [] };
  }

  // return reshapeProducts(removeEdgesAndNodes(res.body.data.collection.products));
  const pageInfo = res.body.data?.collection?.products?.pageInfo;

  return {
    pageInfo,
    products: reshapeProducts(
      removeEdgesAndNodes(res.body.data.collection.products),
    ),
  };
}

export async function createCustomer(input: CustomerInput): Promise<any> {
  const res = await shopifyFetch<registerOperation>({
    query: createCustomerMutation,
    variables: { input },
    cache: "no-store",
  });
  // console.log(res.body.data.customerCreate.customerUserErrors)

  const customer = res.body.data?.customerCreate?.customer;
  const customerCreateErrors =
    res.body.data?.customerCreate?.customerUserErrors;

  return { customer, customerCreateErrors };
}

export async function getCustomerAccessToken({
  email,
  password,
}: Partial<CustomerInput>): Promise<any> {
  const res = await shopifyFetch<any>({
    query: getCustomerAccessTokenMutation,
    variables: { input: { email, password } },
  });

  const token =
    res.body.data?.customerAccessTokenCreate?.customerAccessToken?.accessToken;
  const customerLoginErrors =
    res?.body?.data?.customerAccessTokenCreate?.customerUserErrors;

  return { token, customerLoginErrors };
}

export async function getUserDetails(accessToken: string): Promise<user> {
  const response = await shopifyFetch<userOperation>({
    query: getUserDetailsQuery,
    variables: { input: accessToken },
    cache: "no-store",
  });

  return response.body.data;
}

export async function getCollections(): Promise<Collection[]> {
  const res = await shopifyFetch<ShopifyCollectionsOperation>({
    query: getCollectionsQuery,
    tags: [TAGS.collections],
  });
  const shopifyCollections = removeEdgesAndNodes(res.body?.data?.collections);
  const collections = [
    // {
    //   handle: '',
    //   title: 'All',
    //   description: 'All products',
    //   seo: {
    //     title: 'All',
    //     description: 'All products'
    //   },
    //   path: '/products',
    //   updatedAt: new Date().toISOString()
    // },
    // Filter out the `hidden` collections.
    // Collections that start with `hidden-*` need to be hidden on the search page.
    ...reshapeCollections(shopifyCollections).filter(
      (collection) => !collection.handle.startsWith("hidden"),
    ),
  ];

  return collections;
}

export async function getMenu(handle: string): Promise<Menu[]> {
  const { domain } = getShopifyConfig();
  const res = await shopifyFetch<ShopifyMenuOperation>({
    query: getMenuQuery,
    tags: [TAGS.collections],
    variables: { handle },
  });

  return (
    res.body?.data?.menu?.items.map((item: { title: string; url: string }) => ({
      title: item.title,
      path: item.url
        .replace(domain, "")
        .replace("/collections", "/search")
        .replace("/pages", ""),
    })) || []
  );
}

export async function getPage(handle: string): Promise<Page> {
  const res = await shopifyFetch<ShopifyPageOperation>({
    query: getPageQuery,
    variables: { handle },
  });

  return res.body.data?.page;
}

export async function getPages(): Promise<Page[]> {
  const res = await shopifyFetch<ShopifyPagesOperation>({
    query: getPagesQuery,
  });

  return removeEdgesAndNodes(res.body.data?.pages);
}

export async function getProduct(handle: string): Promise<Product | undefined> {
  const res = await shopifyFetch<ShopifyProductOperation>({
    query: getProductQuery,
    tags: [TAGS.products],
    variables: { handle },
  });

  return reshapeProduct(res.body.data?.product, false);
}

export async function getProductRecommendations(
  productId: string,
): Promise<Product[]> {
  const res = await shopifyFetch<ShopifyProductRecommendationsOperation>({
    query: getProductRecommendationsQuery,
    tags: [TAGS.products],
    variables: { productId },
  });

  return reshapeProducts(res.body.data?.productRecommendations || []);
}

export async function getVendors({
  query,
  reverse,
  sortKey,
}: {
  query?: string;
  reverse?: boolean;
  sortKey?: string;
}): Promise<{ vendor: string; productCount: number }[]> {
  const res = await shopifyFetch<ShopifyProductsOperation>({
    query: getVendorsQuery,
    tags: [TAGS.products],
    variables: { query, reverse, sortKey },
  });

  const products = removeEdgesAndNodes(res.body.data.products);

  // Create an array to store objects with vendor names and product counts
  const vendorProductCounts: { vendor: string; productCount: number }[] = [];

  // Process the products and count them by vendor
  products.forEach((product) => {
    const vendor = product.vendor;
    if (vendor) {
      // Check if the vendor is already in the array
      const existingVendor = vendorProductCounts.find(
        (v) => v.vendor === vendor,
      );

      if (existingVendor) {
        // Increment the product count for the existing vendor
        existingVendor.productCount++;
      } else {
        // Add a new vendor entry
        vendorProductCounts.push({ vendor, productCount: 1 });
      }
    }
  });

  return vendorProductCounts;
}

export async function getTags({
  query,
  reverse,
  sortKey,
}: {
  query?: string;
  reverse?: boolean;
  sortKey?: string;
}): Promise<Product[]> {
  const res = await shopifyFetch<ShopifyProductsOperation>({
    query: getProductsQuery,
    tags: [TAGS.products],
    variables: { query, reverse, sortKey },
  });

  return reshapeProducts(removeEdgesAndNodes(res.body.data.products));
}

export async function getProducts({
  query,
  reverse,
  sortKey,
  cursor,
}: {
  query?: string;
  reverse?: boolean;
  sortKey?: string;
  cursor?: string;
}): Promise<{ pageInfo: PageInfo; products: Product[] }> {
  const res = await shopifyFetch<ShopifyProductsOperation>({
    query: getProductsQuery,
    tags: [TAGS.products],
    variables: { query, reverse, sortKey, cursor },
  });

  const pageInfo = res.body.data?.products?.pageInfo || {
    hasNextPage: false,
    hasPreviousPage: false,
    endCursor: "",
  };

  return {
    pageInfo,
    products: reshapeProducts(removeEdgesAndNodes(res.body.data?.products)),
  };
}

export async function getHighestProductPrice(): Promise<{
  amount: string;
  currencyCode: string;
} | null> {
  try {
    const res = await shopifyFetch<any>({ query: getHighestProductPriceQuery });

    // Extract and return the relevant data
    const highestProduct = res?.body?.data?.products?.edges[0]?.node;
    const highestProductPrice = highestProduct?.variants?.edges[0]?.node?.price;

    return highestProductPrice || null;
  } catch (error) {
    console.log("Error fetching highest product price:", error);
    throw error;
  }
}

// This is called from `app/api/revalidate.ts` so providers can control revalidation logic.
export async function revalidate(req: NextRequest): Promise<NextResponse> {
  // We always need to respond with a 200 status code to Shopify,
  // otherwise it will continue to retry the request.
  const collectionWebhooks = [
    "collections/create",
    "collections/delete",
    "collections/update",
  ];
  const productWebhooks = [
    "products/create",
    "products/delete",
    "products/update",
  ];
  const topic = (await headers()).get("x-shopify-topic") || "unknown";
  const secret = req.nextUrl.searchParams.get("secret");
  const isCollectionUpdate = collectionWebhooks.includes(topic);
  const isProductUpdate = productWebhooks.includes(topic);

  // Support new revalidation secret while maintaining backward compatibility with old key
  const revalidationSecret =
    process.env.SHOPIFY_REVALIDATION_SECRET ||
    process.env.SHOPIFY_API_SECRET_KEY;
  if (!secret || secret !== revalidationSecret) {
    console.error("Invalid revalidation secret.");
    return NextResponse.json({ status: 200 });
  }

  if (!isCollectionUpdate && !isProductUpdate) {
    // We don't need to revalidate anything for any other topics.
    return NextResponse.json({ status: 200 });
  }

  if (isCollectionUpdate) {
    revalidateTag(TAGS.collections, "max");
  }

  if (isProductUpdate) {
    revalidateTag(TAGS.products, "max");
  }

  return NextResponse.json({ status: 200, revalidated: true, now: Date.now() });
}

export async function getShopPolicy(kind: "privacyPolicy" | "termsOfService" | "refundPolicy" | "shippingPolicy") {
  const allowed = ["privacyPolicy", "termsOfService", "refundPolicy", "shippingPolicy"];
  if (!allowed.includes(kind)) return null;
  try {
    const res = await shopifyFetch<{data:{shop:Record<string,{title:string;body:string;url:string}|null>}}>({query:`query PawliraPolicy { shop { ${kind} { title body url } } }`,cache:"no-store"});
    return res.body.data?.shop?.[kind] || null;
  } catch { console.error("Unable to retrieve shop policy",kind); return null; }
}

export async function getSitemapProducts():Promise<{handle:string;updatedAt:string}[]>{
 const products:{handle:string;updatedAt:string}[]=[];
 let cursor:string|undefined;
 type Result={data:{products:{pageInfo:{hasNextPage:boolean;endCursor:string};nodes:{handle:string;updatedAt:string;tags:string[]}[]}};variables:{cursor?:string}};
 for(let i=0;i<50;i++){
  const res=await shopifyFetch<Result>({query:`query PawliraSitemap($cursor:String) { products(first:250,after:$cursor){pageInfo{hasNextPage endCursor} nodes{handle updatedAt tags}} }`,variables:{cursor},cache:"no-store"});
  const page=res.body.data.products;
  products.push(...page.nodes.filter(p=>!p.tags.includes(HIDDEN_PRODUCT_TAG)).map(({handle,updatedAt})=>({handle,updatedAt})));
  if(!page.pageInfo.hasNextPage||!page.pageInfo.endCursor||page.pageInfo.endCursor===cursor)break;
  cursor=page.pageInfo.endCursor;
 }
 return products;
}
