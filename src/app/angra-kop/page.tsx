import Link from "next/link";
import {LuRotateCcw,LuShieldCheck,LuMail} from "react-icons/lu";
import {getPage} from "@/lib/shopify";
import PawliraPageHero from "@/partials/PawliraPageHero";
import {PolicyContactFooter,PolicyDocumentSections} from "@/components/PolicyDocument";

export const dynamic="force-dynamic";
export const metadata={title:"Ångra köp | Pawlira",description:"Så meddelar du Pawlira att du vill ångra ett köp eller returnera en vara."};

const highlights=[
 {Icon:LuRotateCcw,title:"30 dagars öppet köp",description:"Utöver lagstadgad ångerrätt erbjuder Pawlira 30 dagars öppet köp enligt returvillkoren."},
 {Icon:LuShieldCheck,title:"14 dagars ångerrätt",description:"Som konsument har du normalt 14 dagars lagstadgad ångerrätt från mottagandet."},
 {Icon:LuMail,title:"Ingen inloggning krävs",description:"Meddela oss enkelt via e-post eller kundservice med ordernummer och vilken vara det gäller."}
];

export default async function Withdrawal(){
 const page=await getPage("angerratt-aterbetalningar").catch(()=>null);
 return <>
  <PawliraPageHero title="Ångra köp"/>
  <section className="pawlira-policy-wrapper">
   <div className="container">
    <div className="pawlira-policy-page-content">
     <div className="pawlira-policy-highlights">
      {highlights.map(({Icon,title,description})=><div className="pawlira-policy-highlight" key={title}><div className="pawlira-policy-highlight-head"><span className="pawlira-policy-highlight-icon"><Icon size={20} strokeWidth={1.6} aria-hidden="true"/></span><h2>{title}</h2></div><p>{description}</p></div>)}
     </div>

     <section className="pawlira-policy-summary">
      <h2>Så gör du</h2>
      <p className="max-w-2xl text-base leading-relaxed text-[#524e49]">Du behöver inte logga in för att meddela att du ångrar ditt köp. Följ stegen nedan så hjälper vår kundservice dig vidare med rätt returinstruktioner.</p>
      <div className="pawlira-policy-steps">
       <div><span>01</span><div><h3>Meddela oss</h3><p>Skicka ett tydligt meddelande till <a href="mailto:info@pawlira.se">info@pawlira.se</a> med ordernummer, namn och vilken vara du vill returnera.</p></div></div>
       <div><span>02</span><div><h3>Följ returinstruktionerna</h3><p>Kontrollera returadressen och följ instruktionerna från kundservice. Vid vanlig retur betalar du den direkta returfrakten.</p></div></div>
       <div><span>03</span><div><h3>Spara underlaget</h3><p>Spara ditt meddelande och inlämningskvitto så att vi enkelt kan följa upp ärendet och din återbetalning.</p></div></div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
       <a className="btn btn-primary rounded-full" href="mailto:info@pawlira.se?subject=%C3%85ngra%20k%C3%B6p">Meddela ånger via e-post</a>
       <Link className="btn btn-outline-primary rounded-full" href="/contact">Kontakta kundservice</Link>
      </div>
     </section>

     <section className="pawlira-policy-summary">
      <h2>Bra att veta om ångerrätt och öppet köp</h2>
      <div className="pawlira-policy-summary-grid">
       <div><h3>Lagstadgad ångerrätt</h3><p>Vid distansköp gäller normalt 14 dagars ångerrätt från den dag du tagit emot varan. Du behöver inte ange något skäl.</p></div>
       <div><h3>30 dagars öppet köp</h3><p>Vårt öppna köp förlänger möjligheten till retur enligt butikens villkor. Läs våra <Link href="/refund-policy">fullständiga returvillkor</Link> för detaljer.</p></div>
       <div><h3>Standardformulär</h3><p>Du kan även använda <a href="https://publikationer.konsumentverket.se/kontrakt-och-mallar/angerblankett" target="_blank" rel="noopener noreferrer">Konsumentverkets ångerblankett</a>, men ett vanligt mejl räcker lika bra.</p></div>
       <div><h3>Se dina beställningar</h3><p>Behöver du hitta ditt ordernummer eller se orderhistorik? <Link href="https://shopify.com/109659980106/account">Öppna ditt kundkonto</Link> för översikt.</p></div>
      </div>
     </section>

     {page?.body&&<PolicyDocumentSections
      kicker="Returinformation"
      heading="Ytterligare villkor för retur och återbetalning"
      intro="Kompletterande information om hur återbetalning och retur hanteras."
      body={page.body}
     />}

     <PolicyContactFooter
      title="Osäker på hur du skickar tillbaka?"
      description="Kontakta oss innan du skickar tillbaka en vara så att du får rätt returadress och instruktioner."
     />
    </div>
   </div>
  </section>
 </>;
}
