// Only unambiguous exact matches are answered without AI.
export type AssistantLink = { label: string; href: string };
export const assistantFaq = [
  { question: "Hur fungerar leveransen?", aliases: ["Hur lång är leveranstiden?", "När kommer min beställning?", "Hur lång tid tar leveransen?", "Leveranstid"], answer: "Standardleveransen beräknas ta 2–7 arbetsdagar från beställning, inklusive hantering.", links: [{label:"Frakt och leverans",href:"/shipping-policy"}] },
  { question: "Vad kostar frakten?", aliases: ["Är frakten gratis?", "Fri frakt", "Fraktkostnad"], answer: "Vi erbjuder fri standardfrakt inom EU.", links: [{label:"Frakt och leverans",href:"/shipping-policy"}] },
  { question: "Hur returnerar jag en produkt?", aliases: ["Hur gör jag en retur?", "Retur", "Hur ångrar jag mitt köp?", "Ångerrätt"], answer: "Du kan läsa våra aktuella returvillkor och hur du meddelar oss att du vill ångra ett köp via länkarna nedan. Du kan också kontakta kundservice.", links: [{label:"Returvillkor",href:"/refund-policy"},{label:"Ångra köp",href:"/angra-kop"},{label:"Kundservice",href:"/contact"}] },
  { question: "Hur kontaktar jag kundservice?", aliases: ["Kontakt", "Kundservice", "Kontakta er", "Hur kontaktar jag er?"], answer: "Du når Pawliras kundservice via vår kontaktsida. Där kan du välja vilken typ av ärende du behöver hjälp med.", links: [{label:"Kontakta kundservice",href:"/contact"}] },
  { question: "Var är min beställning?", aliases: ["Spåra min order", "Spåra min beställning", "Orderstatus", "Var är mitt paket?"], answer: "Jag har inte tillgång till personliga beställningar. Logga in på ditt kundkonto för att se dina beställningar, eller kontakta kundservice.", links: [{label:"Mina beställningar",href:"https://shopify.com/109659980106/account"},{label:"Kundservice",href:"/contact"}] }
] satisfies {question:string;aliases:string[];answer:string;links:AssistantLink[]}[];
const normalize = (s:string) => s.normalize("NFC").toLocaleLowerCase("sv-SE").trim().replace(/[?!.,]+$/g,"").replace(/\s+/g," ");
export function matchAssistantFaq(question:string) {
  const q = normalize(question);
  return assistantFaq.find(f=>[f.question,...f.aliases].some(a=>normalize(a)===q));
}
