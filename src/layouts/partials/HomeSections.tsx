import Link from "next/link";
import Image from "next/image";
import {LuArrowUpRight as FiArrowUpRight,LuLayoutGrid as FiGrid,LuTruck,LuHeadphones,LuRotateCcw} from "react-icons/lu";
import {getCollections,getCollectionProducts,getProducts,getProduct} from "@/lib/shopify";
import type {Collection,Product} from "@/lib/shopify/types";
import FeaturedProducts from "@/partials/FeaturedProducts";
import Spotlight from "@/components/product/Spotlight";
import FeatureHotspots from "@/components/FeatureHotspots";
import MerchandiseRail from "@/components/product/ProductRail";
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
function ProductRail({group}:{group:Group}){
 return <section className="container pawlira-home-section pawlira-home-product-rail"><Heading eyebrow="" title={group.category.title}/>
  <MerchandiseRail products={group.products.slice(0,6)} label={group.category.title}/>
 </section>;
}
export default async function HomeSections(){
 const [allCollections,all,featured]=await Promise.all([getCollections().catch(()=>[]),getProducts({}).catch(()=>({products:[]})),getCollectionProducts({collection:config.shopify.collections.featured_products,first:8}).catch(()=>({products:[]}))]);
 const categories=(allCollections as Category[]).filter(c=>!["frontpage","home-page","homepage","featured-products","all"].includes(c.handle)&&!c.handle.startsWith("hidden")&&c.title.toLowerCase()!=="home page").map(c=>({...c,title:categoryName(c.title)})).slice(0,6);
 const groups:Group[]=await Promise.all(categories.map(async category=>{const result=await getCollectionProducts({collection:category.handle,first:6}).catch(()=>({products:[]}));return {category,products:result.products};}));
 const available=groups.filter(g=>g.products.length||g.category.image?.url);
 const catalog=unique([...featured.products,...all.products,...groups.flatMap(g=>g.products)]);
 const categoryPicks=available.flatMap(g=>[...g.products].sort((a,b)=>Number(b.availableForSale)-Number(a.availableForSale)).slice(0,2));
 const ranked=unique([...categoryPicks,...featured.products,...catalog]).filter(p=>picture(p));
 const featuredProducts=[...ranked.filter(p=>p.availableForSale),...ranked.filter(p=>!p.availableForSale)].slice(0,6);
 const used=new Set(featuredProducts.map(p=>p.id));
 const spotlightProducts=unique([...available.flatMap(g=>g.products.filter(p=>p.availableForSale&&picture(p)).slice(0,1)),...catalog.filter(p=>!used.has(p.id)&&p.availableForSale&&picture(p)),...catalog.filter(p=>p.availableForSale&&picture(p))]).slice(0,4);
 const litter=available.find(g=>/kattlå|kattla|litter|toalett/i.test(g.category.title+" "+g.category.handle));
 const featuredLitter=litter?.products.find(p=>p.availableForSale&&picture(p))||litter?.products.find(p=>picture(p));
 const engineeringModel=featuredLitter?await getProduct(featuredLitter.handle).catch(()=>undefined):undefined;
 const tech=engineeringModel?hotspotSpecifications(productFields(engineeringModel)):[];
 return <div className="pawlira-home-content pawlira-restored-home">
 {available.length>0&&<div className="pawlira-band pawlira-band-white"><section id="kategorier" className="container pawlira-home-section scroll-mt-36"><Heading eyebrow="" title="Kategorier"/><div className="pawlira-home-categories">{available.map(group=><CategoryCard key={group.category.handle} group={group}/>)}</div></section></div>}
 {featuredProducts.length>0&&<div className="pawlira-band pawlira-band-white"><section id="utvalda-produkter" className="container pawlira-home-section pawlira-home-featured scroll-mt-36"><Heading eyebrow="" title="Utvalda produkter"/><FeaturedProducts products={featuredProducts} showAllLink={false}/></section></div>}
 {litter&&litter.products.length>0&&<ProductRail group={litter}/>}
 {litter&&<section className="container pawlira-home-section pawlira-home-decision" aria-labelledby="pawlira-home-decision-title">
  <div className="pawlira-home-decision-inner">
   <div className="pawlira-home-decision-copy"><h2 id="pawlira-home-decision-title">Vilken kattlåda passar din katt?</h2><p>Öppen eller sluten konstruktion? Jämför modellernas funktioner, mått och alternativ för att hitta rätt för din katt och ditt hem.</p><Link href={"/compare?c="+encodeURIComponent(litter.category.handle)} className="btn btn-primary rounded-full">Jämför modeller <FiArrowUpRight size={18} strokeWidth={1.5}/></Link></div>
   <div className="pawlira-home-decision-art"><Image src="/images/product-clean-transparent.webp" alt="" fill sizes="(max-width:767px) 85vw, 42vw" className="object-contain"/></div>
  </div>
 </section>}
 {spotlightProducts.length>0&&<div className="pawlira-band pawlira-band-white"><Spotlight products={spotlightProducts} showHeadingLink={false}/></div>}
 <section className="pawlira-home-brand pawlira-home-brand-banner" aria-labelledby="pawlira-home-brand-banner-title"><div className="pawlira-home-brand-banner-content"><h2 id="pawlira-home-brand-banner-title"><span>En smartare vardag.</span><span>Ett bättre kattliv.</span></h2><p className="pawlira-home-brand-banner-description"><span>Genomtänkt teknik för dig, din katt</span><span>och ditt hem.</span></p><Link href="/about" className="pawlira-home-brand-banner-cta"><span>Upptäck Pawlira</span><FiArrowUpRight size={28} strokeWidth={1.8}/></Link></div></section>
 {litter&&<div className="pawlira-band pawlira-band-white"><FeatureHotspots showHeadingLink={false} image={engineeringModel?picture(engineeringModel):featuredLitter?picture(featuredLitter):litter.category.image} href={collectionPath(litter.category)} model={engineeringModel?{title:engineeringModel.title,href:path(engineeringModel),specs:tech}:undefined}/></div>}
 <section className="container pawlira-home-section pawlira-home-confidence" aria-labelledby="pawlira-home-confidence-title">
  <h2 id="pawlira-home-confidence-title">Handla tryggt hos Pawlira</h2>
  <div className="pawlira-home-confidence-grid">
   {[
    {Icon:LuTruck,title:"Fri frakt inom Sverige",text:"Ingen leveransavgift på beställningar inom Sverige.",href:"/shipping-policy"},
    {Icon:LuRotateCcw,title:"Retur och ångerrätt",text:"Läs om hur returer och ångerrätt fungerar.",href:"/refund-policy"},
    {Icon:LuHeadphones,title:"Hjälp när du behöver den",text:"Frågor om produkter eller beställningar? Kontakta vår kundservice.",href:"/contact"}
   ].map(({Icon,title,text,href})=><Link key={href} href={href} className="pawlira-home-confidence-item"><Icon size={28} strokeWidth={1.5} aria-hidden="true"/><div><h3>{title}</h3><p>{text}</p></div><FiArrowUpRight size={19} strokeWidth={1.5} aria-hidden="true"/></Link>)}
  </div>
 </section>
 <div className="pawlira-band pawlira-band-warm"><Suspense fallback={<section id="faq" className="container pawlira-home-section"><h2 className="pawlira-large-heading">Vanliga frågor</h2></section>}><FaqSection/></Suspense></div>
 
 </div>;
}
