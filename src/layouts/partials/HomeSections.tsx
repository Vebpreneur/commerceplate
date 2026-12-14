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
import {LuCheck,LuBookOpen,LuCat,LuSmartphone,LuPlus,LuGitCompare} from "react-icons/lu";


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
 const title=customerTitle(product.title);
 const model=title.match(/CLEAN\s*\d+/i)?.[0].toUpperCase().replace(/\s+/g," ");
 const editorial:Record<string,{intro:string;badge:string;tone:string;points:string[]}>={
 "CLEAN 10":{intro:"Rymlig och omsluten.",badge:"76 L",tone:"gold",points:["Kammarvolym 76 L","Avfallsbehållare 13 L","Rörelse- och viktsensorer"]},
 "CLEAN 07":{intro:"Öppen och rymlig.",badge:"75 L",tone:"blue",points:["Trumvolym 75 L","Avfallsbehållare 11 L","Separat avfallsuppsamling"]},
 "CLEAN 11":{intro:"Omsluten design.",badge:"2 färger",tone:"dark",points:["Helsluten konstruktion","Blått eller grönt","Plastkonstruktion"]},
 "CLEAN 05":{intro:"Rund design med kattöron.",badge:"CLEAN",tone:"gold",points:[]}
 };
 const curated=model?editorial[model]:undefined;
 const specs=specifications(productFields(product),product.descriptionHtml).filter(s=>/kapacitet|volym|kattvikt|sensor|ljudnivå|anslutning|mått|material|avfallsbehållare/i.test(s.label)&&s.value.length<=34&&s.label.length+s.value.length<=44&&!/^(okänt|ej angivet|ej specificerat|saknas)$/i.test(s.value.trim())).slice(0,5);
 const points=curated?.points.length?curated.points:specs.map(s=>s.label+": "+s.value);
 return <article className="pawlira-model-guide-card" key={product.id}>
 <Link href={path(product)} className="pawlira-model-guide-photo" aria-label={title}><Photo image={picture(product)} alt={title}/><span className={"pawlira-model-badge pawlira-model-badge-"+(curated?.tone||"dark")}><small>PAWLIRA</small><strong>{curated?.badge||"CLEAN"}</strong><small>{curated?"MODELLFAKTA":"MODELLSERIE"}</small></span></Link>
 <div className="pawlira-model-guide-copy"><CatalogPrice product={product} showStock={false}/><h3><Link href={path(product)}>{title}</Link></h3>{curated?<p>{curated.intro}</p>:<p>Självrengörande kattlåda.</p>}
 {points.length>0&&<ul>{points.map(point=><li key={point}><span className="pawlira-model-guide-check"><LuCheck size={12}/></span><span>{point}</span></li>)}</ul>}
 <Link href={path(product)} className="btn btn-primary rounded-full pawlira-model-guide-cta">Visa produkt</Link></div></article>})}</div>
 <div className="pawlira-model-guide-actions"><Link href={"/compare?c="+encodeURIComponent(group.category.handle)} className="btn btn-outline-primary rounded-full">Jämför modeller</Link><Link href={collectionPath(group.category)} className="btn btn-outline-primary rounded-full">Visa alla kattlådor</Link></div>
 </section>;
}
export default async function HomeSections(){
 const [allCollections,all,featured]=await Promise.all([getCollections().catch(()=>[]),getProducts({}).catch(()=>({products:[]})),getCollectionProducts({collection:config.shopify.collections.featured_products,first:8}).catch(()=>({products:[]}))]);
 const categories=(allCollections as Category[]).filter(c=>!["frontpage","home-page","homepage","featured-products","all"].includes(c.handle)&&!c.handle.startsWith("hidden")&&c.title.toLowerCase()!=="home page").map(c=>({...c,title:categoryName(c.title)})).slice(0,6);
 const groups:Group[]=await Promise.all(categories.map(async category=>{const result=await getCollectionProducts({collection:category.handle,first:6}).catch(()=>({products:[]}));return {category,products:result.products};}));
 const available=groups.filter(g=>g.products.length>0);
 const catalog=unique([...featured.products,...all.products,...groups.flatMap(g=>g.products)]);
 const categoryPicks=available.flatMap(g=>[...g.products].sort((a,b)=>Number(b.availableForSale)-Number(a.availableForSale)).slice(0,2));
 const rankedAll=unique([...categoryPicks,...featured.products,...catalog]);
 const ranked=[...rankedAll.filter(p=>picture(p)),...rankedAll.filter(p=>!picture(p))];
 const featuredProducts=[...ranked.filter(p=>p.availableForSale),...ranked.filter(p=>!p.availableForSale)].slice(0,8);
 const used=new Set(featuredProducts.map(p=>p.id));
 const spotlightProducts=unique([...available.flatMap(g=>g.products.filter(p=>!used.has(p.id)&&p.availableForSale&&picture(p)).slice(0,1)),...catalog.filter(p=>!used.has(p.id)&&p.availableForSale&&picture(p)),...available.flatMap(g=>g.products.filter(p=>p.availableForSale&&picture(p)).slice(0,1)),...catalog.filter(p=>p.availableForSale&&picture(p)),...catalog.filter(p=>!used.has(p.id)&&p.availableForSale)]).slice(0,4);
 const litter=available.find(g=>/kattlå|kattla|litter|toalett/i.test(g.category.title+" "+g.category.handle));
 const featuredLitter=litter?.products.find(p=>p.availableForSale&&picture(p))||litter?.products.find(p=>picture(p));
 const engineeringModel=featuredLitter?await getProduct(featuredLitter.handle).catch(()=>undefined):undefined;
 const tech=engineeringModel?hotspotSpecifications(productFields(engineeringModel)):[];
 const guideModels=litter?await Promise.all(litter.products.filter(p=>picture(p)&&p.availableForSale).slice(0,4).map(async p=>await getProduct(p.handle).catch(()=>p)||p)):[];
 return <div className="pawlira-home-content pawlira-restored-home">
 <section className="container pawlira-home-offer" aria-label="Fri frakt"><div className="pawlira-home-offer-inner"><div className="pawlira-offer-heading"><h2>Fri frakt inom EU</h2><p>På alla beställningar</p></div><div className="pawlira-home-offer-action"><p>Upptäck smarta produkter för kattens vardag.</p><Link href="/products" className="btn btn-primary rounded-full">Handla nu</Link></div></div></section>
 {available.length>0&&<div className="pawlira-band pawlira-band-white"><section id="kategorier" className="container pawlira-home-section scroll-mt-36"><Heading eyebrow="" title="Kategorier"/><div className="pawlira-home-categories">{available.map(group=><CategoryCard key={group.category.handle} group={group}/>)}</div></section></div>}
 {litter&&guideModels.length>0&&<ProductRail group={litter} products={guideModels}/>}
 {featuredProducts.length>0&&<div className="pawlira-band pawlira-band-white"><section id="utvalda-produkter" className="container pawlira-home-section pawlira-home-featured scroll-mt-36"><Heading eyebrow="" title="Utvalda produkter"/><FeaturedProducts products={featuredProducts} showAllLink={false}/></section></div>}
 {litter&&featuredLitter&&<div id="kattladans-funktioner" className="pawlira-band pawlira-band-white scroll-mt-36"><FeatureHotspots showHeadingLink={false} image={engineeringModel?picture(engineeringModel):featuredLitter?picture(featuredLitter):litter.category.image} href={collectionPath(litter.category)} model={{title:(engineeringModel||featuredLitter).title,href:path(engineeringModel||featuredLitter),specs:tech}}/></div>}
 <section className="pawlira-home-brand pawlira-home-brand-banner" aria-labelledby="pawlira-home-brand-banner-title"><div className="pawlira-home-brand-banner-content"><div className="pawlira-banner-kicker">Genomtänkt teknik för dig och din katt</div><h2 id="pawlira-home-brand-banner-title"><span>En smartare vardag.</span><span>Ett bättre kattliv.</span></h2><p className="pawlira-home-brand-banner-description">Smarta lösningar för hemmets dagliga rutiner.</p><Link href="/about" className="pawlira-home-brand-banner-cta"><span>Upptäck Pawlira</span></Link></div></section>
 {spotlightProducts.length>0&&<div className="pawlira-band pawlira-band-white pawlira-home-spotlight-band"><Spotlight products={spotlightProducts} showHeadingLink={false}/></div>}
 <section className="container pawlira-home-section pawlira-choice" aria-labelledby="pawlira-choice-title">
 <h2 id="pawlira-choice-title">Allt du behöver för att välja rätt</h2>
 <div className="pawlira-choice-grid">
 <Link href="/compare" className="pawlira-choice-lead">
 <div className="pawlira-choice-lead-copy"><span className="pawlira-choice-icon pawlira-choice-lead-icon"><LuGitCompare size={26} strokeWidth={1.6}/></span><h3>Hitta rätt modell för din katt</h3><p>Jämför storlek, funktioner och konstruktion sida vid sida.</p><span className="pawlira-choice-action">Utforska <span><LuPlus size={18} strokeWidth={2}/></span></span></div>
 <div className="pawlira-choice-art"><Image src="/images/product-clean-transparent.webp" alt="" fill sizes="(max-width:767px) 48vw, 260px" className="object-contain"/></div>
 </Link>
 {[
 {title:"Köpguide",text:"Hitta rätt produkt för din katt och ditt hem.",href:"/kopguide",cta:"Läs mer",Icon:LuBookOpen},
 {title:"Tillvänjning",text:"Introducera nya rutiner i kattens egen takt.",href:"/guider/introducera-ny-kattprodukt",cta:"Se guide",Icon:LuCat},
 {title:"App & funktioner",text:"Utforska sensorer, styrning och rengöring.",href:litter&&featuredLitter?"#kattladans-funktioner":"/guider/jamfora-kattprodukter",cta:"Upptäck",Icon:LuSmartphone}
 ].map(({title,text,href,cta,Icon})=><Link key={title} href={href} className="pawlira-choice-card"><span className="pawlira-choice-icon"><Icon size={26} strokeWidth={1.5}/></span><h3>{title}</h3><p>{text}</p><span className="pawlira-choice-action">{cta}<span><LuPlus size={18} strokeWidth={2}/></span></span></Link>)}
 </div></section>
 <div className="pawlira-home-guide-band"><section className="container pawlira-home-section pawlira-home-acclimation"><div className="pawlira-home-acclimation-photo"><Image src="/images/about-everyday.webp" alt="Katt som undersöker en kattlåda i hemmiljö" fill sizes="(max-width:767px) 90vw, 50vw" className="object-cover"/></div><div className="pawlira-home-acclimation-copy"><h2>Låt katten vänja sig i sin egen takt</h2><p>Ge katten tid att utforska den nya produkten i lugn och ro. Vår guide hjälper dig att introducera nya rutiner steg för steg, med kattens trygghet i fokus.</p><Link href="/guider/introducera-ny-kattprodukt" className="btn btn-primary rounded-full">Läs guiden</Link></div></section>
 <div className="pawlira-band pawlira-band-white pawlira-home-faq-band"><Suspense fallback={<section id="faq" className="container pawlira-home-section"><h2 className="pawlira-large-heading">Vanliga frågor</h2></section>}><FaqSection/></Suspense></div></div>
 
 </div>;
}
