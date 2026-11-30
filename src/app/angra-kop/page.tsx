import Link from "next/link";
import {getPage} from "@/lib/shopify";
import PawliraPageHero from "@/partials/PawliraPageHero";
export const dynamic="force-dynamic";
export const metadata={title:"Ångra köp | Pawlira"};
export default async function Withdrawal(){
 const page=await getPage("angerratt-aterbetalningar").catch(()=>null);
 return <><PawliraPageHero title="Ångra köp"/><section className="container pawlira-home-section"><div className="content mx-auto max-w-3xl"><p>Logga in med e-postadressen från beställningen för att hantera ditt köp.</p><Link className="btn btn-primary rounded-full" href="https://shopify.com/109659980106/account">Ångra köp här</Link>{page?.body?<div className="mt-8" dangerouslySetInnerHTML={{__html:page.body}}/>:<p>Du kan också meddela ånger via <a href="mailto:info@pawlira.se">info@pawlira.se</a>. <a href="https://publikationer.konsumentverket.se/kontrakt-och-mallar/angerblankett">Standardformulär för ångerrätt</a>.</p>}<p><Link href="/contact">Kontakta kundservice</Link></p></div></section></>;
}
