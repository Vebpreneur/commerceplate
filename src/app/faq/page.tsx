import Link from "next/link";
import {Suspense} from "react";
import {LuArrowUpRight as FiArrowUpRight} from "react-icons/lu";
import FaqSection from "@/partials/FaqSection";
import PawliraPageHero from "@/partials/PawliraPageHero";

export const metadata={title:"Vanliga frågor | Pawlira",description:"Svar om Pawliras produkter, beställningar, leveranser, returer och kundservice."};

export default function FrequentlyAskedQuestions(){
 return <div className="pawlira-customer-faq-page">
  <PawliraPageHero title="Vanliga frågor"/>
  <Suspense fallback={<section className="container pawlira-catalog-faq"><div className="pawlira-catalog-faq-list">Laddar frågor…</div></section>}><FaqSection/></Suspense>
  <section className="container pawlira-home-section pt-0"><div className="border-t border-[#e5e0d8] pt-12 sm:pt-14 pawlira-about-manifesto sm:items-center"><div><h2 className="pawlira-large-heading">Vi hjälper dig vidare</h2><p className="pawlira-section-description">För personlig hjälp med en produkt eller beställning, besök vår kundservicesida.</p></div><div className="flex items-center sm:justify-end"><Link href="/contact" className="btn btn-primary rounded-full">Kontakta oss <FiArrowUpRight size={18} strokeWidth={1.5}/></Link></div></div></section>
 </div>;
}
