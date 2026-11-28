export const dynamic = "force-dynamic";
import Link from "next/link";
import Image from "next/image";
import {LuArrowUpRight,LuChevronRight,LuTruck,LuShoppingBag,LuSlidersHorizontal} from "react-icons/lu";
import SeoMeta from "@/partials/SeoMeta";
import HomeSections from "@/partials/HomeSections";
import SkeletonFeaturedProducts from "@/components/loadings/skeleton/SkeletonFeaturedProducts";
import {Suspense} from "react";

export default async function Home(){
 return <>
  <SeoMeta/>
      <section className="caat-integrated-hero" aria-labelledby="caat-home-heading">
        <div className="caat-integrated-hero-inner">
          <div className="caat-integrated-hero-copy">
            <h1 id="caat-home-heading">Mindre städning.<br/>Mer tid med din katt.</h1>
            <p>Självrengörande kattlådor, foderautomater och vattenfontäner.</p>
            <Link href="/products" className="caat-integrated-hero-cta">Utforska sortimentet<LuArrowUpRight size={18} strokeWidth={1.5}/></Link>
          </div>
          <div className="caat-integrated-hero-art">
            <Image src="/images/caat-home-hero-premium.png" alt="Självrengörande kattlåda, foderautomat och vattenfontän på podier tillsammans med en katt" width={1448} height={1086} sizes="(max-width: 767px) 100vw, 65vw" priority/>
          </div>
        </div>
      </section>


  <section className="pawlira-hero-shortcuts" aria-label="Genvägar till sortiment och information">
    <div className="container pawlira-hero-shortcut-grid">
      {[
        {Icon:LuShoppingBag,kicker:"Hitta din favorit",title:"Upptäck sortimentet",href:"/products"},
        {Icon:LuSlidersHorizontal,kicker:"Hitta rätt modell",title:"Jämför kattlådor",href:"/compare"},
        {Icon:LuTruck,kicker:"Handla tryggt",title:"Fri frakt inom Sverige",href:"/shipping-policy"},
      ].map(({Icon,kicker,title,href})=><Link key={href} href={href} className="pawlira-hero-shortcut"><span className="pawlira-shortcut-visual"><Icon size={34} strokeWidth={1.35} aria-hidden="true"/></span><span className="pawlira-shortcut-copy"><span>{kicker}</span><strong>{title}</strong></span><span className="pawlira-shortcut-arrow"><LuChevronRight size={13} strokeWidth={2.5} aria-hidden="true"/></span></Link>)}
    </div>
  </section>
  
  <Suspense fallback={<section className="container py-16"><SkeletonFeaturedProducts/></section>}><HomeSections/></Suspense>
 </>;
}
