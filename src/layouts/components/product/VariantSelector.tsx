"use client";


import { ProductOption, ProductVariant } from "@/lib/shopify/types";
import { createUrl } from "@/lib/utils";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import {selectedProductVariant} from "@/lib/utils/productSelection";
import {customerOptions,customerOptionValue,customerVariants,isFulfillmentOption,isSupplierTechnicalOption} from "@/lib/utils/customerProduct";
import type { ImageItem } from "./ProductGallery";

export const generateImageMap = (images: ImageItem[]) => Object.fromEntries(images.filter(image=>image.altText).map(image=>[image.altText.toLowerCase(),image.url]));

export function VariantSelector({options, variants, images, mode="all"}: {options:ProductOption[]; variants:ProductVariant[]; images:ImageItem[];mode?:"all"|"price"|"options"}) {
 const router = useRouter();
 const pathname = usePathname();
 const params = useSearchParams();
 const active=selectedProductVariant(variants,params);
 const visibleVariants=customerVariants(variants);
 const imageMap = generateImageMap(images);
 const money = (m:{amount:string;currencyCode:string})=>new Intl.NumberFormat("sv-SE",{style:"currency",currency:m.currencyCode}).format(Number(m.amount));
 // Stable storefront taxonomy: color, size, capacity, or model. Supplier option names are only hints.
 const display=(v:string)=>customerOptionValue(v);
 const colorValues=/^(white|black|gray|grey|pink|blue|green|vit|vitt|svart|grå|rosa|ljusgrå|mörkgrå|light gr[ae]y|dark gr[ae]y|grey white|white brown|dark-grey white)$/i;
 return <div>
   {mode!=="options"&&active&&<div aria-live="polite" className="mb-6"><div className="flex flex-wrap items-center gap-x-4 gap-y-2.5"><div className="flex items-baseline gap-2.5"><span className="text-[30px] sm:text-[34px] font-semibold tracking-[-0.03em] text-[#171615] whitespace-nowrap leading-none">{money(active.price)}</span>{active.compareAtPrice&&Number(active.compareAtPrice.amount)>Number(active.price.amount)&&<span className="text-base text-[#8a837a] line-through whitespace-nowrap">{money(active.compareAtPrice)}</span>}</div>{active.availableForSale&&<div className="inline-flex items-center gap-2 rounded-full border border-[#e6e1d8] bg-white px-3.5 py-1.5 text-[12.5px] leading-snug text-[#242222]"><span className="rounded-[5px] bg-[#ffb3c7] px-1.5 py-0.5 text-[11.5px] font-bold tracking-tight text-[#171615]">Klarna</span><span className="font-medium text-[#3d3935]">Dela upp eller betala senare</span></div>}</div>{!active.availableForSale&&<p className="mt-2 text-sm font-medium text-neutral-700">Slut i lager</p>}</div>}
   {mode!=="price"&&customerOptions(options).filter(o=>o.values.length>1&&!isSupplierTechnicalOption(o.name)).map(option=>{
     const key=option.name.toLowerCase();
     const labelKey=key.trim().replace(/[:：]+$/,"").trim();
     const value=active?.selectedOptions.find(o=>o.name.toLowerCase()===key)?.value;
     const colorOnly=option.values.every(v=>colorValues.test(v.trim()));
     const imageFor=(item:string)=>visibleVariants.find(v=>v.selectedOptions.some(o=>o.name.toLowerCase()===key&&o.value===item)&&v.image?.url)?.image?.url||imageMap[item.toLowerCase()]||images.find(i=>i.altText?.toLowerCase().startsWith(display(item).toLowerCase()+" "))?.url;
     const accessory=(v:string)=>/only 18 rolls|extra filters pack|reservfilter|avfallspåsar/i.test(v);
     const materialOnly=["material","materialtyp","bowl","skål"].includes(labelKey)||option.values.some(v=>/stainless|rostfri|plastic bowl|plastskål/i.test(v))&&option.values.every(v=>/stainless|rostfri|plastic bowl|plastskål|^\s*\d+(?:[.,]\d+)?\s*l\s*$/i.test(v));
     const capacityOnly=option.values.every(v=>/^\s*\d+(?:[.,]\d+)?\s*(?:ml|cl|dl|l|liter|litre|liters)\s*$/i.test(v));
     const sizeOnly=["size","storlek","dimension","dimensions","mått"].includes(labelKey)&&option.values.every(v=>/^\s*(?:xxs|xs|s|m|l|xl|xxl|small|medium|large|liten|mellan|stor|\d+(?:[.,]\d+)?(?:\s*[x×]\s*\d+(?:[.,]\d+)?){0,2}\s*(?:mm|cm|m|in)?)\s*$/i.test(v));
     const heading=colorOnly?"Välj färg":materialOnly?"Välj material":capacityOnly?"Välj kapacitet":sizeOnly?"Välj storlek":"Välj modell";
     const optionLabel=(item:string)=>materialOnly?(/stainless|rostfri/i.test(item)?"Rostfritt stål":/plastic bowl|plastskål/i.test(item)?"Plast":/^\s*\d+(?:[.,]\d+)?\s*l\s*$/i.test(item)?"Standard":display(item)):display(item);
     const optionImage=(item:string)=>accessory(item)||materialOnly?undefined:imageFor(item);
     return <fieldset key={option.id} className="mb-5 min-w-0"><legend className="mb-3 text-base"><strong>{heading}</strong>{value&&<span className="font-normal text-neutral-800"> {optionLabel(value)}</span>}</legend><div className="grid grid-cols-2 gap-3">
       {option.values.map(item=>{
         const candidates=visibleVariants.filter(v=>v.selectedOptions.some(o=>o.name.toLowerCase()===key&&o.value===item));
         const preferred=candidates.find(v=>v.availableForSale&&customerOptions(v.selectedOptions).every(o=>o.name.toLowerCase()===key||active?.selectedOptions.some(a=>a.name===o.name&&a.value===o.value)))||candidates.find(v=>v.availableForSale);
         const isActive=value===item;
         const thumb=optionImage(item);
         const imagesOnly=!!thumb&&colorValues.test(item.trim());
         const textOnly=!thumb;
         return <button key={item} type="button" aria-pressed={isActive} disabled={!preferred} aria-label={optionLabel(item)} title={optionLabel(item)} className={imagesOnly?"relative flex items-center justify-center h-[106px] sm:h-[120px] rounded-2xl border overflow-hidden bg-white cursor-pointer transition-colors duration-200 "+(isActive?"border-[#171615] ring-1 ring-[#171615]":"border-[#e2dcd2] hover:border-[#9e968b]")+" disabled:opacity-40":textOnly?"relative flex items-center justify-center min-h-[48px] rounded-xl border px-4 py-3 text-center cursor-pointer transition-colors duration-200 "+(isActive?"border-[#171615] ring-1 ring-[#171615] bg-white font-semibold text-[#171615]":"border-[#e2dcd2] bg-[#faf8f3] text-[#242222] hover:border-[#9e968b] hover:bg-white")+" disabled:opacity-40":"relative flex flex-col items-center justify-center gap-2 min-h-[106px] rounded-2xl border bg-white p-3 text-center cursor-pointer transition-colors duration-200 "+(isActive?"border-[#171615] ring-1 ring-[#171615] font-semibold":"border-[#e2dcd2] hover:border-[#9e968b]")+" disabled:opacity-40"} onClick={()=>{if(!preferred)return;const next=new URLSearchParams(params.toString());for(const name of Array.from(next.keys()))if(isFulfillmentOption(name))next.delete(name);customerOptions(preferred.selectedOptions).forEach(o=>next.set(o.name.toLowerCase(),o.value));router.replace(createUrl(pathname,next),{scroll:false});}}>{isActive&&imagesOnly&&<span aria-hidden="true" className="absolute right-2.5 top-2.5 z-10 h-2 w-2 rounded-full bg-[#171615]"/>}{imagesOnly?<Image src={thumb!} alt="" fill sizes="(max-width: 640px) 45vw, 220px" className="object-contain p-2"/>:<>{thumb&&<Image src={thumb} alt="" width={88} height={88} className="rounded object-contain aspect-square"/>}{(accessory(item)||!thumb||!colorValues.test(item.trim()))&&<span className="text-sm">{optionLabel(item)}</span>}</>}{!preferred&&<span className="sr-only"> – slut i lager</span>}</button>
       })}
     </div></fieldset>
   })}
 </div>;
}
