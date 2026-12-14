import { getProducts, getProduct, getShopPolicy } from "@/lib/shopify";
import { customerOptionSummary, customerText } from "@/lib/utils/customerProduct";

const clean = (s: string, n: number) => customerText(s).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, n);

export async function assistantCatalog() {
  const { products } = await getProducts({});
  return products.slice(0, 40).map(p => ({
    handle: p.handle,
    title: p.title,
    description: clean(p.description, 650),
    available: p.availableForSale,
    price: p.priceRange.minVariantPrice,
    maxPrice: p.priceRange.maxVariantPrice,
    image: p.featuredImage?.url || p.images[0]?.url || null,
    variants: p.variants.filter(v => v.availableForSale).map(v => {
      const labels = customerOptionSummary(v.selectedOptions || []);
      return { title: labels.join(" / ") || "Standard", price: v.price };
    })
  }));
}

export async function assistantDetails(handles: string[]) {
  const products = await Promise.all(handles.slice(0, 4).map(h => getProduct(h)));
  return products.flatMap(p => p ? [{
    handle: p.handle, title: p.title, description: clean(p.description, 2200),
    specifications: (p.metafields || []).flatMap(m => m ? [{ key: m.key, value: clean(m.value, 1200) }] : []).slice(0, 24)
  }] : []);
}

export async function assistantPolicies() {
  const kinds = ["shippingPolicy", "refundPolicy", "termsOfService"] as const;
  return Promise.all(kinds.map(async kind => {
    const p = await getShopPolicy(kind);
    return { kind, text: p ? clean(p.body, 4500) : null };
  }));
}
