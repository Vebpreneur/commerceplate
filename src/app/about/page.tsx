import Link from "next/link";
import Image from "next/image";
import {getStoreNavigation} from "@/lib/shopify/navigation";
import {LuArrowUpRight,LuHeart,LuShieldCheck,LuSparkles} from "react-icons/lu";
import "./about.css";

export const metadata={title:"Om Pawlira | Ett smartare liv för dig och din katt",description:"Pawlira är en svensk webbutik för smart kattvård. Läs om vår idé, vårt fokus och vår syn på teknik i kattens vardag."};

const values=[
 {Icon:LuHeart,title:"Katten kommer först",text:"Vi utgår från kattens storlek, vanor och behov. Tekniken ska passa katten, inte tvärtom.",match:/kattlå|kattla|litter|clean/i},
 {Icon:LuSparkles,title:"En enklare vardag",text:"Vi fokuserar på praktiska lösningar som kan underlätta de sysslor som återkommer varje dag.",match:/foder|feed/i},
 {Icon:LuShieldCheck,title:"Medvetna produktval",text:"Tydlig information om funktioner, mått och skötsel hjälper dig att välja rätt utrustning för ditt hem.",match:/vatten|fontän|flow/i}
];

export default async function About(){
 const categories=await getStoreNavigation();
 return <div className="pawlira-about-launch">
  <section className="pal-hero">
   <div className="pal-wrap pal-hero-grid">
    <div className="pal-hero-copy">
     <h1>Om Pawlira</h1>
     <p>Smart teknik för kattens vardag. Mer tid för livet tillsammans.</p>
    </div>
    <div className="pal-hero-image"><Image src="/images/hero.png" alt="Pawliras varumärkesbild med smarta produkter för katter" fill sizes="(max-width:767px) 100vw, 55vw" className="object-cover" priority/></div>
   </div>
  </section>
  <section className="pal-wrap pal-section pal-story">
   <h2>Ett bättre kattliv börjar med vardagen.</h2>
   <div className="pal-prose"><p>Pawlira är en svensk webbutik specialiserad på självrengörande kattlådor, foderautomater och vattenfontäner. Vår idé är enkel: att samla smarta produkter som kan förenkla vardagens rutiner för kattägare.</p><p>Vi vill göra det lättare att hitta utrustning som passar både katten och hemmet. Genom tydliga produktuppgifter och ett fokuserat sortiment vill vi hjälpa dig att göra ett genomtänkt val.</p></div>
  </section>
  <section className="pal-warm pal-section"><div className="pal-wrap">
   <h2>Det här står vi för</h2>
   <div className="pal-values">{values.map(({Icon,title,text,match})=>{const c=categories.find(c=>match.test(c.title+" "+c.handle));const photo=c?.image||c?.products[0]?.featuredImage;return <article key={title}><div className="pal-value-image">{photo?.url?<Image src={photo.url} alt="" fill sizes="(max-width:767px) 90vw, 33vw" className={c?.image?"object-cover":"object-contain"}/>:<Icon size={48} strokeWidth={1}/>}</div><div className="pal-value-copy"><h3>{title}</h3><p>{text}</p></div></article>})}</div>
  </div></section>
  <section className="pal-wrap pal-section pal-story pal-close">
   <h2>Teknik med omtanke.</h2>
   <div className="pal-prose"><p>Automatiska funktioner kan avlasta vardagen, men ersätter aldrig regelbunden tillsyn eller omsorg. Varje katt har sina egna behov och behöver tid att vänja sig vid ny utrustning.</p><p>Har du frågor om våra produkter eller behöver hjälp med ditt val? Du är välkommen att kontakta oss.</p><Link href="/contact" className="btn btn-primary rounded-full pal-contact">Kontakta oss<LuArrowUpRight size={18} strokeWidth={1.5}/></Link></div>
  </section>
 </div>;
}
