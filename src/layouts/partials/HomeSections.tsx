import Link from "next/link";
import Image from "next/image";
import {LuArrowUpRight as FiArrowUpRight,LuLayoutGrid as FiGrid} from "react-icons/lu";
import {getCollections,getCollectionProducts,getProducts,getProduct} from "@/lib/shopify";
import type {Collection,Product} from "@/lib/shopify/types";
import FeaturedProducts from "@/partials/FeaturedProducts";
import Spotlight from "@/components/product/Spotlight";
import FeatureHotspots from "@/components/FeatureHotspots";
import CatalogPrice from "@/components/product/CatalogPrice";
import {customerTitle} from "@/lib/utils/customerTitle";
import {specifications} from "@/lib/utils/productSpecifications";
import {LuCheck,LuClock,LuDroplet} from "react-icons/lu";
import {customerText} from "@/lib/utils/customerProduct";

import FaqSection from "@/partials/FaqSection";
import {Suspense} from "react";
import config from "@/config/config.json";

import {categoryName} from "@/lib/utils/modelName";
import {productFields} from "@/lib/utils/productFields";
import {hotspotSpecifications} from "@/lib/utils/productSpecifications";


type Category = Collection & {image?:{url:string;altText?:string}|null};
type Group = {category:Category;products:Product[]};
const path=(product:Product)=>"/products/"+encodeURIComponent(product.handle);
const collectionPath=(category:Category)=>"/products?c="+encodeURIComponent(category.handle);
const picture=(product:Product)=>product.featuredImage?.url?product.featuredImage:product.images?.find(i=>i.url);
const unique=(products:Product[])=>Array.from(new Map(products.map(p=>[p.id,p])).values());
function Photo({image,alt,cover=false,className=""}:{image:{url:string;altText?:string}|undefined|null;alt:string;cover?:boolean;className?:string}){
 return image?.url?<Image src={image.url} alt={image.altText||alt} fill sizes="(max-width: 767px) 90vw, (max-width: 1199px) 50vw, 600px" className={(cover?"object-cover":"object-contain")+" "+className}/>:null;
}
function Heading({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){
 return <div className="pawlira-section-heading"><div>{eyebrow&&<p className="pawlira-eyebrow">{eyebrow}</p>}<h2>{title}</h2>{description&&<p className="pawlira-section-description">{description}</p>}</div></div>;
}
function CategoryCard({group}:{group:Group}){
 const {category,products}=group;
 const img=category.image?.url?category.image:products.map(picture).find(Boolean);
 return <Link href={collectionPath(category)} className="pawlira-home-category pawlira-clean-category">
  <div className="pawlira-home-category-photo">{img?<Photo image={img} alt={category.title} cover={!!category.image?.url}/>:<div className="h-full flex items-center justify-center"><FiGrid size={60} className="text-black" strokeWidth={1.5}/></div>}</div>
  <div className="pawlira-home-category-caption"><div><h3>{category.title}</h3></div><span className="pawlira-category-arrow"><FiArrowUpRight size={23} strokeWidth={1.5}/></span></div>
 </Link>;
}
function ProductRail({group,products}:{group:Group;products:Product[]}){
 return <section className="container pawlira-home-section pawlira-model-guide" aria-labelledby="home-model-guide-title">
 <h2 id="home-model-guide-title">Hitta rätt kattlåda för din katt</h2>
 <div className="pawlira-model-guide-grid" tabIndex={0} aria-label="Kattlådemodeller">{products.map(product=>{
 const specs=specifications(productFields(product),product.descriptionHtml).filter(s=>/kapacitet|volym|kattvikt|sensor|ljudnivå|anslutning|mått|material|avfallsbehållare/i.test(s.label)&&s.value.length<=100&&!/^(okänt|ej angivet|ej specificerat|saknas)$/i.test(s.value.trim())).slice(0,5);
 const title=customerTitle(product.title);
 const summary=customerText(product.description||"").replace(/\s+/g," ").trim();
 const first=summary.split(/(?<=[.!?])\s+/)[0]||"";
 return <article className="pawlira-model-guide-card" key={product.id}>
 <Link href={path(product)} className="pawlira-model-guide-photo" aria-label={title}><Photo image={picture(product)} alt={title}/></Link>
 <div className="pawlira-model-guide-copy"><CatalogPrice product={product} showStock={false}/><h3><Link href={path(product)}>{title}</Link></h3>{first.length>0&&first.length<=150&&<p>{first}</p>}
 {specs.length>0&&<ul>{specs.map(s=><li key={s.label}><span className="pawlira-model-guide-check"><LuCheck size={12}/></span><span>{s.label}: {s.value}</span></li>)}</ul>}
 <Link href={path(product)} className="btn btn-primary rounded-full pawlira-model-guide-cta">Visa produkt <FiArrowUpRight size={16}/></Link></div></article>})}</div>
 <div className="pawlira-model-guide-actions"><Link href={"/compare?c="+encodeURIComponent(group.category.handle)} className="btn btn-outline-primary rounded-full">Jämför modeller <FiArrowUpRight size={17}/></Link><Link href={collectionPath(group.category)} className="btn btn-outline-primary rounded-full">Visa alla kattlådor <FiArrowUpRight size={17}/></Link></div>
 </section>;
}
export default async function HomeSections(){
 const [allCollections,all,featured]=await Promise.all([getCollections().catch(()=>[]),getProducts({}).catch(()=>({products:[]})),getCollectionProducts({collection:config.shopify.collections.featured_products,first:8}).catch(()=>({products:[]}))]);
 const categories=(allCollections as Category[]).filter(c=>!["frontpage","home-page","homepage","featured-products","all"].includes(c.handle)&&!c.handle.startsWith("hidden")&&c.title.toLowerCase()!=="home page").map(c=>({...c,title:categoryName(c.title)})).slice(0,6);
 const groups:Group[]=await Promise.all(categories.map(async category=>{const result=await getCollectionProducts({collection:category.handle,first:6}).catch(()=>({products:[]}));return {category,products:result.products};}));
 const available=groups.filter(g=>g.products.length>0);
 const catalog=unique([...featured.products,...all.products,...groups.flatMap(g=>g.products)]);
 const categoryPicks=available.flatMap(g=>[...g.products].sort((a,b)=>Number(b.availableForSale)-Number(a.availableForSale)).slice(0,2));
 const ranked=unique([...categoryPicks,...featured.products,...catalog]).filter(p=>picture(p));
 const featuredProducts=[...ranked.filter(p=>p.availableForSale),...ranked.filter(p=>!p.availableForSale)].slice(0,6);
 const used=new Set(featuredProducts.map(p=>p.id));
 const spotlightProducts=unique([...available.flatMap(g=>g.products.filter(p=>!used.has(p.id)&&p.availableForSale&&picture(p)).slice(0,1)),...catalog.filter(p=>!used.has(p.id)&&p.availableForSale&&picture(p)),...available.flatMap(g=>g.products.filter(p=>p.availableForSale&&picture(p)).slice(0,1)),...catalog.filter(p=>p.availableForSale&&picture(p))]).slice(0,4);
 const litter=available.find(g=>/kattlå|kattla|litter|toalett/i.test(g.category.title+" "+g.category.handle));
 const feed=available.find(g=>/foder|feed/i.test(g.category.title+" "+g.category.handle)&&g.products.length>0);
 const flow=available.find(g=>/vatten|fontän|fontan|fountain|flow/i.test(g.category.title+" "+g.category.handle)&&g.products.length>0);
 const routines=[
  {group:feed,image:"/images/product-feed-transparent.webp",Icon:LuClock,details:["Måltider och portioner","Kapacitet och styrning"],title:"Måltider med en tydlig rutin",text:"Planera kattens måltider med en foderautomat som passar dess behov. Jämför kapacitet, portionsinställningar och styrning.",cta:"Utforska foderautomater"},
  {group:flow,image:"/images/product-flow-transparent.webp",Icon:LuDroplet,details:["Vattenkapacitet","Material och rengöring"],title:"Vatten nära till hands",text:"Hitta en vattenfontän som passar kattens vardag. Jämför kapacitet, konstruktion och hur enkelt den är att rengöra.",cta:"Utforska vattenfontäner"}
 ];
 const featuredLitter=litter?.products.find(p=>p.availableForSale&&picture(p))||litter?.products.find(p=>picture(p));
 const engineeringModel=featuredLitter?await getProduct(featuredLitter.handle).catch(()=>undefined):undefined;
 const tech=engineeringModel?hotspotSpecifications(productFields(engineeringModel)):[];
 const guideModels=litter?await Promise.all(litter.products.filter(p=>picture(p)).slice(0,3).map(async p=>await getProduct(p.handle).catch(()=>p)||p)):[];
 return <div className="pawlira-home-content pawlira-restored-home">
 <section className="container pawlira-home-offer" aria-label="Fri frakt"><div className="pawlira-home-offer-inner"><div className="pawlira-offer-heading"><h2>Fri frakt inom EU</h2><p>På alla beställningar</p></div><div className="pawlira-home-offer-action"><p>Upptäck smarta produkter för kattens vardag.</p><Link href="/products" className="btn btn-primary rounded-full">Handla nu <FiArrowUpRight size={16}/></Link></div></div></section>
 {available.length>0&&<div className="pawlira-band pawlira-band-white"><section id="kategorier" className="container pawlira-home-section scroll-mt-36"><Heading eyebrow="" title="Kategorier"/><div className="pawlira-home-categories">{available.map(group=><CategoryCard key={group.category.handle} group={group}/>)}</div></section></div>}
 {featuredProducts.length>0&&<div className="pawlira-band pawlira-band-white"><section id="utvalda-produkter" className="container pawlira-home-section pawlira-home-featured scroll-mt-36"><Heading eyebrow="" title="Utvalda produkter"/><FeaturedProducts products={featuredProducts} showAllLink={false}/></section></div>}
 {litter&&guideModels.length>0&&<ProductRail group={litter} products={guideModels}/>}
 {litter&&featuredLitter&&<div className="pawlira-band pawlira-band-white"><FeatureHotspots showHeadingLink={false} image={engineeringModel?picture(engineeringModel):featuredLitter?picture(featuredLitter):litter.category.image} href={collectionPath(litter.category)} model={{title:(engineeringModel||featuredLitter).title,href:path(engineeringModel||featuredLitter),specs:tech}}/></div>}
 <section className="pawlira-home-brand pawlira-home-brand-banner" aria-labelledby="pawlira-home-brand-banner-title"><div className="pawlira-home-brand-banner-content"><h2 id="pawlira-home-brand-banner-title"><span>En smartare vardag.</span><span>Ett bättre kattliv.</span></h2><p className="pawlira-home-brand-banner-description"><span>Genomtänkt teknik för dig, din katt</span><span>och ditt hem.</span></p><Link href="/about" className="pawlira-home-brand-banner-cta"><span>Upptäck Pawlira</span><FiArrowUpRight size={28} strokeWidth={1.8}/></Link></div></section>
 {spotlightProducts.length>0&&<div className="pawlira-band pawlira-band-white pawlira-home-spotlight-band"><Spotlight products={spotlightProducts} showHeadingLink={false}/></div>}
 {routines.some(r=>r.group)&&<section className="container pawlira-home-section pawlira-home-routines" aria-labelledby="pawlira-routines-title">
  <div className="pawlira-section-heading"><h2 id="pawlira-routines-title">Smarta rutiner, varje dag</h2></div>
  <div className="pawlira-routines-grid">{routines.map(({group,image,Icon,details,title,text,cta})=>group&&<article key={group.category.handle} className="pawlira-routine">
   <div className="pawlira-routine-art"><Image src={image} alt="" fill sizes="(max-width:767px) 85vw, 25vw" className="object-contain"/></div>
   <div className="pawlira-routine-copy"><span className="pawlira-routine-symbol"><Icon size={24} strokeWidth={1.5}/></span><h3>{title}</h3><p>{text}</p><ul className="pawlira-routine-details">{details.map(detail=><li key={detail}><LuCheck size={15}/>{detail}</li>)}</ul><Link href={collectionPath(group.category)} className="btn btn-outline-primary rounded-full pawlira-routine-cta">{cta}<FiArrowUpRight size={18} strokeWidth={1.5}/></Link></div>
  </article>)}</div>
 </section>}
 <div className="pawlira-home-guide-band"><section className="container pawlira-home-section pawlira-home-acclimation"><div className="pawlira-home-acclimation-photo"><Image src="/images/about-everyday.webp" alt="Katt som undersöker en kattlåda i hemmiljö" fill sizes="(max-width:767px) 90vw, 50vw" className="object-cover"/></div><div className="pawlira-home-acclimation-copy"><h2>Låt katten vänja sig i sin egen takt</h2><p>Ge katten tid att utforska den nya produkten i lugn och ro. Vår guide hjälper dig att introducera nya rutiner steg för steg, med kattens trygghet i fokus.</p><Link href="/guider/introducera-ny-kattprodukt" className="btn btn-primary rounded-full">Läs guiden <FiArrowUpRight size={17}/></Link></div></section>
 <div className="pawlira-band pawlira-band-white pawlira-home-faq-band"><Suspense fallback={<section id="faq" className="container pawlira-home-section"><h2 className="pawlira-large-heading">Vanliga frågor</h2></section>}><FaqSection/></Suspense></div></div>
 
 </div>;
}
