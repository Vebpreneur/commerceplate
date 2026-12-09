import Link from "next/link";
import {LuShieldCheck,LuSlidersHorizontal,LuChartBar} from "react-icons/lu";
import {getPage} from "@/lib/shopify";
import PawliraPageHero from "@/partials/PawliraPageHero";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import {PolicyContactFooter,PolicyDocumentSections} from "@/components/PolicyDocument";

export const dynamic = "force-dynamic";
export const metadata = {title:"Cookiepolicy | Pawlira",description:"Information om cookies och dina val på Pawlira."};

const highlights=[
 {Icon:LuShieldCheck,title:"Nödvändig teknik",description:"Används för varukorg, kassafunktion och för att spara ditt samtyckesval."},
 {Icon:LuChartBar,title:"Valfri analys",description:"Google Analytics aktiveras först när du uttryckligen godkänner valfri analys."},
 {Icon:LuSlidersHorizontal,title:"Full kontroll",description:"Du kan ändra eller återkalla ditt samtycke när som helst direkt på sidan."}
];

export default async function CookiePolicy(){
 const page=await getPage("cookiepolicy").catch(()=>null);
 return <>
  <PawliraPageHero title="Cookiepolicy"/>
  <section className="pawlira-policy-wrapper">
   <div className="container">
    <div className="pawlira-policy-page-content">
     <div className="pawlira-policy-highlights">
      {highlights.map(({Icon,title,description})=><div className="pawlira-policy-highlight" key={title}><div className="pawlira-policy-highlight-head"><span className="pawlira-policy-highlight-icon"><Icon size={20} strokeWidth={1.6} aria-hidden="true"/></span><h2>{title}</h2></div><p>{description}</p></div>)}
     </div>

     <section className="pawlira-policy-summary">
      <h2>Dina val och hur cookies används</h2>
      <div className="pawlira-policy-summary-grid">
       <div><h3>Nödvändig teknik</h3><p>Butiken behöver grundläggande teknik för att varukorgen ska fungera och för att komma ihåg ditt val av cookieinställningar.</p></div>
       <div><h3>Valfri analys</h3><p>Google Analytics används endast när du godkänner valfri analys och hjälper oss förstå hur butiken kan förbättras.</p></div>
       <div><h3>Ändra ditt samtycke</h3><p>Du kan acceptera eller avvisa valfri analys och uppdatera ditt val när som helst utan att påverka grundfunktionerna.</p></div>
       <div><h3>Kassa och externa tjänster</h3><p>Shopifys kassa och anslutna betalningsleverantörer kan använda egna cookies enligt respektive tjänsts villkor.</p></div>
      </div>
      <div className="pawlira-policy-privacy-contact">
       <div>
        <strong className="block text-base text-[#171615]">Hantera dina cookieinställningar</strong>
        <span className="text-sm text-[#524e49]">Öppna inställningspanelen för att ändra ditt val eller läs vår <Link href="/privacy-policy" className="underline text-[#171615]">integritetspolicy</Link>.</span>
       </div>
       <CookieSettingsButton className="btn btn-primary rounded-full shrink-0 cursor-pointer" label="Ändra cookieinställningar"/>
      </div>
     </section>

     <PolicyDocumentSections
      kicker="Cookieinformation"
      heading="Fullständig cookiepolicy"
      intro="Här hittar du detaljerad information om vilka cookies som används och hur du hanterar dem."
      body={page?.body}
      missingMessage="Den fullständiga cookieinformationen är tillfälligt otillgänglig i denna vy."
     />

     <PolicyContactFooter
      title="Frågor om cookies eller integritet?"
      description="Läs mer i vår integritetspolicy eller kontakta vår kundservice om du har frågor om hur vi behandlar uppgifter."
     />
    </div>
   </div>
  </section>
 </>;
}
