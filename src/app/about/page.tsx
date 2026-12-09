import Link from "next/link";
import Image from "next/image";
import {LuArrowUpRight,LuSettings2,LuHouse,LuShieldCheck} from "react-icons/lu";
import PawliraPageHero from "@/partials/PawliraPageHero";
import "./about.css";

export const metadata={title:"Om Pawlira | Ett smartare liv för dig och din katt",description:"Pawlira är en svensk webbutik för smart kattvård. Läs om vår idé, vår filosofi och vår syn på teknik i kattens vardag."};

const values=[
 {image:"/images/about-cat-first.webp",title:"Katten kommer först",text:"Varje katt har sin egen personlighet, sina vanor och sina behov. För oss börjar ett genomtänkt produktval alltid med katten, inte med tekniken."},
 {image:"/images/about-everyday.webp",title:"En enklare vardag",text:"Teknik ska förenkla, inte komplicera. Vi fokuserar på praktiska funktioner som kan minska det dagliga arbetet och skapa mer utrymme för det som verkligen betyder något."},
 {image:"/images/about-product-choice.webp",title:"Medvetna produktval",text:"Vi tror på ett fokuserat sortiment där funktionalitet, användarvänlighet och design samspelar. Tydlig produktinformation hjälper dig att hitta en lösning som passar både din katt och ditt hem."}
];
const principles=[
 {Icon:LuSettings2,title:"Funktion framför överflöd.",text:"Vi tror att smart teknik har sitt största värde när den löser verkliga behov. Varje funktion ska ha ett syfte och bidra till en enklare vardag."},
 {Icon:LuHouse,title:"Design som blir en del av hemmet.",text:"Produkter för våra fyrbenta familjemedlemmar ska kunna vara både funktionella och estetiskt tilltalande."},
 {Icon:LuShieldCheck,title:"Tydlighet skapar trygghet.",text:"Vi vill att våra kunder ska kunna fatta genomtänkta köpbeslut med hjälp av relevant produktinformation, tydliga villkor och tillgänglig kundservice."}
];

export default function About(){
 return <div className="pawlira-about-launch">
  <PawliraPageHero title="Om Pawlira" className="pal-standard-hero">
   <div className="pal-hero-logo"><Image src="/images/pawlira-logo-black.svg" alt="Pawlira – Smart Pet Care" width={360} height={107} unoptimized priority/></div>
  </PawliraPageHero>
  <section className="pal-wrap pal-section">
   <div className="pal-story">
    <h2>Ett bättre kattliv börjar med vardagen.</h2>
    <div className="pal-prose">
     <p>Pawlira är ett svenskt varumärke med fokus på smarta lösningar för katter och deras människor. Vi förenar modern teknik, funktionalitet och genomtänkt design för att göra vardagens återkommande rutiner enklare.</p>
     <p>Vår idé bygger på övertygelsen att ett hem med katt ska vara lika harmoniskt som praktiskt. Därför samlar vi självrengörande kattlådor, foderautomater och vattenfontäner i ett specialiserat sortiment med kattens vardag i centrum.</p>
     <p>Vi vill göra det enklare att välja rätt, skapa fungerande rutiner och frigöra mer tid för livet tillsammans.</p>
    </div>
   </div>
   <div className="pal-editorial"><Image src="/images/about-hero.webp" alt="En katt och dess ägare kopplar av tillsammans hemma" fill sizes="(max-width:767px) 95vw, 1240px" className="object-cover"/></div>
  </section>
  <section className="pal-warm pal-section"><div className="pal-wrap">
   <h2>Vår filosofi</h2>
   <p className="pal-lead">Vi tror på teknik som förenklar livet, design som passar in i hemmet och lösningar som utgår från kattens naturliga behov.</p>
   <div className="pal-values">{values.map(({image,title,text})=><article key={title}><div className="pal-value-image"><Image src={image} alt="" fill sizes="(max-width:767px) 95vw, 33vw" className="object-cover"/></div><div className="pal-value-copy"><h3>{title}</h3><p>{text}</p></div></article>)}</div>
  </div></section>
  <section className="pal-wrap pal-section">
   <div className="pal-brand">
    <div className="pal-brand-heading"><h2>Vad vi står för</h2></div>
    <div className="pal-principles">{principles.map(({Icon,title,text})=><div key={title} className="pal-principle"><Icon className="pal-principle-icon" size={27} strokeWidth={1.5} aria-hidden="true"/><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
   </div>
  </section>
  <section className="pal-wrap pal-section pal-story pal-ambition">
   <h2>Vår ambition</h2>
   <div className="pal-prose">
    <p>Vi vill utveckla Pawlira till en naturlig destination för kattägare som söker smartare och mer genomtänkta lösningar för vardagen.</p>
    <p>Genom att kontinuerligt utveckla vårt sortiment, förbättra produktinformationen och lyssna på våra kunders behov vill vi skapa en bättre köpupplevelse före, under och efter varje beställning.</p>
    <p>Vår ambition är enkel – att göra modern kattvård mer tillgänglig, begriplig och användbar.</p>
   </div>
  </section>
  <section className="pal-warm pal-section"><div className="pal-wrap pal-story">
   <h2>Teknik med omtanke.</h2>
   <div className="pal-prose"><p>Teknik kan underlätta vardagens rutiner, men den kan aldrig ersätta relationen mellan en katt och dess människa eller behovet av regelbunden tillsyn och omsorg.</p><p>För oss handlar smart kattvård om att skapa bättre förutsättningar för omsorg, närvaro och en harmonisk vardag.</p><p>Har du frågor om våra produkter eller behöver hjälp att hitta rätt? Vi finns här för att hjälpa dig.</p><div className="mt-2 flex flex-wrap items-center gap-3"><Link href="/products" className="btn btn-primary rounded-full pal-contact">Utforska sortimentet<LuArrowUpRight size={18} strokeWidth={1.5}/></Link><Link href="/contact" className="btn btn-outline-primary rounded-full border-[#242222] text-[#242222] pal-contact">Kontakta oss<LuArrowUpRight size={18} strokeWidth={1.5}/></Link></div></div>
  </div></section>
 </div>;
}
