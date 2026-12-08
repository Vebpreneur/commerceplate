import Link from "next/link";
import {getPage} from "@/lib/shopify";
import PawliraPageHero from "@/partials/PawliraPageHero";
export const dynamic="force-dynamic";
export const metadata={title:"Ångra köp | Pawlira",description:"Så meddelar du Pawlira att du vill ångra ett köp eller returnera en vara."};
export default async function Withdrawal(){
 const page=await getPage("angerratt-aterbetalningar").catch(()=>null);
 return <><PawliraPageHero title="Ångra köp" description="Vi hjälper dig med nästa steg om du vill returnera en vara."/>
 <section className="container pawlira-home-section"><div className="mx-auto max-w-3xl space-y-8">
 <div className="pawlira-policy-summary"><h2>Så gör du</h2><p>Du behöver inte logga in för att meddela att du ångrar ditt köp. Pawlira erbjuder 30 dagars öppet köp enligt returvillkoren, utöver din lagstadgade ångerrätt.</p>
 <div className="pawlira-policy-steps">
 <div><span>01</span><div><h3>Meddela oss</h3><p>Skicka ett tydligt meddelande till info@pawlira.se med ordernummer, namn och vilken vara du vill returnera.</p></div></div>
 <div><span>02</span><div><h3>Följ returinstruktionerna</h3><p>Kontrollera returadressen och följ instruktionerna från kundservice. Vid vanlig retur betalar du returfrakten.</p></div></div>
 <div><span>03</span><div><h3>Spara underlaget</h3><p>Spara ditt meddelande och inlämningskvitto så att vi kan följa upp ärendet.</p></div></div></div>
 <div className="mt-6 flex flex-wrap gap-3"><a className="btn btn-primary rounded-full" href="mailto:info@pawlira.se?subject=%C3%85ngra%20k%C3%B6p">Meddela ånger via e-post</a><Link className="btn rounded-full" href="/contact">Kontakta kundservice</Link></div></div>
 <div className="content"><h2>Ångerrätt och öppet köp</h2><p>Den lagstadgade ångerrätten vid distansköp gäller normalt i 14 dagar från mottagandet. Vårt öppna köp förlänger möjligheten till retur enligt butikens villkor. Läs <Link href="/refund-policy">fullständiga returvillkor</Link> för detaljer.</p><p>Du kan också använda <a href="https://publikationer.konsumentverket.se/kontrakt-och-mallar/angerblankett">Konsumentverkets standardformulär</a>. Du behöver inte använda formuläret för att meddela ånger.</p><p>Vill du se dina beställningar? <Link href="https://shopify.com/109659980106/account">Öppna ditt kundkonto</Link>.</p></div>
 {page?.body&&<div className="content" dangerouslySetInnerHTML={{__html:page.body}}/>}
 </div></section></>;
}
