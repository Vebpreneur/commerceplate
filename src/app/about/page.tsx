import Link from "next/link";
import Image from "next/image";
import {LuArrowUpRight,LuSettings2,LuHouse,LuShieldCheck} from "react-icons/lu";
import PawliraPageHero from "@/partials/PawliraPageHero";
import "./about.css";

export const metadata={title:"Om Pawlira | Ett smartare liv för dig och din katt",description:"Pawlira är en svensk webbutik för smart kattvård. Läs om vår idé, vår filosofi och vår syn på teknik i kattens vardag."};

const values=[
 {index:"01",kicker:"Katten i centrum",image:"/images/about-cat-first.webp",title:"Katten kommer först",text:"Varje katt har sin egen personlighet, sina vanor och sina behov. För oss börjar ett genomtänkt produktval alltid med katten, inte med tekniken."},
 {index:"02",kicker:"Vardagsrutiner",image:"/images/about-everyday.webp",title:"En enklare vardag",text:"Teknik ska förenkla, inte komplicera. Vi fokuserar på praktiska funktioner som minskar det dagliga arbetet och skapar mer tid tillsammans."},
 {index:"03",kicker:"Fokuserat sortiment",image:"/images/about-product-choice.webp",title:"Medvetna produktval",text:"Vi tror på ett fokuserat sortiment där funktionalitet, användarvänlighet och design samspelar med tydlig och begriplig produktinformation."}
];
const principles=[
 {Icon:LuSettings2,title:"Funktion framför överflöd.",text:"Vi tror att smart teknik har sitt största värde när den löser verkliga behov. Varje funktion ska ha ett syfte och bidra till en enklare vardag."},
 {Icon:LuHouse,title:"Design som blir en del av hemmet.",text:"Produkter för våra fyrbenta familjemedlemmar ska kunna vara både funktionella och estetiskt tilltalande."},
 {Icon:LuShieldCheck,title:"Tydlighet skapar trygghet.",text:"Vi vill att våra kunder ska kunna fatta genomtänkta köpbeslut med hjälp av relevant produktinformation, tydliga villkor och tillgänglig kundservice."}
];
const commitments=[
 {index:"01",title:"Fokuserat sortiment",text:"Utvalda kattlådor, foderautomater och vattenfontäner som löser verkliga vardagsbehov utan onödig komplexitet."},
 {index:"02",title:"Tydlig vägledning",text:"Köpguider, modelljämförelser och sakliga specifikationer som gör det enkelt att välja rätt från början."},
 {index:"03",title:"Trygghet efter köpet",text:"Fri standardfrakt inom EU, 30 dagars öppet köp och tillgänglig svensk kundservice före och efter beställning."}
];

export default function About(){
 const [leadValue,...secondaryValues]=values;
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
   <div className="pal-philosophy-head">
    <div>
     <p className="pal-kicker">Vår filosofi</p>
     <h2>Tre principer som styr allt vi väljer in.</h2>
    </div>
    <p className="pal-lead">Vi tror på teknik som förenklar livet, design som passar in i hemmet och lösningar som utgår från kattens naturliga behov.</p>
   </div>
   <div className="pal-philosophy-grid">
    <article className="pal-value-lead">
     <div className="pal-value-image"><Image src={leadValue.image} alt="" fill sizes="(max-width:767px) 95vw, 55vw" className="object-cover"/></div>
     <div className="pal-value-copy">
      <span className="pal-value-meta">{leadValue.index} · {leadValue.kicker}</span>
      <h3>{leadValue.title}</h3>
      <p>{leadValue.text}</p>
     </div>
    </article>
    {secondaryValues.map(({index,kicker,image,title,text})=><article key={title} className="pal-value-card">
     <div className="pal-value-image"><Image src={image} alt="" fill sizes="(max-width:767px) 95vw, 48vw" className="object-cover"/></div>
     <div className="pal-value-copy">
      <span className="pal-value-meta">{index} · {kicker}</span>
      <h3>{title}</h3>
      <p>{text}</p>
     </div>
    </article>)}
   </div>
  </div></section>
  <section className="pal-wrap pal-section">
   <div className="pal-brand">
    <div className="pal-brand-heading"><h2>Vad vi står för</h2></div>
    <div className="pal-principles">{principles.map(({Icon,title,text})=><div key={title} className="pal-principle"><Icon className="pal-principle-icon" size={27} strokeWidth={1.5} aria-hidden="true"/><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
   </div>
  </section>
  <section className="pal-wrap pal-section pal-ambition-section">
   <div className="pal-ambition-head">
    <p className="pal-kicker">Vår ambition</p>
    <h2>Att göra modern kattvård mer tillgänglig, begriplig och användbar.</h2>
    <p className="pal-lead">Vi vill utveckla Pawlira till en naturlig destination för kattägare som söker genomtänkta lösningar – före, under och efter varje beställning.</p>
   </div>
   <div className="pal-commitments">
    {commitments.map(({index,title,text})=><div key={title} className="pal-commitment">
     <span className="pal-commitment-index">{index}</span>
     <h3>{title}</h3>
     <p>{text}</p>
    </div>)}
   </div>
  </section>
  <section className="pal-wrap pal-closing-section">
   <div className="pal-closing-card">
    <div className="pal-closing-heading">
     <p className="pal-kicker">Teknik med omtanke</p>
     <h2>Mer tid för relationen mellan dig och din katt.</h2>
    </div>
    <div className="pal-prose">
     <p>Teknik kan underlätta vardagens rutiner, men den kan aldrig ersätta relationen mellan en katt och dess människa eller behovet av regelbunden tillsyn och omsorg.</p>
     <p>För oss handlar smart kattvård om att skapa bättre förutsättningar för närvaro, trygghet och en harmonisk vardag.</p>
     <div className="mt-2 flex flex-wrap items-center gap-3">
      <Link href="/products" className="btn btn-primary rounded-full pal-contact">Utforska sortimentet<LuArrowUpRight size={18} strokeWidth={1.5}/></Link>
      <Link href="/contact" className="btn btn-outline-primary rounded-full border-[#242222] text-[#242222] pal-contact">Kontakta oss<LuArrowUpRight size={18} strokeWidth={1.5}/></Link>
     </div>
    </div>
   </div>
  </section>
 </div>;
}
