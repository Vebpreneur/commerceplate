import Link from "next/link";
import WithdrawalForm from "./WithdrawalForm";
import {LuArrowUpRight} from "react-icons/lu";
import PawliraPageHero from "@/partials/PawliraPageHero";

export const dynamic="force-dynamic";
export const metadata={title:"Ångra köp | Pawlira",description:"Så meddelar du Pawlira att du vill ångra ett köp eller returnera en vara."};

export default async function Withdrawal(){
 return <div className="pawlira-withdrawal-page">
  <PawliraPageHero title="Ångra köp" description="Här hittar du stegen för att meddela oss och information om ångerrätt och öppet köp."/>
  <section className="pawlira-policy-wrapper pawlira-withdrawal-content">
   <div className="container">
    <div className="pawlira-withdrawal-layout">
     <section className="pawlira-policy-summary">
      <h2>Så gör du</h2>
      <p className="text-base leading-relaxed text-[#524e49]">Du behöver inte logga in för att ångra ett köp. Utöver din lagstadgade 14 dagars ångerrätt erbjuder Pawlira 30 dagars öppet köp enligt våra returvillkor.</p>
      <div className="pawlira-policy-steps pawlira-withdrawal-steps">
       <div><span>01</span><div><h3>Meddela oss</h3><p>Skicka ett tydligt meddelande till <a href="mailto:info@pawlira.se">info@pawlira.se</a> med ordernummer, namn och vilken vara du vill returnera.</p></div></div>
       <div><span>02</span><div><h3>Följ returinstruktionerna</h3><p>Kontakta kundservice för returadress. Vid lagstadgad ångerrätt ska varan skickas tillbaka inom 14 dagar från ditt meddelande. Vid vanlig retur står du för returfrakten.</p></div></div>
       <div><span>03</span><div><h3>Spara underlaget</h3><p>Spara ditt meddelande och inlämningskvitto så att vi enkelt kan följa upp returen och din återbetalning.</p></div></div>
      </div>
      <WithdrawalForm/><div className="flex flex-wrap items-center gap-x-6 gap-y-3 pawlira-withdrawal-actions">
       <a className="btn btn-primary rounded-full" href="mailto:info@pawlira.se?subject=%C3%85ngra%20k%C3%B6p">Meddela ånger via e-post</a>
       <Link className="pawlira-text-link" href="/contact">Kontakta kundservice <LuArrowUpRight size={17} strokeWidth={1.5}/></Link>
      </div>
     </section>

     <section className="pawlira-policy-summary">
      <h2>Bra att veta</h2>
      <div className="pawlira-policy-summary-grid">
       <div><h3>Lagstadgad ångerrätt</h3><p>Vid distansköp gäller normalt 14 dagars ångerrätt från den dag du tagit emot varan. Du behöver inte ange något skäl.</p></div>
       <div><h3>30 dagars öppet köp</h3><p>Vårt öppna köp förlänger möjligheten till retur enligt butikens villkor. Läs våra <Link href="/refund-policy">fullständiga returvillkor</Link>.</p></div>
       <div><h3>Standardformulär</h3><p>Du kan även använda <a href="https://publikationer.konsumentverket.se/kontrakt-och-mallar/angerblankett" target="_blank" rel="noopener noreferrer">Konsumentverkets ångerblankett</a>, men ett vanligt mejl räcker lika bra.</p></div>
       <div><h3>Se dina beställningar</h3><p>Behöver du hitta ditt ordernummer eller se orderhistorik? <Link href="https://shopify.com/109659980106/account">Öppna ditt kundkonto</Link>.</p></div>
      </div>
     </section>
    </div>
   </div>
  </section>
 </div>;
}
