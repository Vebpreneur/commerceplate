import Link from "next/link";
import Image from "next/image";
import {LuPackage,LuMail,LuRefreshCcw,LuArrowUpRight,LuShieldCheck,LuMapPin} from "react-icons/lu";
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
 const topics=[
  {Icon:LuPackage,title:"Leverans",detail:"Fri frakt inom EU, beräknad leveranstid och orderinformation.",href:"/shipping-policy",label:"Läs om leverans"},
  {Icon:LuRefreshCcw,title:"Retur och ångerrätt",detail:"30 dagars öppet köp, returinstruktioner och återbetalning.",href:"/refund-policy",label:"Se returvillkor"},
  {Icon:LuShieldCheck,title:"Garanti och reklamation",detail:"Vad som gäller vid fel på vara och hur du gör en reklamation.",href:"/terms-services",label:"Läs köpvillkor"}
 ];
 return <div className="pawlira-customer-support-page">
  <PawliraPageHero title="Kundservice"/>
  {(process.env.PAWLIRA_ASSISTANT_ENABLED === "true" || process.env.VERCEL_ENV === "preview") && <section className="container mt-6"><div className="flex flex-col items-center gap-5 overflow-hidden rounded-3xl border border-[#e6e1d8] bg-[#faf8f3] px-6 py-5 text-[#171615] sm:flex-row sm:gap-8 sm:px-8"><Image src="/images/Pawlira-mascot.png" alt="Pawliras kattmaskot" width={144} height={144} className="h-28 w-28 shrink-0 object-contain sm:h-36 sm:w-36"/><div className="flex-1 text-center sm:text-left"><p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#625b53] m-0">Pawlira Assistant</p><h2 className="!text-xl !font-semibold text-[#171615] m-0">Din digitala shoppingassistent</h2><p className="mt-2 text-sm text-[#524e49] m-0">Hitta snabba svar på frågor om produkter, leveranser och ditt köp.</p></div><AssistantLaunchButton/></div></section>}
  <section className="container pawlira-home-section"><div className="pawlira-section-heading"><div><h2>Hur kan vi hjälpa dig?</h2><p className="pawlira-section-description">Hitta svar, hantera en beställning eller kontakta oss.</p></div></div><div className="pawlira-support-grid">{[{title:"Vanliga frågor",href:"/faq",detail:"Snabba svar om produkter, leverans, betalning och skötsel."},{title:"Hantera beställning",href:"https://shopify.com/109659980106/account",detail:"Se orderstatus, leveransuppgifter och tillgängliga åtgärder."},{title:"Ångra köp",href:"/angra-kop",detail:"Information och enkel vägledning för att utöva ångerrätten."}].map(item=><Link className="pawlira-guide-card" key={item.href} href={item.href}><h3>{item.title}</h3><p>{item.detail}</p><span className="pawlira-text-link">Gå vidare <LuArrowUpRight size={18}/></span></Link>)}</div></section>
  <section id="kontakt" className="container pawlira-home-section scroll-mt-36">
   <div className="pawlira-contact-layout">
    <div className="pawlira-contact-introduction">
     <h2 className="pawlira-large-heading">Kontakta kundservice</h2>
     {cleanIntroBody?<div className="content" dangerouslySetInnerHTML={{__html:cleanIntroBody}}/>:<p>Frågor om produkter, en beställning eller en retur? Kontakta oss via e-post eller formuläret.</p>}
     <div className="pawlira-contact-methods"><div className="pawlira-contact-email"><LuMail size={23} strokeWidth={1.5} aria-hidden="true"/><div><h3>Skriv till oss</h3><a href={"mailto:"+email}>{email}</a><p>Skicka ett mejl direkt till vår kundservice.</p></div></div><div className="pawlira-contact-email"><LuMapPin size={23} strokeWidth={1.5} aria-hidden="true"/><div><h3>Postadress</h3><address>Studievägen 58<br/>784 54 Borlänge<br/>Sverige</address><p>Postadress, inte automatiskt returadress. Kontakta oss före retur.</p></div></div></div>
     <div className="pawlira-contact-tips"><h3>Snabbare hjälp med rätt uppgifter</h3><p>Vid produktfrågor är det bra om du anger modellnamnet. Om frågan gäller en beställning kan du lägga till ordernummer. Beskriv gärna ärendet så tydligt som möjligt.</p></div>
    </div>
    <div className="pawlira-contact-form-panel"><div className="pawlira-contact-form-panel-heading"><h2>Skicka ett meddelande</h2><p>Fyll i uppgifterna nedan, så når din fråga vår kundservice.</p></div><ContactForm supportEmail={email}/></div>
   </div>
  </section>
  <section className="container pawlira-home-section pawlira-contact-more"><div className="pawlira-section-heading"><div><h2>Leverans, returer och garanti</h2><p className="pawlira-section-description">Mer information om vanliga kundserviceärenden.</p></div></div><div className="pawlira-support-grid">{topics.map(({Icon,title,detail,href,label})=><Link key={href} href={href} className="pawlira-guide-card"><Icon size={20} strokeWidth={1.5}/><h3>{title}</h3><p>{detail}</p><span className="pawlira-text-link">{label}<LuArrowUpRight size={20} strokeWidth={1.5}/></span></Link>)}</div></section>
 </div>;
}
