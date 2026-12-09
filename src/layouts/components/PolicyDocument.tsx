import Link from "next/link";
import {LuArrowUpRight,LuCreditCard,LuHeadset,LuPackage,LuRotateCcw,LuShieldCheck,LuTruck} from "react-icons/lu";
import {SiKlarna,SiVisa,SiMastercard,SiPaypal,SiShopify} from "react-icons/si";

export type PolicyKind="privacyPolicy"|"termsOfService"|"refundPolicy"|"shippingPolicy";
type Section={title:string;html:string};
function cleanText(html:string){
 return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,"")
  .replace(/<[^>]+>/g," ").replace(/&nbsp;|&#160;|&#xA0;/gi," ").replace(/&amp;/gi,"&")
  .replace(/&(?:#\d+|#x[\da-f]+);/gi," ").replace(/\s+/g," ").trim();
}
function hasVisibleContent(html:string){
 return cleanText(html).length>0||/<(?:img|video|table|iframe)\b/i.test(html);
}
function sectionsFromShopify(body:string):Section[]{
 // Shopify policy HTML may begin with empty paragraphs, whitespace, or a cover heading.
 // Split at h2 headings, keeping h3 subsections inside their parent instead of
 // turning every small subheading into another numbered section.
 const h2=[...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2\s*>/gi)];
 const headingLevel=h2.some(match=>cleanText(match[1]))?2:3;
 const headingPattern=headingLevel===2?/<h2\b[^>]*>([\s\S]*?)<\/h2\s*>/gi:/<h3\b[^>]*>([\s\S]*?)<\/h3\s*>/gi;
 const headings=[...body.matchAll(headingPattern)];
 if(!headings.length)return hasVisibleContent(body)?[{title:"Villkor och information",html:body}]:[];
 const sections:Section[]=[];
 const introduction=body.slice(0,headings[0].index||0);
 if(hasVisibleContent(introduction))sections.push({title:"Inledning",html:introduction});
 headings.forEach((match,i)=>{
  const start=(match.index||0)+match[0].length;
  const end=i+1<headings.length?headings[i+1].index||body.length:body.length;
  const title=cleanText(match[1]);
  const content=body.slice(start,end);
  if(!title){
   if(sections.length&&hasVisibleContent(content))sections[sections.length-1].html+=content;
   return;
  }
  if(!hasVisibleContent(content)){
   // Empty Shopify headings do not create phantom numbered chapters.
   return;
  }
  sections.push({title,html:content});
 });
 return sections;
}
const paymentMethods=[
 {name:"Klarna",Icon:SiKlarna,className:"klarna"},
 {name:"Visa",Icon:SiVisa,className:"visa"},
 {name:"Mastercard",Icon:SiMastercard,className:"mastercard"},
 {name:"Shop Pay",Icon:SiShopify,className:"shoppay"},
 {name:"PayPal",Icon:SiPaypal,className:"paypal"}
];
function PaymentMethods(){
 return <section className="pawlira-policy-payments" aria-labelledby="pawlira-policy-payments-heading"><div><h2 id="pawlira-policy-payments-heading">Betalning</h2><p>Betalningsalternativen visas i kassan innan du slutför köpet. Vilka alternativ som erbjuds kan variera beroende på kund, land och beställning.</p></div><div className="pawlira-policy-payments-cards" aria-label="Exempel på betalningsalternativ">{paymentMethods.map(({name,Icon,className})=><div key={name} className={"pawlira-policy-payment "+className}><Icon size={24} aria-hidden="true"/><strong>{name}</strong></div>)}</div><p className="pawlira-policy-payments-footnote">Illustrerade betalningsalternativ – kassan visar vilka som är tillgängliga vid ditt köp.</p></section>;
}

function TermsHighlights({kind}:{kind:PolicyKind}){
 const highlights=kind==="termsOfService"?[
  {Icon:LuTruck,title:"Fri frakt",description:"Fri standardfrakt inom Sverige och övriga EU på alla beställningar."},
  {Icon:LuRotateCcw,title:"30 dagars öppet köp",description:"Öppet köp i 30 dagar utöver din lagstadgade ångerrätt vid distansköp."},
  {Icon:LuShieldCheck,title:"Reklamationsrätt",description:"Du kan normalt reklamera ursprungliga fel i upp till tre år i Sverige."}
 ]:kind==="refundPolicy"?[
  {Icon:LuRotateCcw,title:"30 dagars öppet köp",description:"Öppet köp i 30 dagar enligt våra returvillkor och gällande ångerrätt."},
  {Icon:LuPackage,title:"Returfrakt vid ånger",description:"Vid vanlig retur står du som kund för den direkta returfrakten."},
  {Icon:LuShieldCheck,title:"Felaktig vara",description:"Vid godkänd reklamation står du inte för nödvändiga returkostnader."}
 ]:kind==="shippingPolicy"?[
  {Icon:LuTruck,title:"Fri frakt inom EU",description:"Standardleverans inom Sverige och övriga EU är alltid kostnadsfri."},
  {Icon:LuPackage,title:"Leveranstid",description:"Beräknad leveranstid är 2–7 arbetsdagar inklusive orderbehandling."},
  {Icon:LuHeadset,title:"Hjälp med din order",description:"Kontakta kundservice och ange ditt ordernummer så hjälper vi dig."}
 ]:kind==="privacyPolicy"?[
  {Icon:LuShieldCheck,title:"Personuppgifter",description:"Så behandlar vi dina uppgifter i samband med köp och kundservice."},
  {Icon:LuCreditCard,title:"Säkra betalningar",description:"Betalningsuppgifter hanteras direkt av anslutna betalningsleverantörer."},
  {Icon:LuHeadset,title:"Frågor om integritet",description:"Kontakta oss på info@pawlira.se om du har frågor om dina uppgifter."}
 ]:[];
 return <div className="pawlira-policy-highlights">{highlights.map(({Icon,title,description})=><div className="pawlira-policy-highlight" key={title}><div className="pawlira-policy-highlight-head"><span className="pawlira-policy-highlight-icon"><Icon size={20} strokeWidth={1.6} aria-hidden="true"/></span><h2>{title}</h2></div><p>{description}</p></div>)}</div>;
}
function PolicySummary({kind}:{kind:PolicyKind}){
 if(kind==="termsOfService")return <section className="pawlira-policy-summary"><h2>Det viktigaste om ditt köp</h2><div className="pawlira-policy-summary-grid">
 <div><h3>Priser och beställning</h3><p>Priser och eventuella rabatter visas i kassan innan beställningen slutförs. Bekräftelsen skickas till den e-postadress du anger.</p></div>
 <div><h3>Leverans</h3><p>Vi erbjuder fri standardfrakt inom EU. Läs mer om leveransalternativ och orderinformation på <Link href="/shipping-policy">leveranssidan</Link>.</p></div>
 <div><h3>Ångerrätt och retur</h3><p>Pawlira erbjuder 30 dagars öppet köp. Som konsument har du dessutom normalt 14 dagars lagstadgad ångerrätt vid distansköp. Vid vanlig retur står du för den direkta returfrakten. <Link href="/refund-policy">Läs returvillkoren</Link>.</p></div>
 <div><h3>Reklamation</h3><p>Du kan normalt reklamera fel på varan i tre år enligt svensk konsumentköplag. Vid godkänd reklamation står du inte för nödvändiga returkostnader.</p></div>
 </div></section>;
 if(kind==="refundPolicy")return <section className="pawlira-policy-summary"><h2>Så fungerar en retur</h2><p><Link className="underline" href="/angra-kop">Ångra köp här – ångerfunktion och standardformulär</Link></p><div className="pawlira-policy-steps">
 <div><span>01</span><div><h3>Meddela oss</h3><p>Kontakta <Link href="/contact">kundservice</Link> på info@pawlira.se inom den tillämpliga retur- eller ångerfristen. Ange ditt ordernummer och vilka varor det gäller.</p></div></div>
 <div><span>02</span><div><h3>Skicka tillbaka varan</h3><p>Följ returinstruktionerna. Vid lagstadgad ångerrätt ska varan skickas tillbaka senast 14 dagar efter ditt ångermeddelande. Vid öppet köp gäller butikens returvillkor. Du betalar den direkta returfrakten vid vanlig retur.</p></div></div>
 <div><span>03</span><div><h3>Återbetalning</h3><p>Återbetalning sker enligt ångerrättsreglerna, normalt senast 14 dagar efter ångermeddelandet. Vi får avvakta tills varan kommit tillbaka eller du visat att den skickats.</p></div></div>
 </div><p className="pawlira-policy-summary-note"><LuShieldCheck size={18} aria-hidden="true"/> Om varan är felaktig gäller reglerna för reklamation i stället. Vid godkänd reklamation ska du inte betala nödvändig returfrakt.</p></section>;
 if(kind==="shippingPolicy")return <section className="pawlira-policy-summary"><h2>Leverans och frakt</h2><div className="pawlira-policy-summary-grid"><div><h3>Fri frakt</h3><p>Standardleverans inom EU är kostnadsfri.</p></div><div><h3>Din beställning</h3><p>Du får orderinformation via den e-postadress du anger i kassan.</p></div><div><h3>Leveransbesked</h3><p>Beräknad leveranstid är 2–7 arbetsdagar från beställning, inklusive orderbehandling.</p></div><div><h3>Problem med leveransen?</h3><p>Kontakta oss på <a href="mailto:info@pawlira.se">info@pawlira.se</a> och ange ditt ordernummer.</p></div></div></section>;
 return null;
}
export function PolicyDocumentSections({kicker="Villkorsinformation",heading,intro,body,missingMessage="Den fullständiga texten är för närvarande inte tillgänglig i denna vy."}:{kicker?:string;heading:string;intro:string;body:string|null|undefined;missingMessage?:string}){
 const sections=sectionsFromShopify(body||"");
 const hasOriginal=sections.length>0;
 return <div className="pawlira-policy-original">
  <div className="pawlira-policy-original-heading"><div><p className="pawlira-policy-kicker">{kicker}</p><h2>{heading}</h2><p>{intro}</p></div></div>
  {hasOriginal?<div className="pawlira-policy-document-layout">
   {sections.length>1&&<nav className="pawlira-policy-toc" aria-label="På den här sidan"><h3>Innehåll</h3>{sections.map((item,i)=><a key={i} href={"#villkor-"+i}><span className="pawlira-policy-toc-index">{String(i+1).padStart(2,"0")}</span><span>{item.title}</span></a>)}</nav>}
   <div className="pawlira-policy-sections">{sections.map((item,i)=><section className="pawlira-policy-section" id={"villkor-"+i} key={i}><div className="pawlira-policy-section-number">{String(i+1).padStart(2,"0")}</div><div className="pawlira-policy-section-text"><h3>{item.title}</h3><div className="content pawlira-policy-shopify-html" dangerouslySetInnerHTML={{__html:item.html}}/></div></section>)}</div>
  </div>:<div className="pawlira-policy-missing"><p>{missingMessage}</p><Link href="/contact">Kontakta oss för information <LuArrowUpRight size={17}/></Link></div>}
 </div>;
}
export function PolicyContactFooter({title="Behöver du hjälp?",description="Frågor om betalning, beställning, leverans eller retur? Vår kundservice hjälper dig vidare."}:{title?:string;description?:string}){
 return <section className="pawlira-policy-contact-footer"><div><h2>{title}</h2><p>{description}</p><a href="mailto:info@pawlira.se">info@pawlira.se</a></div><Link href="/contact" className="btn btn-primary rounded-full">Kontakta oss <LuArrowUpRight size={18}/></Link></section>;
}
export default function PolicyDocument({kind,body}:{kind:PolicyKind;body:string|null|undefined}){
 return <div className="pawlira-policy-page-content">
  <TermsHighlights kind={kind}/>
  <PolicySummary kind={kind}/>
  {kind==="termsOfService"&&<PaymentMethods/>}
  {kind==="privacyPolicy"&&<div className="pawlira-policy-privacy-contact"><strong>Kontakt för frågor om personuppgifter</strong><a href="mailto:info@pawlira.se">info@pawlira.se</a></div>}
  <PolicyDocumentSections heading={kind==="termsOfService"?"Fullständiga köpvillkor":kind==="refundPolicy"?"Fullständiga returvillkor":kind==="shippingPolicy"?"Leveransvillkor":"Integritetspolicy"} intro="Här hittar du de fullständiga villkoren för ditt köp." body={body} missingMessage="Den fullständiga texten från butikens policy är för närvarande inte tillgänglig i denna vy."/>
  <PolicyContactFooter/>
 </div>;
}
