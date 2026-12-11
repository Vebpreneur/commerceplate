import CookieSettingsButton from "@/components/CookieSettingsButton";
import Logo from "@/components/Logo";
import type {NavigationCategory} from "@/lib/shopify/navigation";
import Link from "next/link";
import {LuArrowUpRight as FiArrowUpRight,LuTruck,LuHeadphones,LuRotateCcw,LuChevronRight,LuChevronDown} from "react-icons/lu";
const information=[{title:"Leverans",url:"/shipping-policy"},{title:"Retur och ångerrätt",url:"/refund-policy"},{title:"Köpvillkor",url:"/terms-services"},{title:"Integritetspolicy",url:"/privacy-policy"},{title:"Cookiepolicy",url:"/cookiepolicy"}];
const discover=[{title:"Om Pawlira",url:"/about"},{title:"Guider",url:"/guider"},{title:"Köpguide",url:"/kopguide"},{title:"Jämför modeller",url:"/compare"}];
function FooterLinks({title,items}:{title:string;items:{title:string;url:string}[]}){
 return <div className="pawlira-footer-column">
  <h3 className="hidden sm:block">{title}</h3>
  <ul className="hidden sm:block">{items.map(item=><li key={item.url}><Link href={item.url}>{item.title}<FiArrowUpRight size={16} strokeWidth={1.5}/></Link></li>)}</ul>
  <details className="pawlira-footer-accordion sm:hidden">
   <summary><span>{title}</span><LuChevronDown size={18} strokeWidth={1.6} aria-hidden="true"/></summary>
   <ul>{items.map(item=><li key={"m-"+item.url}><Link href={item.url}>{item.title}<FiArrowUpRight size={15} strokeWidth={1.5}/></Link></li>)}</ul>
  </details>
 </div>;
}
export default function Footer({categories=[]}:{categories?:NavigationCategory[]}){
 return <footer className="pawlira-footer"><div className="pawlira-footer-service-band"><div className="container">
 <section className="pawlira-footer-confidence" aria-label="Leverans, returer och kundservice">
  <div className="pawlira-footer-confidence-grid">
   {[
    {Icon:LuTruck,title:"Fri frakt inom EU",text:"Fri standardfrakt på alla beställningar.",href:"/shipping-policy"},
    {Icon:LuRotateCcw,title:"30 dagars öppet köp",text:"Trygga returer och lagstadgad ångerrätt.",href:"/refund-policy"},
    {Icon:LuHeadphones,title:"Kundservice",text:"Hjälp med produktval och beställningar.",href:"/contact"}
   ].map(({Icon,title,text,href})=><Link key={href} href={href} className="pawlira-footer-confidence-item"><span className="pawlira-footer-service-icon"><Icon size={34} strokeWidth={1.5} aria-hidden="true"/></span><div className="pawlira-service-copy"><span className="pawlira-service-title">{title}</span><span className="pawlira-service-description">{text}</span></div><span className="pawlira-footer-service-arrow"><LuChevronRight size={13} strokeWidth={2.5} aria-hidden="true"/></span></Link>)}
  </div>
 </section>
 </div></div><div className="pawlira-footer-monolith"><div className="container pawlira-footer-main">
 <div className="pawlira-footer-intro"><div><Logo variant="white" width={224}/><p>Pawlira samlar smart teknik för ett enklare kattliv. Upptäck självrengörande kattlådor, foderautomater och vattenfontäner för vardagens rutiner.</p></div></div>
 <div className="pawlira-footer-grid">
 <FooterLinks title="Handla" items={[{title:"Alla produkter",url:"/products"},...categories.map(c=>({title:c.title,url:"/products?c="+encodeURIComponent(c.handle)})),{title:"Kampanjer",url:"/products?sale=1"}]}/>
 <FooterLinks title="Upptäck" items={discover}/>
 <FooterLinks title="Kundservice" items={[{title:"Kundservice",url:"/contact"},{title:"Vanliga frågor",url:"/faq"},{title:"Mina beställningar",url:"https://shopify.com/109659980106/account"},...information.slice(0,2),{title:"Ångra köp",url:"/angra-kop"}]}/>
 <FooterLinks title="Information" items={information.slice(2)}/>
 </div>
 <div className="pawlira-footer-bottom"><span>© {new Date().getFullYear()} Pawlira</span><div><Link href="/privacy-policy">Integritetspolicy</Link><Link href="/terms-services">Köpvillkor</Link><Link href="/foretagsinformation">Företagsinformation</Link><CookieSettingsButton/></div><span>Sverige · Svenska · SEK</span></div>
 </div></div></footer>;
}
