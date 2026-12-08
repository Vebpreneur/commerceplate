import Link from "next/link";
import {getPage} from "@/lib/shopify";
import PawliraPageHero from "@/partials/PawliraPageHero";
import CookieSettingsButton from "@/components/CookieSettingsButton";
export const dynamic = "force-dynamic";
export const metadata = {title:"Cookiepolicy | Pawlira",description:"Information om cookies och dina val på Pawlira."};
export default async function CookiePolicy(){
 const page=await getPage("cookiepolicy").catch(()=>null);
 return <><PawliraPageHero title="Cookiepolicy" description="Du bestämmer hur valfri analys används på webbplatsen."/>
 <section className="container pawlira-home-section"><div className="mx-auto max-w-3xl space-y-8">
 <div className="pawlira-policy-summary"><h2>Dina val</h2><div className="pawlira-policy-summary-grid">
 <div><h3>Nödvändig teknik</h3><p>Butiken behöver teknik för grundläggande funktioner, exempelvis varukorg och hantering av ditt samtyckesval.</p></div>
 <div><h3>Valfri analys</h3><p>Google Analytics används på webbplatsen först när du godkänner valfri analys. Analysen hjälper oss förstå hur webbplatsen används.</p></div>
 <div><h3>Ändra ditt samtycke</h3><p>Du kan acceptera eller avvisa valfri analys och ändra ditt val när som helst.</p><div className="mt-3 underline"><CookieSettingsButton/></div></div>
 <div><h3>Kassa och externa tjänster</h3><p>Shopifys kassa och andra externa tjänster kan ha egna cookie- och integritetsinställningar.</p></div>
 </div></div>
 {page?.body?<div className="content" dangerouslySetInnerHTML={{__html:page.body}}/>:<p>Den fullständiga cookieinformationen är tillfälligt otillgänglig. Kontakta oss vid frågor.</p>}
 <div className="rounded-2xl border border-neutral-200 p-6"><h2 className="text-xl font-semibold">Mer information och kontakt</h2><p className="mt-2">Läs hur vi behandlar personuppgifter eller kontakta oss om du har frågor.</p><div className="mt-4 flex flex-wrap gap-5 underline"><Link href="/privacy-policy">Integritetspolicy</Link><a href="mailto:info@pawlira.se">info@pawlira.se</a><Link href="/contact">Kundservice</Link></div></div>
 </div></section></>;
}
