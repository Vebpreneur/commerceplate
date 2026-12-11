import Link from "next/link";
import {Suspense} from "react";
import {LuArrowUpRight as FiArrowUpRight} from "react-icons/lu";
import FaqSection from "@/partials/FaqSection";
import PawliraPageHero from "@/partials/PawliraPageHero";

export const metadata={title:"Vanliga frågor | Pawlira",description:"Svar om Pawliras produkter, beställningar, leveranser, returer och kundservice."};

export default function FrequentlyAskedQuestions(){
 return <div className="pawlira-customer-faq-page">
  <PawliraPageHero title="Vanliga frågor" description="Hitta svar om produkter, beställningar, leverans och returer."/>
  <Suspense fallback={<section className="container pawlira-catalog-faq pawlira-faq-page-content"><div className="pawlira-catalog-faq-list">Laddar frågor…</div></section>}><FaqSection/></Suspense>
  <section className="container pawlira-faq-contact-section"><div className="pawlira-faq-contact-panel"><div><span className="pawlira-faq-contact-eyebrow">Behöver du mer hjälp?</span><h2>Vi hjälper dig vidare</h2><p>För personlig hjälp med en produkt eller beställning, besök vår kundservicesida.</p></div><Link href="/contact" className="btn btn-primary rounded-full">Kontakta oss <FiArrowUpRight size={18} strokeWidth={1.5}/></Link></div></section>
 </div>;
}
