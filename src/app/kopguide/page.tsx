import ProductGuide from "@/components/ProductGuide";
import {getCollections,getCollectionProducts} from "@/lib/shopify";
import {categoryName,modelName} from "@/lib/utils/modelName";
import Image from "next/image";
import Link from "next/link";
import PawliraPageHero from "@/partials/PawliraPageHero";
import {LuArrowUpRight} from "react-icons/lu";
export const metadata={title:"Köpguide | Pawlira",description:"Hitta rätt kattlåda, foderautomat eller vattenfontän."};
export default async function BuyingGuide({searchParams}:{searchParams:Promise<{c?:string|string[]}>}){
 const requested=(await searchParams).c;
 const initialHandle=Array.isArray(requested)?requested[0]:requested;
 const collections=await getCollections().catch(()=>[]);
 const rank=(title:string)=>/kattlå|kattla|litter/i.test(title)?0:/foder|feed/i.test(title)?1:/vatten|fontän/i.test(title)?2:3;
 const selected=collections.filter(c=>!["frontpage","home-page","homepage","featured-products","all"].includes(c.handle)&&!c.handle.startsWith("hidden")&&c.title.toLowerCase()!=="home page").sort((a,b)=>rank(a.title)-rank(b.title)).slice(0,6);
 const categories=await Promise.all(selected.map(async c=>{
  const result=await getCollectionProducts({collection:c.handle,first:4}).catch(()=>({products:[]}));
  const products=result.products.slice(0,4).map(p=>({
   id:p.id,
   handle:p.handle,
   title:modelName(p.title),
   image:p.featuredImage||p.images[0]||null,
   price:p.priceRange.minVariantPrice,
   availableForSale:p.availableForSale
  }));
  return {title:categoryName(c.title),handle:c.handle,image:result.products[0]?.featuredImage,products};
 }));
 return <div className="pawlira-buying-guide-page"><PawliraPageHero title="Köpguide"/>{categories.length?<ProductGuide categories={categories} initialHandle={initialHandle}/>:<section className="container pawlira-home-section"><div className="pawlira-empty-catalog"><h2>Köpguiden är tillfälligt otillgänglig</h2><p>Utforska sortimentet och jämför modellernas uppgifter på produktsidorna.</p><Link href="/products" className="btn btn-primary rounded-full">Alla produkter</Link></div></section>}
 <section className="pawlira-buying-guide-reads"><div className="container"><div className="pawlira-section-heading"><div><h2>Fördjupa dig innan du väljer</h2><p className="pawlira-section-description">Läs det viktigaste att jämföra för den produkt du tittar på.</p></div></div><div className="pawlira-buying-guide-card-grid">{[
 {title:"Så väljer du självrengörande kattlåda",category:"Kattlådor",href:"/guider/valja-sjalvrengorande-kattlada",detail:"Öppning, viktgränser, strökompatibilitet och säker användning.",image:"/images/Pawlira-kattlådor-produktsida-kategori-banner.png",alt:"Självrengörande kattlåda i ett ljust skandinaviskt hem"},
 {title:"Så väljer du foderautomat",category:"Foderautomater",href:"/guider/valja-foderautomat",detail:"Portioner, fodertyp, måltidsrutiner och enkel rengöring.",image:"/images/Pawlira-foderautomater-kategori-banner-produktsida.png",alt:"Foderautomat för katt i hemmiljö"},
 {title:"Så väljer du vattenfontän",category:"Vattenfontäner",href:"/guider/valja-vattenfontan",detail:"Vattenvolym, material, filterlösningar och daglig skötsel.",image:"/images/Pawlira-vattenfontäner-produktsida-kategori-banner.png",alt:"Vattenfontän för katt i ett ljust hem"}
 ].map(item=><Link className="pawlira-buying-guide-card" key={item.href} href={item.href}><div className="pawlira-buying-guide-card-photo"><Image src={item.image} alt={item.alt} width={760} height={490} sizes="(max-width:767px) 90vw, (max-width:1023px) 46vw, 31vw"/></div><div className="pawlira-buying-guide-card-copy"><span className="pawlira-buying-guide-card-category">{item.category}</span><h3>{item.title}</h3><p>{item.detail}</p><span className="pawlira-text-link">Läs hela guiden <LuArrowUpRight size={17} strokeWidth={1.5}/></span></div></Link>)}</div></div></section>
 </div>;
}
