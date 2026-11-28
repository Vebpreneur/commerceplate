import Link from "next/link";
import Image from "next/image";
import {LuArrowUpRight as FiArrowUpRight,LuLayoutGrid as FiGrid} from "react-icons/lu";
import {getCollections,getCollectionProducts,getProducts} from "@/lib/shopify";
import type {Collection,Product} from "@/lib/shopify/types";
import FeaturedProducts from "@/partials/FeaturedProducts";
import FaqSection from "@/partials/FaqSection";
import {Suspense} from "react";
import config from "@/config/config.json";

import {categoryName} from "@/lib/utils/modelName";


type Category = Collection & {image?:{url:string;altText?:string}|null};
type Group = {category:Category;products:Product[]};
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
export default async function HomeSections(){
 const [allCollections,all,featured]=await Promise.all([getCollections().catch(()=>[]),getProducts({}).catch(()=>({products:[]})),getCollectionProducts({collection:config.shopify.collections.featured_products,first:8}).catch(()=>({products:[]}))]);
 const categories=(allCollections as Category[]).filter(c=>!["frontpage","home-page","homepage","featured-products","all"].includes(c.handle)&&!c.handle.startsWith("hidden")&&c.title.toLowerCase()!=="home page").map(c=>({...c,title:categoryName(c.title)})).slice(0,6);
 const groups:Group[]=await Promise.all(categories.map(async category=>{const result=await getCollectionProducts({collection:category.handle,first:6}).catch(()=>({products:[]}));return {category,products:result.products};}));
 const available=groups.filter(g=>g.products.length||g.category.image?.url);
 const catalog=unique([...featured.products,...all.products,...groups.flatMap(g=>g.products)]);
 const series=(g:Group)=>/kattlå|kattla|litter|toalett|clean/i.test(g.category.title+" "+g.category.handle)?0:/foder|feed/i.test(g.category.title+" "+g.category.handle)?1:/vatten|flow|fountain/i.test(g.category.title+" "+g.category.handle)?2:3;
 const core=available.filter(g=>series(g)<3).sort((a,b)=>series(a)-series(b));
 const candidates=core.map(g=>unique([...featured.products.filter(p=>g.products.some(item=>item.id===p.id)),...g.products]).filter(p=>p.availableForSale&&picture(p)));
 const featuredProducts=unique([...candidates.flatMap(list=>list.slice(0,2)),...catalog.filter(p=>p.availableForSale&&picture(p)&&core.some(g=>g.products.some(item=>item.id===p.id)))]).slice(0,6);
 const litter=core.find(g=>series(g)===0);
 const compareHref=litter?"/compare?c="+encodeURIComponent(litter.category.handle):"/compare";
 const benefits=[
 {title:"Mindre tid åt rengöring",description:"En självrengörande kattlåda kan minska den dagliga manuella rensningen. Välj en modell som passar kattens storlek och dina rutiner.",href:core.find(g=>series(g)===0)},
 {title:"Måltider på rätt tid",description:"Planera portioner och matning utifrån kattens behov och automatens funktioner.",href:core.find(g=>series(g)===1)},
 {title:"En enklare vattenrutin",description:"Gör vatten tillgängligt med en fontän som passar hemmet och är enkel att sköta.",href:core.find(g=>series(g)===2)}
 ];
 return <div className="pawlira-home-content pawlira-restored-home">
 {available.length>0&&<div className="pawlira-band pawlira-band-white"><section id="kategorier" className="container pawlira-home-section scroll-mt-36"><Heading eyebrow="" title="Utforska våra produktserier"/><div className="pawlira-home-categories">{[...core,...available.filter(g=>series(g)===3)].map(group=><CategoryCard key={group.category.handle} group={group}/>)}</div></section></div>}
 {featuredProducts.length>0&&<div className="pawlira-band pawlira-band-white"><section id="utvalda-produkter" className="container pawlira-home-section pawlira-home-featured scroll-mt-36"><Heading eyebrow="" title="Utvalda produkter"/><FeaturedProducts products={featuredProducts} showAllLink={true}/></section></div>}
 <div className="pawlira-band pawlira-band-warm"><section className="container pawlira-home-section"><Heading eyebrow="" title="Smart teknik. Naturlig omtanke." description="Tre sätt att förenkla vardagens rutiner, med kattens behov i centrum."/><div className="pawlira-about-paths grid grid-cols-1 md:grid-cols-3 gap-6">{benefits.filter(item=>item.href).map(item=><Link key={item.title} href={collectionPath(item.href!.category)}><h3>{item.title}</h3><p>{item.description}</p><span className="pawlira-text-link">Utforska serien<FiArrowUpRight size={18}/></span></Link>)}</div></section></div>
 {litter&&<div className="pawlira-band pawlira-band-white"><section className="container pawlira-home-section"><Heading eyebrow="" title="Hitta rätt kattlåda" description="Jämför modeller sida vid sida utifrån pris, mått, kapacitet och funktioner. Kontrollera alltid modellens vikt- och åldersgränser innan du väljer."/><Link href={compareHref} className="btn btn-primary rounded-full">Jämför kattlådor<FiArrowUpRight size={18}/></Link></section></div>}
 <section className="pawlira-home-brand pawlira-home-brand-banner" aria-labelledby="pawlira-home-brand-banner-title"><div className="pawlira-home-brand-banner-content"><p className="pawlira-home-brand-banner-eyebrow"><span>Om Pawlira</span></p><h2 id="pawlira-home-brand-banner-title"><span>En smartare vardag.</span><span>Ett bättre kattliv.</span></h2><p className="pawlira-home-brand-banner-description"><span>Genomtänkt teknik för dig, din katt</span><span>och ditt hem.</span></p><Link href="/about" className="pawlira-home-brand-banner-cta"><span>Upptäck Pawlira</span><FiArrowUpRight size={28} strokeWidth={1.8}/></Link></div></section>
 <div className="pawlira-band pawlira-band-white"><section className="container pawlira-home-section"><Heading eyebrow="" title="Handla tryggt hos Pawlira"/><div className="pawlira-about-paths grid grid-cols-1 md:grid-cols-3 gap-6">{[{title:"Leverans",description:"Fri frakt inom Sverige. Läs aktuella leveranstider och villkor.",href:"/shipping-policy"},{title:"Retur och reklamation",description:"Se vad som gäller om du vill returnera en vara eller behöver reklamera.",href:"/refund-policy"},{title:"Kundservice",description:"Få hjälp med produktval och frågor om din beställning.",href:"/contact"}].map(item=><Link key={item.href} href={item.href}><h3>{item.title}</h3><p>{item.description}</p><span className="pawlira-text-link">Läs mer<FiArrowUpRight size={18}/></span></Link>)}</div></section></div>
 <div className="pawlira-band pawlira-band-warm"><Suspense fallback={<section id="faq" className="container pawlira-home-section"><h2 className="pawlira-large-heading">Vanliga frågor</h2></section>}><FaqSection/></Suspense></div>
 
 </div>;
}
