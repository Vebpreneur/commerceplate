import Link from "next/link";
import {getPage} from "@/lib/shopify";
import PawliraPageHero from "@/partials/PawliraPageHero";
export const dynamic = "force-dynamic";
export const metadata = {title:"Cookiepolicy | Pawlira",description:"Information om cookies och dina val på Pawlira."};
export default async function CookiePolicy(){
 const page=await getPage("cookiepolicy").catch(()=>null);
 return <><PawliraPageHero title="Cookiepolicy"/><section className="container pawlira-home-section"><div className="content mx-auto max-w-3xl">{page?.body?<div dangerouslySetInnerHTML={{__html:page.body}}/>:<p>Cookieinformationen är tillfälligt otillgänglig. Kontakta <a href="mailto:info@pawlira.se">info@pawlira.se</a> för information.</p>}<p><Link href="/privacy-policy">Integritetspolicy</Link></p></div></section></>;
}
