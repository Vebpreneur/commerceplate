import Link from "next/link";
import {getPage} from "@/lib/shopify";
import PawliraPageHero from "@/partials/PawliraPageHero";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export const dynamic = "force-dynamic";
export const metadata = {title:"Cookiepolicy | Pawlira",description:"Information om cookies och dina val på Pawlira."};

export default async function CookiePolicy(){
 const page=await getPage("cookiepolicy").catch(()=>null);
 return <>
  <PawliraPageHero title="Cookiepolicy"/>
  <section className="pawlira-policy-wrapper">
   <div className="container">
    <div className="mx-auto max-w-3xl">
     <div className="pawlira-policy-privacy-contact">
      <div>
       <strong className="block text-base text-[#171615]">Hantera dina cookieinställningar</strong>
       <span className="mt-1 block text-base leading-relaxed text-[#524e49]">Butiken använder nödvändig teknik för att fungera. Valfri analys aktiveras bara med ditt samtycke.</span>
      </div>
      <CookieSettingsButton className="btn btn-primary rounded-full shrink-0 cursor-pointer" label="Ändra inställningar"/>
     </div>

     <div className="mt-12 border-t border-[#dedbd5] pt-10">
      {page?.body?(
       <div className="content pawlira-policy-shopify-html" dangerouslySetInnerHTML={{__html:page.body.replace(/href=["']%20info@pawlira\.se%20["']/gi,'href="mailto:info@pawlira.se"')}}/>
      ):(
       <div className="pawlira-policy-summary-grid">
        <div><h3>Nödvändig teknik</h3><p>Butiken behöver grundläggande teknik för varukorg och för att spara ditt samtyckesval.</p></div>
        <div><h3>Valfri analys</h3><p>Google Analytics används endast när du godkänner valfri analys.</p></div>
        <div><h3>Ändra ditt samtycke</h3><p>Du kan ändra eller återkalla ditt val när som helst via knappen ovan.</p></div>
        <div><h3>Kassa och externa tjänster</h3><p>Shopifys kassa och betalningsleverantörer kan använda egna cookies enligt respektive villkor.</p></div>
       </div>
      )}
     </div>

     {!page?.body&&<p className="mt-12 border-t border-[#dedbd5] pt-8 text-base leading-relaxed text-[#524e49]">
      Läs mer om hur vi behandlar personuppgifter i vår{" "}
      <Link href="/privacy-policy" className="underline text-[#171615]">integritetspolicy</Link>, eller kontakta oss på{" "}
      <a href="mailto:info@pawlira.se" className="underline text-[#171615]">info@pawlira.se</a> om du har frågor.
     </p>}
    </div>
   </div>
  </section>
 </>;
}
