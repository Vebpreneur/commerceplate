import ProductGuide from "@/components/ProductGuide";
import {getCollections,getCollectionProducts} from "@/lib/shopify";
import {categoryName,modelName} from "@/lib/utils/modelName";
import Link from "next/link";
import PawliraPageHero from "@/partials/PawliraPageHero";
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
 <section className="container pawlira-home-section"><div className="pawlira-section-heading"><div><h2>Fördjupa dig innan du väljer</h2><p className="pawlira-section-description">Praktiska råd för respektive produktfamilj.</p></div></div><div className="pawlira-support-grid">{[
 {title:"Kattlådor",href:"/guider/valja-sjalvrengorande-kattlada",detail:"Öppning, viktgränser, strökompatibilitet och säker användning."},
 {title:"Foderautomater",href:"/guider/valja-foderautomat",detail:"Portioner, fodertyp, måltidsrutiner och enkel rengöring."},
 {title:"Vattenfontäner",href:"/guider/valja-vattenfontan",detail:"Vattenvolym, material, filterlösningar och daglig skötsel."}
 ].map(item=><Link className="pawlira-guide-card" key={item.href} href={item.href}><h3>{item.title}</h3><p>{item.detail}</p><span className="pawlira-text-link">Läs guiden</span></Link>)}</div></section>
 <section className="container pawlira-home-section"><div className="pawlira-policy-summary"><h2>Behöver du hjälp att bestämma dig?</h2><p>Jämför upp till tre modeller från samma produktkategori eller kontakta oss om du behöver hjälp att tolka en specifikation.</p><div className="mt-5 flex flex-wrap gap-3"><Link className="btn btn-primary rounded-full" href="/compare">Jämför modeller</Link><Link className="btn btn-outline-primary rounded-full" href="/contact">Kontakta kundservice</Link></div></div></section>
 </div>;
}
