export const dynamic = "force-dynamic";
import Link from "next/link";
import Image from "next/image";
import {LuChevronRight} from "react-icons/lu";
import SeoMeta from "@/partials/SeoMeta";
import HomeSections from "@/partials/HomeSections";
import SkeletonFeaturedProducts from "@/components/loadings/skeleton/SkeletonFeaturedProducts";
import {Suspense} from "react";

function BagIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19.2609 9.69589L20.6455 18.6959C20.8319 19.9074 19.8945 21 18.6688 21H5.33122C4.10545 21 3.16809 19.9074 3.35448 18.6959L4.73909 9.69589C4.8892 8.72022 5.7287 8 6.71584 8H17.2842C18.2713 8 19.1108 8.72022 19.2609 9.69589Z"/><path d="M14 5C14 3.89543 13.1046 3 12 3C10.8954 3 10 3.89543 10 5"/></svg>}
function CompareIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 20C17 21.1046 17.8954 22 19 22C20.1046 22 21 21.1046 21 20C21 18.8954 20.1046 18 19 18C17.8954 18 17 18.8954 17 20ZM17 20H15"/><path d="M7 4C7 5.10457 6.10457 6 5 6C3.89543 6 3 5.10457 3 4C3 2.89543 3.89543 2 5 2C6.10457 2 7 2.89543 7 4ZM7 4L9 4"/><path d="M14 4L12 4"/><path d="M12 20H10"/><path d="M3 20C11 20 13 4 21 4"/></svg>}
function DeliveryIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 19C9.10457 19 10 18.1046 10 17C10 15.8954 9.10457 15 8 15C6.89543 15 6 15.8954 6 17C6 18.1046 6.89543 19 8 19Z"/><path d="M18 19C19.1046 19 20 18.1046 20 17C20 15.8954 19.1046 15 18 15C16.8954 15 16 15.8954 16 17C16 18.1046 16.8954 19 18 19Z"/><path d="M10.05 17H15V6.6C15 6.26863 14.7314 6 14.4 6H1"/><path d="M5.65 17H3.6C3.26863 17 3 16.7314 3 16.4V11.5"/><path d="M2 9L6 9"/><path d="M15 9H20.6101C20.8472 9 21.0621 9.13964 21.1584 9.35632L22.9483 13.3836C22.9824 13.4604 23 13.5434 23 13.6273V16.4C23 16.7314 22.7314 17 22.4 17H20.5"/><path d="M15 17H16"/></svg>}

export default async function Home(){
 return <>
  <SeoMeta/>
      <section className="caat-integrated-hero" aria-labelledby="caat-home-heading">
        <div className="caat-integrated-hero-inner">
          <div className="caat-integrated-hero-copy">
            <div className="pawlira-hero-kicker"><span>Smart teknik för katthem</span><span>Mer tid tillsammans</span></div>
            <h1 id="caat-home-heading">En enklare vardag med din<br/>katt i centrum</h1>
            <div className="pawlira-hero-badges" aria-label="Pawliras sortiment och vägledning">{[{title:"CLEAN",detail:"KATTLÅDOR",tone:"gold"},{title:"FEED",detail:"FODERAUTOMATER",tone:"blue"},{title:"FLOW",detail:"VATTENFONTÄNER",tone:"gold"},{title:"GUIDER",detail:"VÄLJ RÄTT",tone:"dark"}].map(b=><span key={b.title} className={"pawlira-hero-badge pawlira-hero-badge-"+b.tone}><small>PAWLIRA</small><strong>{b.title}</strong><small>{b.detail}</small></span>)}</div>
            <div className="pawlira-hero-actions"><Link href="/products" className="caat-integrated-hero-cta">Utforska sortimentet</Link><Link href="/compare" className="caat-integrated-hero-cta pawlira-hero-secondary">Jämför modeller</Link></div>
          </div>
          <div className="caat-integrated-hero-art">
            <Image src="/images/caat-home-hero-premium.png" alt="Självrengörande kattlåda, foderautomat och vattenfontän på podier tillsammans med en katt" width={1448} height={1086} sizes="(max-width: 767px) 100vw, 65vw" priority/>
          </div>
        </div>
      </section>


  <section className="pawlira-hero-shortcuts" aria-label="Genvägar till sortiment och information">
    <div className="container pawlira-hero-shortcut-grid">
      {[
        {Icon:BagIcon,kicker:"Hitta din favorit",title:"Upptäck sortimentet",href:"/products"},
        {Icon:CompareIcon,kicker:"Hitta rätt modell",title:"Jämför kattlådor",href:"/compare"},
        {Icon:DeliveryIcon,kicker:"Handla tryggt",title:"Fri frakt inom EU",href:"/shipping-policy"},
      ].map(({Icon,kicker,title,href})=><Link key={href} href={href} className="pawlira-hero-shortcut"><span className="pawlira-shortcut-visual"><Icon/></span><span className="pawlira-shortcut-copy"><span>{kicker}</span><strong>{title}</strong></span><span className="pawlira-shortcut-arrow"><LuChevronRight size={13} strokeWidth={2.5} aria-hidden="true"/></span></Link>)}
    </div>
  </section>
  
  <Suspense fallback={<section className="container py-16"><SkeletonFeaturedProducts/></section>}><HomeSections/></Suspense>
 </>;
}
