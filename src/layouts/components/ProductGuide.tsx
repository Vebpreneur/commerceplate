"use client";
import {useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {LuArrowUpRight as FiArrowRight,LuArrowUpRight as FiArrowUpRight,LuCheck as FiCheck,LuBox as FiBox} from "react-icons/lu";
type GuideProduct={id:string;handle:string;title:string;image?:{url:string;altText?:string}|null;price:{amount:string;currencyCode:string};availableForSale:boolean};
type Category={title:string;handle:string;image?:{url:string;altText?:string}|null;products?:GuideProduct[]};
function guidance(category:Category){
 const text=(category.title+" "+category.handle).toLowerCase();
 if(/kattlå|kattla|litter|toalett/.test(text))return {title:"Välja kattlåda",intro:"Utgå från kattens storlek, vanor och platsen där lådan ska stå.",checks:[["Storlek och användningsgränser","Kontrollera tillverkarens angivna vikt, ålder, öppning och utrymme inne i lådan."],["Strö och rengöring","Jämför kompatibla strötyper, avfallsbehållare och instruktioner för rengöring."],["Placering och säkerhet","Kontrollera mått, strömförsörjning och instruktioner för säker introduktion."]]};
 if(/foder|mat|feed/.test(text))return {title:"Välja foderautomat",intro:"Välj en lösning som passar fodret och de portioner din katt behöver.",checks:[["Foder och portionsstorlek","Kontrollera kompatibel foderstorlek och hur portionerna ställs in."],["Kapacitet och schema","Jämför behållarens kapacitet, antal måltider och tillgängliga inställningar."],["Ström och underhåll","Kontrollera strömförsörjning och hur behållare och skål rengörs."]]};
 if(/vatten|fontän|fontan|water|fountain/.test(text))return {title:"Välja vattenfontän",intro:"Utgå från kattens drickvanor och hur mycket plats du har hemma.",checks:[["Kapacitet och material","Jämför behållarens storlek, material och produktens mått."],["Filter och rengöring","Kontrollera filtertyp, tillgång till reservdelar och rengöringsinstruktioner."],["Placering och drift","Kontrollera strömförsörjning och de funktioner den aktuella modellen erbjuder."]]};
 return {title:"Produktval",intro:"Jämför produkter efter dina och kattens faktiska behov.",checks:[["Mått och användning","Kontrollera produktmått och tillverkarens användningsinstruktioner."],["Funktioner","Jämför funktioner, varianter och vad som ingår."],["Underhåll","Läs om rengöring, tillbehör och eventuella anslutningskrav."]]};
}
const catProfiles=(category:Category)=>{
 const text=(category.title+" "+category.handle).toLowerCase();
 const compareUrl="/compare?c="+encodeURIComponent(category.handle);
 if(/kattlå|kattla|litter|toalett/.test(text))return [
  {label:"Stor katt",heading:"Generöst utrymme och bekväm ingång",body:"Prioritera rymlig trumvolym (75–76 L) och en öppen eller bred ingång så att katten kan vända sig naturligt. Kontrollera alltid modellens angivna maxvikt.",linkLabel:"Jämför volym och mått",linkHref:compareUrl},
  {label:"Försiktig katt",heading:"Lugn tillvänjning i kattens egen takt",body:"Låt den nya kattlådan stå avstängd bredvid den gamla de första dagarna. Lägg gärna i en skopa använd sand för välbekant doft innan du slår på automatisk rengöring.",linkLabel:"Läs introduktionsguiden",linkHref:"/guider/introducera-ny-kattprodukt"},
  {label:"Flera katter",heading:"Högre avfallskapacitet och tydlig sensorik",body:"I hem med två eller flera katter gör en större avfallsbehållare (11–13 L) och pålitliga vikt- och rörelsesensorer vardagen märkbart enklare.",linkLabel:"Jämför kattlådor sida vid sida",linkHref:compareUrl},
  {label:"Mindre badrum",heading:"Planera golvyta och utrymme för tömning",body:"Mät bredd, djup och höjd där lådan ska stå – och lämna några centimeters fri luft runt enheten så att sensorer och avfallsbehållare arbetar ostört.",linkLabel:"Se alla yttermått i jämförelsen",linkHref:compareUrl}
 ];
 if(/foder|mat|feed/.test(text))return [
  {label:"Fasta tider",heading:"Jämna portioner över hela dygnet",body:"Dela upp dagsransonen i flera mindre måltider så får katten en lugn och förutsägbar rutin både tidiga morgnar och när du är borta några timmar.",linkLabel:"Läs guiden om foderautomater",linkHref:"/guider/valja-foderautomat"},
  {label:"Enkel disk",heading:"Löstagbara delar och rostfritt stål",body:"Om enkel rengöring är viktigast i vardagen är en modell med löstagbar rostfri matskål extra tålig, hygienisk och lätt att diska.",linkLabel:"Läs vår skötselguide",linkHref:"/guider/rengora-automatiska-kattprodukter"},
  {label:"App eller knappar",heading:"Välj den styrning som passar dig",body:"Knappstyrning ger snabb inställning direkt på automaten utan Wi-Fi, medan app- och kameramodeller ger överblick och notiser i mobilen.",linkLabel:"Jämför foderautomater",linkHref:compareUrl}
 ];
 if(/vatten|fontän|fontan|water|fountain/.test(text))return [
  {label:"Dricker lite",heading:"Rörelse i vattnet väcker nyfikenhet",body:"Många katter föredrar färskt vatten i mjuk rörelse framför stillastående skålar. Placera fontänen lugnt och en bit ifrån matskålen.",linkLabel:"Läs guiden om vattenfontäner",linkHref:"/guider/valja-vattenfontan"},
  {label:"Tyst hemma",heading:"Jämn vattennivå ger tystast drift",body:"Moderna fontäner är konstruerade för tyst inomhusmiljö. Om ljudet ökar beror det nästan alltid på att det är dags att fylla på vatten eller skölja pumpen.",linkLabel:"Jämför vattenfontäner",linkHref:compareUrl},
  {label:"Enkel skötsel",heading:"Få delar och regelbundet filterbyte",body:"Jämför hur snabbt skål och pump plockas isär vid veckovis rengöring samt vilka utbytesfilter som hör till modellen.",linkLabel:"Läs vår skötselguide",linkHref:"/guider/rengora-automatiska-kattprodukter"}
 ];
 return [];
};
export default function ProductGuide({categories,initialHandle}:{categories:Category[];initialHandle?:string}){
 const [handle,setHandle]=useState(categories.find(c=>c.handle===initialHandle)?.handle||categories[0]?.handle||"");
 const [profileIndex,setProfileIndex]=useState(0);
 const category=categories.find(c=>c.handle===handle)||categories[0];
 if(!category)return null;
 const data=guidance(category);
 const profiles=catProfiles(category);
 const activeProfile=profiles[profileIndex]||profiles[0];
 const formatPrice=(m:{amount:string;currencyCode:string})=>new Intl.NumberFormat("sv-SE",{style:"currency",currency:m.currencyCode,maximumFractionDigits:0}).format(Number(m.amount));
 return <section id="kopguide" className="container pawlira-home-section scroll-mt-36"><div className="pawlira-section-heading"><div><h2>Välj produktkategori</h2><p className="pawlira-section-description">Se vilka egenskaper som är bra att kontrollera för varje typ av produkt.</p></div><Link href="/contact" className="pawlira-text-link">Behöver du hjälp? <FiArrowUpRight size={20} strokeWidth={1.5}/></Link></div>
 <div className="pawlira-guide-choice-grid">{categories.map(c=><button type="button" key={c.handle} aria-pressed={c.handle===category.handle} onClick={()=>{setHandle(c.handle);setProfileIndex(0);}}><span className="pawlira-guide-choice-image">{c.image?.url?<Image src={c.image.url} alt="" fill sizes="100px" className="object-contain"/>:<FiBox size={26} strokeWidth={1.5}/>}</span><span>{c.title}</span><span className="pawlira-guide-choice-icon">{c.handle===category.handle?<FiCheck size={18} strokeWidth={1.5}/>:<FiArrowRight size={18} strokeWidth={1.5}/>}</span></button>)}</div>
 <div className="pawlira-guide-detail" key={category.handle}><div className="pawlira-guide-detail-intro"><h3>{data.title}</h3><p>{data.intro}</p><Link href={"/products?c="+encodeURIComponent(category.handle)} className="btn btn-inverse rounded-full">Utforska kategorin <FiArrowRight className="inline ml-2" strokeWidth={1.5}/></Link><Link href={"/compare?c="+encodeURIComponent(category.handle)} className="pawlira-white-link">Jämför modeller <FiArrowUpRight size={17} strokeWidth={1.5}/></Link></div><div className="pawlira-guide-checklist"><h3 className="pawlira-guide-checklist-heading">Viktigt inför ditt val</h3>{data.checks.map(([title,detail],i)=><div key={title}><span className="pawlira-guide-number">0{i+1}</span><div><h4>{title}</h4><p>{detail}</p></div></div>)}</div></div>
 {activeProfile&&<div className="pawlira-cat-matcher"><div className="pawlira-cat-matcher-head"><div><h2>Utgå från din katt och ditt hem</h2><p>Välj det som bäst stämmer in på din vardag för konkreta råd.</p></div><div className="pawlira-cat-matcher-tabs" role="group" aria-label="Vardagsbehov">{profiles.map((p,i)=><button key={p.label} type="button" aria-pressed={activeProfile.label===p.label} onClick={()=>setProfileIndex(i)}>{p.label}</button>)}</div></div><div className="pawlira-cat-matcher-body" aria-live="polite"><div className="pawlira-cat-matcher-copy"><h3>{activeProfile.heading}</h3><p>{activeProfile.body}</p></div><Link href={activeProfile.linkHref} className="pawlira-text-link shrink-0">{activeProfile.linkLabel} <FiArrowUpRight size={17} strokeWidth={1.5}/></Link></div></div>}
 {category.products&&category.products.length>0&&<div id="kopguide-modeller" className="pawlira-guide-products"><div className="pawlira-section-heading"><div><h2>Modeller inom {category.title.toLowerCase()}</h2><p className="pawlira-section-description">Klicka på en modell för fullständiga mått, varianter och tekniska specifikationer.</p></div><Link href={"/products?c="+encodeURIComponent(category.handle)} className="pawlira-text-link">Visa alla <FiArrowUpRight size={19} strokeWidth={1.5}/></Link></div><div className="pawlira-guide-products-grid">{category.products.map(p=><Link key={p.id} href={"/products/"+encodeURIComponent(p.handle)} className="pawlira-guide-product-card"><div className="pawlira-guide-product-photo">{p.image?.url?<Image src={p.image.url} alt={p.title} fill sizes="(max-width:767px) 46vw, 280px" className="object-contain"/>:<FiBox size={32} strokeWidth={1.5}/>}</div><div className="pawlira-guide-product-meta"><h3>{p.title}</h3><p>{formatPrice(p.price)}</p><span className="pawlira-text-link">Visa produkt <FiArrowUpRight size={16} strokeWidth={1.5}/></span></div></Link>)}</div></div>}
 </section>;
}
