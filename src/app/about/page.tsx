import Link from "next/link";
import Image from "next/image";
import {getStoreNavigation} from "@/lib/shopify/navigation";
import {LuArrowUpRight,LuHeart,LuShieldCheck,LuDroplets,LuClock,LuSparkles,LuHeadset,LuBookOpen,LuShoppingBag} from "react-icons/lu";
import "./about.css";

export const metadata={title:"Om Pawlira | Ett smartare liv för dig och din katt",description:"Pawlira är en svensk webbutik för smart kattvård. Upptäck vår idé, vårt sortiment och hur vi vill göra vardagen enklare för katter och deras människor."};

const series=[
 {name:"CLEAN",title:"En fräschare vardag",description:"Självrengörande kattlådor som kan minska den dagliga manuella rensningen. Välj utifrån kattens storlek, lådans konstruktion och hur den ska skötas.",match:/kattlå|kattla|litter|clean/i,Icon:LuSparkles},
 {name:"FEED",title:"Rutiner kring varje måltid",description:"Foderautomater för planerade måltider och anpassade portioner. Jämför kapacitet, foderstorlek och styrning utifrån kattens matvanor.",match:/foder|feed/i,Icon:LuClock},
 {name:"FLOW",title:"Vatten som en del av vardagen",description:"Vattenfontäner som ger katten tillgång till vatten. Välj en modell med lämplig kapacitet och en rengöringsrutin som fungerar för dig.",match:/vatten|fontän|flow/i,Icon:LuDroplets}
];
const values=[
 {Icon:LuHeart,title:"Katten kommer först",text:"Tekniken ska anpassas till katten, inte tvärtom. Storlek, vanor, trygghet och individuell tillvänjning är centrala när du väljer en produkt."},
 {Icon:LuShieldCheck,title:"Tydlighet före löften",text:"Vi vill göra det lätt att förstå vad en modell faktiskt erbjuder, vilka begränsningar som finns och hur produkten ska användas."},
 {Icon:LuSparkles,title:"Enklare, inte mer komplicerat",text:"En funktion ska ha ett syfte. Vi fokuserar på utrustning som kan underlätta återkommande rutiner utan att göra vardagen onödigt krånglig."}
];
const guidance=[
 {Icon:LuBookOpen,title:"Före köpet",text:"Läs produktinformation, jämför mått och funktioner och kontrollera att modellen passar din katt.",href:"/compare",label:"Jämför modeller"},
 {Icon:LuShoppingBag,title:"När du beställer",text:"Ta del av aktuella leveransvillkor och kontrollera ditt val av modell och tillbehör.",href:"/shipping-policy",label:"Leveransinformation"},
 {Icon:LuHeadset,title:"Efter köpet",text:"Följ instruktionerna för installation, introduktion och underhåll. Kontakta oss om du behöver hjälp.",href:"/contact",label:"Kontakta kundservice"}
];

export default async function About(){
 const categories=await getStoreNavigation();
 return <div className="pawlira-about-launch">
  <section className="pal-hero">
   <div className="pal-wrap pal-hero-grid">
    <div className="pal-hero-copy">
     <nav className="pal-crumb" aria-label="Brödsmulor"><Link href="/">Hem</Link><span aria-hidden="true">/</span><span aria-current="page">Om Pawlira</span></nav>
     <p className="pal-kicker">Om Pawlira</p>
     <h1>Mer tid för det<br className="pal-desktop-break"/> som betyder något.</h1>
     <p>Smart teknik för kattens vardag. Genomtänkta lösningar för hemmet. Och mer utrymme för livet tillsammans.</p>
     <Link href="/products" className="pal-button">Upptäck Pawlira<LuArrowUpRight size={19}/></Link>
    </div>
    <div className="pal-hero-image"><Image src="/images/caat-home-hero-premium.png" alt="Illustration av Pawliras produktområden med katt, kattlåda, foderautomat och vattenfontän" width={1448} height={1086} sizes="(max-width:767px) 100vw, 55vw" priority/></div>
   </div>
  </section>
  <section className="pal-wrap pal-section pal-story">
   <div><p className="pal-kicker">Vår idé</p><h2>Ett bättre kattliv börjar med vardagen.</h2></div>
   <div className="pal-prose"><p>Att leva med en katt är att dela hemmet med en egen personlighet. De små stunderna, rutinerna och närheten är en stor del av det som gör livet tillsammans speciellt.</p><p>Pawlira är en svensk webbutik med fokus på smart kattvård. Vi samlar självrengörande kattlådor, foderautomater och vattenfontäner på ett ställe för att göra det enklare att hitta rätt utrustning för just din katt och ditt hem.</p><p>Vår ambition är inte att automatisera relationen till katten. Det är att förenkla de återkommande praktiska sysslorna, så att det finns mer tid och uppmärksamhet för det som tekniken aldrig kan ersätta.</p></div>
  </section>
  <section className="pal-dark pal-section">
   <div className="pal-wrap"><p className="pal-kicker">Vår filosofi</p><h2>Omtanke i varje produktval.</h2><p className="pal-lead">Tre principer vägleder hur vi vill bygga Pawlira.</p>
   <div className="pal-values">{values.map(({Icon,title,text},i)=><article key={title}><div className="pal-value-top"><Icon size={28} strokeWidth={1.4}/><span>0{i+1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></div>
  </section>
  <section className="pal-wrap pal-section">
   <p className="pal-kicker">Våra produktserier</p><h2>Tre områden. En enklare vardag.</h2><p className="pal-lead">Från kattlådan till matskålen och vattnet – hitta den lösning som passar din katt.</p>
   <div className="pal-series">{series.map(({name,title,description,match,Icon})=>{const c=categories.find(c=>match.test(c.title+" "+c.handle));const photo=c?.image||c?.products[0]?.featuredImage;return <article key={name}><Link className="pal-series-image" href={c?"/products?c="+encodeURIComponent(c.handle):"/products"} aria-label={"Utforska "+name}>{photo?.url?<Image src={photo.url} alt={c?.title||name} fill sizes="(max-width:767px) 90vw, 33vw" className={c?.image?"object-cover":"object-contain"}/>:<Icon size={64} strokeWidth={1}/>}</Link><div className="pal-series-copy"><p className="pal-kicker">{name}</p><h3>{title}</h3><p>{description}</p><Link className="pal-link" href={c?"/products?c="+encodeURIComponent(c.handle):"/products"}>Utforska {name}<LuArrowUpRight size={18}/></Link></div></article>})}</div>
  </section>
  <section className="pal-warm pal-section"><div className="pal-wrap pal-story">
   <div><p className="pal-kicker">Vårt ansvar</p><h2>Teknik med omtanke.<br/> Inte istället för omtanke.</h2></div>
   <div className="pal-prose"><p>Automatiska produkter kan göra vardagens rutiner lättare, men ersätter aldrig regelbunden tillsyn, friskt vatten, rätt utfodring eller en ren kattlåda.</p><p>Varje katt är unik. Kontrollera alltid modellens användningsgränser, säkerhetsinstruktioner och underhållsbehov innan köp. Låt katten vänja sig vid ny utrustning i sin egen takt.</p><Link href="/faq" className="pal-link">Vanliga frågor om produkter och användning<LuArrowUpRight size={18}/></Link></div>
  </div></section>
  <section className="pal-wrap pal-section"><p className="pal-kicker">Din upplevelse</p><h2>Vi vill göra valet enklare.</h2><p className="pal-lead">Från första frågan till vardagen med din nya produkt.</p><div className="pal-guidance">{guidance.map(({Icon,title,text,href,label})=><article key={title}><Icon size={27} strokeWidth={1.4}/><h3>{title}</h3><p>{text}</p><Link href={href} className="pal-link">{label}<LuArrowUpRight size={18}/></Link></article>)}</div></section>
  <section className="pal-wrap pal-final-wrap"><div className="pal-final"><div><p className="pal-kicker">Pawlira</p><h2>En smartare vardag.<br/>Ett bättre kattliv.</h2><p>Upptäck lösningar som passar livet tillsammans.</p><div className="pal-actions"><Link href="/products" className="pal-button">Utforska sortimentet<LuArrowUpRight size={18}/></Link><Link href="/contact" className="pal-secondary">Kontakta oss<LuArrowUpRight size={18}/></Link></div></div></div></section>
 </div>;
}
