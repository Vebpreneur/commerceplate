import Link from "next/link";
import {getStoreNavigation} from "@/lib/shopify/navigation";
import {getProduct} from "@/lib/shopify";
import {productVariantRole} from "@/lib/utils/productSelection";
import {specifications} from "@/lib/utils/productSpecifications";
import {modelName} from "@/lib/utils/modelName";
import "./compare.css";
import {productFields} from "@/lib/utils/productFields";
import {customerOptions,customerText,customerVariants} from "@/lib/utils/customerProduct";
import FullComparison from "@/components/product/FullComparison";
import PawliraPageHero from "@/partials/PawliraPageHero";
import type {Product} from "@/lib/shopify/types";
export const dynamic="force-dynamic";
export const metadata={title:"Jämför kattprodukter | Pawlira",description:"Jämför pris, produktalternativ och tekniska specifikationer för kattlådor, foderautomater och vattenfontäner."};

type Params={c?:string;product?:string|string[]};
export default async function Compare({searchParams}:{searchParams:Promise<Params>}){
 const params=await searchParams;
 const rank=(title:string)=>/kattlå|kattla|litter/i.test(title)?0:/foder|feed/i.test(title)?1:/vatten|fontän/i.test(title)?2:3;
 const categories=(await getStoreNavigation()).filter(c=>c.products.length>=2&&rank(c.title)<3).sort((a,b)=>rank(a.title)-rank(b.title)).map(c=>({...c,products:[...c.products].sort((a,b)=>modelName(a.title).localeCompare(modelName(b.title),"sv",{numeric:true,sensitivity:"base"}))}));
 const requested=Array.isArray(params.product)?params.product:[params.product].filter((p):p is string=>typeof p==="string");
 const matching=categories.find(c=>requested.some(p=>c.products.some(item=>item.handle===p)));
 const explicit=categories.find(c=>c.handle===params.c);
 const unmatched=(requested.length>0&&!matching&&!explicit)|| (!!params.c&&!explicit&&!matching);
 const category=explicit||matching||categories[0];
 const clean=Array.from(new Set(requested.filter(p=>category?.products.some(item=>item.handle===p)))).slice(0,3);
 const handles=category?[...clean,...category.products.map(p=>p.handle).filter(p=>!clean.includes(p))].slice(0,Math.min(3,Math.max(2,clean.length),category.products.length)):[];
 const loaded=await Promise.all(handles.map(handle=>getProduct(handle).catch(()=>undefined)));
 const products=loaded.filter((p):p is Product=>!!p).map(p=>{
 const variants=customerVariants(p.variants).filter(v=>!["bags","filters"].includes(productVariantRole(v)));
 const fields=productFields(p).filter(f=>f.key!=="faq");
 return {id:p.id,handle:p.handle,title:p.title,description:customerText(p.description),featuredImage:p.featuredImage||null,availableForSale:variants.some(v=>v.availableForSale),options:customerOptions(p.options).map(o=>({...o,values:o.values.filter(value=>variants.some(v=>v.selectedOptions.some(s=>s.name===o.name&&s.value===value)))})),priceRange:p.priceRange,variants:variants.map(v=>({availableForSale:v.availableForSale,price:v.price})),fields,specs:specifications(fields,p.descriptionHtml)};
 });
 return <>
 <PawliraPageHero title="Jämför modeller" description="Välj upp till tre produkter från samma kategori och jämför egenskaper, pris och tillgängliga alternativ."/>
 {unmatched&&<div className="container pt-6"><p className="pawlira-compare-unmatched">Den valda produkten eller kategorin har för närvarande inte tillräckligt med jämförbara modeller. Du kan välja en annan kategori nedan.</p></div>}
 {category?<FullComparison categories={categories.map(c=>({title:c.title,handle:c.handle,image:c.image||c.products[0]?.featuredImage,products:c.products.map(p=>({title:p.title,handle:p.handle,featuredImage:p.featuredImage}))}))} categoryHandle={category.handle} selectedHandles={handles} products={products} />:<section className="container pawlira-home-section"><h2>Inga modeller att jämföra just nu</h2><Link href="/products" className="btn btn-primary rounded-full mt-5">Visa sortimentet</Link></section>}
 <section className="container pawlira-home-section"><div className="pawlira-section-heading"><div><h2>Vad är viktigast att jämföra?</h2><p className="pawlira-section-description">Utgå från kattens behov och hur produkten ska användas i ditt hem.</p></div></div><div className="pawlira-support-grid">{[
 {title:"CLEAN · Kattlådor",detail:"Jämför öppning, invändigt utrymme, vikt- och åldersgränser, strökompatibilitet, avfallsbehållare och underhåll.",href:"/guider/valja-sjalvrengorande-kattlada"},
 {title:"FEED · Foderautomater",detail:"Jämför behållarvolym, portionsinställningar, kompatibelt foder, styrning och strömförsörjning.",href:"/guider/valja-foderautomat"},
 {title:"FLOW · Vattenfontäner",detail:"Jämför vattenkapacitet, material, filter, pump och rengöring.",href:"/guider/valja-vattenfontan"}
 ].map(item=><Link className="pawlira-guide-card" key={item.href} href={item.href}><h3>{item.title}</h3><p>{item.detail}</p><span className="pawlira-text-link">Läs köpråden</span></Link>)}</div></section>
 <section className="container pawlira-home-section"><div className="pawlira-policy-summary"><h2>Så tolkar du jämförelsen</h2><p>En uppgift som inte anges betyder inte automatiskt att funktionen saknas. Kontrollera alltid den valda produktvarianten och dess specifikationer på produktsidan. Följ tillverkarens säkerhets- och användningsinstruktioner.</p><div className="mt-5 flex flex-wrap gap-3"><Link className="btn btn-primary rounded-full" href="/kopguide">Öppna köpguiden</Link><Link className="btn btn-outline-primary rounded-full" href="/contact">Fråga kundservice</Link></div></div></section>
 </>;
}
