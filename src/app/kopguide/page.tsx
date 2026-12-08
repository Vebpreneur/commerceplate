import ProductGuide from "@/components/ProductGuide";
import {getCollections,getCollectionProducts} from "@/lib/shopify";
import {categoryName} from "@/lib/utils/modelName";
import Link from "next/link";
import PawliraPageHero from "@/partials/PawliraPageHero";
export const metadata={title:"Köpguide | Pawlira",description:"Hitta rätt kattlåda, foderautomat eller vattenfontän."};
export default async function BuyingGuide({searchParams}:{searchParams:Promise<{c?:string|string[]}>}){
 const requested=(await searchParams).c;
 const initialHandle=Array.isArray(requested)?requested[0]:requested;
 const collections=await getCollections().catch(()=>[]);
 const selected=collections.filter(c=>!["frontpage","home-page","homepage","featured-products","all"].includes(c.handle)&&!c.handle.startsWith("hidden")&&c.title.toLowerCase()!=="home page").slice(0,6);
 const categories=await Promise.all(selected.map(async c=>{const result=await getCollectionProducts({collection:c.handle,first:1}).catch(()=>({products:[]}));return {title:categoryName(c.title),handle:c.handle,image:result.products[0]?.featuredImage};}));
 return <div className="pawlira-buying-guide-page"><PawliraPageHero title="Köpguide" description="Utgå från kattens behov och hemmets förutsättningar. Välj en kategori för att se vad du bör kontrollera."/>{categories.length?<ProductGuide categories={categories} initialHandle={initialHandle}/>:<section className="container pawlira-home-section"><div className="pawlira-empty-catalog"><h2>Köpguiden är tillfälligt otillgänglig</h2><p>Utforska sortimentet och jämför modellernas uppgifter på produktsidorna.</p><Link href="/products" className="btn btn-primary rounded-full">Alla produkter</Link></div></section>}
 <section className="container pawlira-home-section"><div className="pawlira-section-heading"><div><h2>Från behov till rätt produkt</h2><p className="pawlira-section-description">Tre steg för ett genomtänkt köp.</p></div></div><div className="pawlira-support-grid">{[
 {title:"01 · Utgå från katten",detail:"Fundera över kattens storlek, vanor, ålder och individuella behov. Mät platsen där produkten ska stå."},
 {title:"02 · Jämför vardagen",detail:"Jämför mått, rengöring, kapacitet, strömförsörjning och eventuella förbrukningsdelar. Välj funktioner du faktiskt behöver."},
 {title:"03 · Kontrollera före köp",detail:"Läs modellens specifikationer och vad som ingår. Kontrollera kompatibilitet och användningsgränser innan du beställer."}
 ].map(item=><article key={item.title} className="pawlira-guide-card"><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>
 <section className="container pawlira-home-section"><div className="pawlira-section-heading"><div><h2>Fördjupa dig innan du väljer</h2><p className="pawlira-section-description">Praktiska råd för respektive produktfamilj.</p></div></div><div className="pawlira-support-grid">{[
 {title:"Självrengörande kattlådor",href:"/guider/valja-sjalvrengorande-kattlada",detail:"Öppning, viktgränser, strö och säker användning."},
 {title:"Foderautomater",href:"/guider/valja-foderautomat",detail:"Portioner, fodertyp, måltidsrutiner och rengöring."},
 {title:"Vattenfontäner",href:"/guider/valja-vattenfontan",detail:"Vattenvolym, filter, material och skötsel."}
 ].map(item=><Link className="pawlira-guide-card" key={item.href} href={item.href}><h3>{item.title}</h3><p>{item.detail}</p><span className="pawlira-text-link">Läs guiden</span></Link>)}</div></section>
 <section className="container pawlira-home-section"><div className="pawlira-policy-summary"><h2>Behöver du hjälp att bestämma dig?</h2><p>Jämför upp till tre modeller från samma produktkategori eller kontakta oss om du behöver hjälp att tolka en specifikation.</p><div className="mt-5 flex flex-wrap gap-3"><Link className="btn btn-primary rounded-full" href="/compare">Jämför modeller</Link><Link className="btn btn-outline-primary rounded-full" href="/contact">Kontakta kundservice</Link></div></div></section>
 </div>;
}
