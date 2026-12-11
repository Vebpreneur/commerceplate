import Link from "next/link";
import Image from "next/image";
import {LuMail,LuArrowUpRight,LuMapPin} from "react-icons/lu";
import PawliraPageHero from "@/partials/PawliraPageHero";
import {getPage} from "@/lib/shopify";
import ContactForm from "@/components/ContactForm";
import AssistantLaunchButton from "../../components/AssistantLaunchButton";

export const dynamic="force-dynamic";
export const metadata={title:"Kontakta oss | Pawlira",description:"Kontakta Pawliras kundservice med ett meddelande om produkter, beställningar eller andra ärenden."};

export default async function Contact(){
 const info=await getPage("kontakta-oss").catch(()=>null);
 const cleanIntroBody=info?.body?info.body.replace(/^\s*<h[12][^>]*>\s*Hur kan vi hjälpa dig\??\s*<\/h[12]>\s*/i,"").trim():"";
 const email="info@pawlira.se";
 return <div className="pawlira-customer-support-page pawlira-contact-page">
  <PawliraPageHero title="Kontakta oss" description="Vi hjälper dig med produktfrågor, beställningar, leverans och returer."/>
  {(process.env.PAWLIRA_ASSISTANT_ENABLED === "true" || process.env.VERCEL_ENV === "preview") && <section className="container mt-6"><div className="flex flex-col items-center gap-5 overflow-hidden rounded-3xl border border-[#e6e1d8] bg-[#faf8f3] px-6 py-5 text-[#171615] sm:flex-row sm:gap-8 sm:px-8"><Image src="/images/Pawlira-mascot.png" alt="Pawliras kattmaskot" width={144} height={144} className="h-28 w-28 shrink-0 object-contain sm:h-36 sm:w-36"/><div className="flex-1 text-center sm:text-left"><p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#625b53] m-0">Pawlira Assistant</p><h2 className="!text-xl !font-semibold text-[#171615] m-0">Din digitala shoppingassistent</h2><p className="mt-2 text-base text-[#524e49] m-0">Hitta snabba svar på frågor om produkter, leveranser och ditt köp.</p></div><AssistantLaunchButton/></div></section>}
  <section id="kontakt" className="pawlira-contact-main scroll-mt-36">
   <div className="container pawlira-contact-layout">
    <div className="pawlira-contact-form-panel"><div className="pawlira-contact-form-panel-heading"><h2>Skicka ett meddelande</h2><p>Berätta vad du behöver hjälp med, så återkommer vår kundservice.</p></div><ContactForm supportEmail={email}/></div>
    <aside className="pawlira-contact-info-panel">
     <h2>Prata direkt med oss</h2>
     {cleanIntroBody?<div className="pawlira-contact-info-intro" dangerouslySetInnerHTML={{__html:cleanIntroBody}}/>:<p className="pawlira-contact-info-intro">Frågor om en produkt, beställning eller retur? Du kan också nå oss direkt via e-post.</p>}
     <div className="pawlira-contact-methods"><div className="pawlira-contact-email"><LuMail size={23} strokeWidth={1.5} aria-hidden="true"/><div><h3>E-post</h3><a href={"mailto:"+email}>{email}</a><p>Skicka ett mejl till kundservice.</p></div></div><div className="pawlira-contact-email"><LuMapPin size={23} strokeWidth={1.5} aria-hidden="true"/><div><h3>Postadress</h3><address>Studievägen 58<br/>784 54 Borlänge<br/>Sverige</address><p>Postadressen är inte automatiskt returadress. Kontakta oss före retur.</p></div></div></div>
     <div className="pawlira-contact-tips"><h3>Så hjälper du oss hjälpa dig</h3><p>Ange gärna produktens modellnamn eller ordernummer och beskriv ärendet så tydligt du kan.</p></div>
    </aside>
   </div>
  </section>
  <section className="pawlira-contact-self-service"><div className="container"><div className="pawlira-contact-self-service-heading"><h2>Vill du hitta svaret själv?</h2><p>Gå direkt till hjälpen och informationen du söker.</p></div><div className="pawlira-contact-link-groups"><div><h3>Beställning och köp</h3><Link href="/faq">Vanliga frågor <LuArrowUpRight size={17}/></Link><Link href="https://shopify.com/109659980106/account">Hantera beställning <LuArrowUpRight size={17}/></Link><Link href="/angra-kop">Ångra köp <LuArrowUpRight size={17}/></Link></div><div><h3>Villkor och leverans</h3><Link href="/shipping-policy">Leveransvillkor <LuArrowUpRight size={17}/></Link><Link href="/refund-policy">Retur och återbetalning <LuArrowUpRight size={17}/></Link><Link href="/terms-services">Garanti och köpvillkor <LuArrowUpRight size={17}/></Link></div></div></div></section>
 </div>;
}
