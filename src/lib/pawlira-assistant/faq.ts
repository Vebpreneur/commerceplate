// Only unambiguous exact matches are answered without AI.
export type AssistantLink = { label: string; href: string };
const baseFaq = [
  { question: "Hur fungerar leveransen?", aliases: ["Hur lång är leveranstiden?", "När kommer min beställning?", "Hur lång tid tar leveransen?", "Leveranstid"], answer: "Standardleveransen beräknas ta 2–7 arbetsdagar från beställning, inklusive hantering.", links: [{label:"Frakt och leverans",href:"/shipping-policy"}] },
  { question: "Vad kostar frakten?", aliases: ["Är frakten gratis?", "Fri frakt", "Fraktkostnad"], answer: "Vi erbjuder fri standardfrakt inom EU.", links: [{label:"Frakt och leverans",href:"/shipping-policy"}] },
  { question: "Hur returnerar jag en produkt?", aliases: ["Hur gör jag en retur?", "Retur", "Hur ångrar jag mitt köp?", "Ångerrätt"], answer: "Du kan läsa våra aktuella returvillkor och hur du meddelar oss att du vill ångra ett köp via länkarna nedan. Du kan också kontakta kundservice.", links: [{label:"Returvillkor",href:"/refund-policy"},{label:"Ångra köp",href:"/angra-kop"},{label:"Kundservice",href:"/contact"}] },
  { question: "Hur kontaktar jag kundservice?", aliases: ["Kontakt", "Kundservice", "Kontakta er", "Hur kontaktar jag er?"], answer: "Du når Pawliras kundservice via vår kontaktsida. Där kan du välja vilken typ av ärende du behöver hjälp med.", links: [{label:"Kontakta kundservice",href:"/contact"}] },
  { question: "Var är min beställning?", aliases: ["Spåra min order", "Spåra min beställning", "Orderstatus", "Var är mitt paket?"], answer: "Jag har inte tillgång till personliga beställningar. Logga in på ditt kundkonto för att se dina beställningar, eller kontakta kundservice.", links: [{label:"Mina beställningar",href:"https://shopify.com/109659980106/account"},{label:"Kundservice",href:"/contact"}] }
] satisfies {question:string;aliases:string[];answer:string;links:AssistantLink[]}[];
export const assistantFaq = [...baseFaq.map((f,i)=>({...f,category:["Leverans","Leverans","Retur & reklamation","Integritet","Beställning"][i]})), ...[
  {
    "category": "Leverans",
    "question": "Levererar ni utanför Sverige?",
    "answer": "Ja, vi erbjuder standardleverans inom EU.",
    "aliases": [
      "Skickar ni till EU?",
      "Levererar ni i Europa?",
      "Vilka länder levererar ni till?",
      "Levererar ni till Danmark?",
      "Levererar ni till Finland?"
    ],
    "links": [
      {
        "label": "Frakt och leverans",
        "href": "/shipping-policy"
      }
    ]
  },
  {
    "category": "Leverans",
    "question": "Har ni expressfrakt?",
    "answer": "Vi erbjuder standardfrakt, med beräknad leveranstid på 2–7 arbetsdagar från beställning.",
    "aliases": [
      "Kan jag få expressleverans?",
      "Snabbfrakt",
      "Expressleverans"
    ],
    "links": [
      {
        "label": "Frakt och leverans",
        "href": "/shipping-policy"
      }
    ]
  },
  {
    "category": "Leverans",
    "question": "Ingår hantering i leveranstiden?",
    "answer": "Ja. Vår beräknade leveranstid på 2–7 arbetsdagar inkluderar hantering.",
    "aliases": [
      "Tillkommer hanteringstid?",
      "Hur lång är hanteringstiden?"
    ],
    "links": [
      {
        "label": "Frakt och leverans",
        "href": "/shipping-policy"
      }
    ]
  },
  {
    "category": "Leverans",
    "question": "Varifrån skickas produkterna?",
    "answer": "Våra produkter skickas från lager inom EU.",
    "aliases": [
      "Var ligger ert lager?",
      "Skickas varorna från EU?",
      "EU-lager"
    ],
    "links": [
      {
        "label": "Frakt och leverans",
        "href": "/shipping-policy"
      }
    ]
  },
  {
    "category": "Leverans",
    "question": "Tillkommer tullavgifter?",
    "answer": "Våra leveranser sker inom EU från EU-lager. Normalt tillkommer därför ingen importtull för dessa leveranser.",
    "aliases": [
      "Måste jag betala tull?",
      "Tull",
      "Importavgifter"
    ],
    "links": [
      {
        "label": "Frakt och leverans",
        "href": "/shipping-policy"
      }
    ]
  },
  {
    "category": "Leverans",
    "question": "Min leverans är försenad",
    "answer": "Kontrollera informationen på ditt kundkonto. Kontakta kundservice om leveransen inte kommit inom den beräknade tiden.",
    "aliases": [
      "Mitt paket är försenat",
      "Jag har inte fått mitt paket",
      "Leveransförsening"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Leverans",
    "question": "Mitt paket är skadat",
    "answer": "Kontakta kundservice och beskriv skadan. Spara gärna förpackningen och fotografera skadan om möjligt.",
    "aliases": [
      "Paketet kom trasigt",
      "Transportskada",
      "Skadat paket"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Leverans",
    "question": "Jag fick fel produkt",
    "answer": "Kontakta kundservice så att vi kan utreda och rätta till leveransen.",
    "aliases": [
      "Fel vara",
      "Ni skickade fel produkt",
      "Jag har fått fel vara"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Leverans",
    "question": "Det saknas något i min leverans",
    "answer": "Kontrollera produktens avsnitt Ingår i paketet och kontakta kundservice om något saknas.",
    "aliases": [
      "Saknad del",
      "Ofullständig leverans",
      "En del saknas"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Beställning",
    "question": "Kan jag ändra min beställning?",
    "answer": "Kontakta kundservice så snart som möjligt. Möjligheten att ändra beställningen beror på hur långt hanteringen har kommit.",
    "aliases": [
      "Ändra order",
      "Ändra min order",
      "Kan jag ändra färg efter köp?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Beställning",
    "question": "Kan jag avbryta min beställning?",
    "answer": "Kontrollera möjligheten att annullera via ditt kundkonto. Du kan också meddela kundservice att du vill avbryta eller ångra köpet.",
    "aliases": [
      "Avboka order",
      "Annullera beställning",
      "Avbryta order",
      "Avbeställa"
    ],
    "links": [
      {
        "label": "Ångra köp",
        "href": "/angra-kop"
      }
    ]
  },
  {
    "category": "Beställning",
    "question": "Jag angav fel leveransadress",
    "answer": "Kontakta kundservice omedelbart. Vi kan inte garantera att en adressändring är möjlig efter att ordern har behandlats.",
    "aliases": [
      "Fel adress",
      "Ändra leveransadress",
      "Byta adress på order"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Beställning",
    "question": "Jag har inte fått någon orderbekräftelse",
    "answer": "Kontrollera skräpposten och att rätt e-postadress användes. Om bekräftelsen saknas kan kundservice hjälpa dig.",
    "aliases": [
      "Ingen orderbekräftelse",
      "Saknar bekräftelse",
      "Ingen bekräftelse på köp"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Beställning",
    "question": "Måste jag skapa ett konto för att handla?",
    "answer": "Nej, du behöver inte skapa ett kundkonto för att slutföra ditt köp.",
    "aliases": [
      "Kan jag handla som gäst?",
      "Gästköp",
      "Måste jag registrera mig?"
    ],
    "links": [
      {
        "label": "Köpvillkor",
        "href": "/terms-services"
      }
    ]
  },
  {
    "category": "Beställning",
    "question": "Hur loggar jag in på mitt kundkonto?",
    "answer": "Öppna kundkontot och följ inloggningsinstruktionerna.",
    "aliases": [
      "Logga in",
      "Mina sidor",
      "Mitt konto",
      "Kundkonto"
    ],
    "links": [
      {
        "label": "Mina beställningar",
        "href": "https://shopify.com/109659980106/account"
      }
    ]
  },
  {
    "category": "Betalning",
    "question": "Ingår moms i priserna?",
    "answer": "Ja, våra visade konsumentpriser inkluderar moms.",
    "aliases": [
      "Är priserna inklusive moms?",
      "Tillkommer moms?",
      "Moms"
    ],
    "links": [
      {
        "label": "Köpvillkor",
        "href": "/terms-services"
      }
    ]
  },
  {
    "category": "Betalning",
    "question": "Vilka betalningsmetoder accepterar ni?",
    "answer": "De betalningsalternativ som är tillgängliga för ditt köp visas i kassan innan du slutför beställningen.",
    "aliases": [
      "Hur kan jag betala?",
      "Betalningsalternativ",
      "Betalningsmetoder"
    ],
    "links": [
      {
        "label": "Köpvillkor",
        "href": "/terms-services"
      }
    ]
  },
  {
    "category": "Betalning",
    "question": "Kan jag betala med Klarna?",
    "answer": "Om Klarna är tillgängligt för ditt köp visas det som betalningsalternativ i kassan.",
    "aliases": [
      "Har ni Klarna?",
      "Klarna",
      "Kan jag delbetala?",
      "Kan jag betala senare?"
    ],
    "links": [
      {
        "label": "Köpvillkor",
        "href": "/terms-services"
      }
    ]
  },
  {
    "category": "Betalning",
    "question": "Min betalning fungerar inte",
    "answer": "Kontrollera uppgifterna i kassan och eventuella meddelanden från betalningsleverantören. Kontakta kundservice om problemet kvarstår. Skicka aldrig kortuppgifter i chatten.",
    "aliases": [
      "Betalningen nekas",
      "Kan inte betala",
      "Betalningsproblem"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Betalning",
    "question": "Hur använder jag en rabattkod?",
    "answer": "Om du har en giltig rabattkod anger du den i kassans rabattfält och kontrollerar att rabatten har dragits av före betalning.",
    "aliases": [
      "Var skriver jag rabattkoden?",
      "Rabattkod",
      "Använd rabattkod"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Betalning",
    "question": "Kan jag få ett kvitto?",
    "answer": "Kontrollera din orderbekräftelse och ditt kundkonto. Kontakta kundservice om du behöver ytterligare underlag för ditt köp.",
    "aliases": [
      "Kvitto",
      "Faktura för mitt köp",
      "Köpkvitto"
    ],
    "links": [
      {
        "label": "Mina beställningar",
        "href": "https://shopify.com/109659980106/account"
      }
    ]
  },
  {
    "category": "Retur & reklamation",
    "question": "Hur lång är ångerrätten?",
    "answer": "Du har normalt 14 dagars lagstadgad ångerrätt från mottagandet av varan. Läs våra aktuella returvillkor för mer information.",
    "aliases": [
      "Hur många dagar har jag på mig att ångra köpet?",
      "14 dagars ångerrätt",
      "Hur länge kan jag returnera?"
    ],
    "links": [
      {
        "label": "Returvillkor",
        "href": "/refund-policy"
      }
    ]
  },
  {
    "category": "Retur & reklamation",
    "question": "Vem betalar returfrakten?",
    "answer": "Vid vanlig ångerrätt står du normalt för returfrakten enligt våra returvillkor. Vid en befogad reklamation står vi för nödvändiga returkostnader.",
    "aliases": [
      "Kostar det att returnera?",
      "Är retur gratis?",
      "Returfrakt"
    ],
    "links": [
      {
        "label": "Returvillkor",
        "href": "/refund-policy"
      }
    ]
  },
  {
    "category": "Retur & reklamation",
    "question": "Hur får jag returadressen?",
    "answer": "Kontakta kundservice innan du skickar tillbaka produkten så att du får rätt returinstruktioner.",
    "aliases": [
      "Vart skickar jag returen?",
      "Returadress",
      "Adress för retur"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Retur & reklamation",
    "question": "När får jag tillbaka mina pengar?",
    "answer": "Information om återbetalningens villkor och tidsfrister finns i returpolicyn. Kundservice kan hjälpa dig med ditt enskilda ärende.",
    "aliases": [
      "När kommer återbetalningen?",
      "Återbetalning",
      "Hur lång tid tar återbetalningen?"
    ],
    "links": [
      {
        "label": "Returvillkor",
        "href": "/refund-policy"
      }
    ]
  },
  {
    "category": "Retur & reklamation",
    "question": "Min produkt är trasig",
    "answer": "Kontakta kundservice för att reklamera produkten. Beskriv felet och ange gärna vilken modell det gäller. Använd inte en produkt som kan vara osäker.",
    "aliases": [
      "Produkten fungerar inte",
      "Defekt produkt",
      "Trasig vara",
      "Reklamation"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Retur & reklamation",
    "question": "Kan jag reklamera en produkt?",
    "answer": "Ja, kontakta kundservice för att anmäla fel på produkten. Reklamation är skild från vanlig ångerrätt.",
    "aliases": [
      "Hur reklamerar jag?",
      "Reklamera vara",
      "Fel på varan"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Retur & reklamation",
    "question": "Kan jag byta en produkt?",
    "answer": "Kontakta kundservice för att få hjälp med ett eventuellt byte och vilka alternativ som finns.",
    "aliases": [
      "Byta produkt",
      "Produktbyte",
      "Byta färg"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Retur & reklamation",
    "question": "Måste jag ha originalförpackningen vid retur?",
    "answer": "Kontakta kundservice om förpackningen saknas. Originalförpackningen är inte i sig ett krav för lagstadgad ångerrätt, men varan behöver skyddas vid transport och eventuell värdeminskning kan påverka återbetalningen.",
    "aliases": [
      "Retur utan kartong",
      "Saknar originalförpackning"
    ],
    "links": [
      {
        "label": "Returvillkor",
        "href": "/refund-policy"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Vilka typer av produkter säljer ni?",
    "answer": "Pawlira erbjuder självrengörande kattlådor, automatiska foderautomater och vattenfontäner för katter.",
    "aliases": [
      "Vad säljer ni?",
      "Vad är Pawlira?",
      "Ert sortiment"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Vad betyder CLEAN?",
    "answer": "CLEAN är Pawliras produktfamilj för självrengörande kattlådor. Modellernas funktioner och specifikationer varierar.",
    "aliases": [
      "Vad är CLEAN?",
      "CLEAN-serien"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Vad betyder FEED?",
    "answer": "FEED är Pawliras produktfamilj för automatiska foderautomater. Kontrollera respektive modells specifikationer.",
    "aliases": [
      "Vad är FEED?",
      "FEED-serien"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Vad betyder FLOW?",
    "answer": "FLOW är Pawliras produktfamilj för vattenfontäner. Kontrollera respektive modells specifikationer.",
    "aliases": [
      "Vad är FLOW?",
      "FLOW-serien"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Hur vet jag vad som ingår i paketet?",
    "answer": "Öppna den aktuella produktsidan och avsnittet Ingår i paketet för att se innehållet.",
    "aliases": [
      "Vad ingår?",
      "Ingår tillbehör?",
      "Paketinnehåll"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Var hittar jag produktens mått?",
    "answer": "Kontrollera Tekniska specifikationer på produktsidan. Mått och kapacitet varierar mellan modellerna.",
    "aliases": [
      "Produktmått",
      "Hur stor är produkten?",
      "Var finns specifikationerna?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Är alla produkter tillgängliga?",
    "answer": "Tillgänglighet visas på respektive produktsida. Kontrollera vald modell och variant före köp.",
    "aliases": [
      "Finns produkterna i lager?",
      "Lagerstatus",
      "Finns varan i lager?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Kan jag använda vilken kattsand som helst?",
    "answer": "Nej, kompatibiliteten varierar mellan kattlådorna. Kontrollera den aktuella modellens instruktioner innan du väljer kattsand.",
    "aliases": [
      "Vilken kattsand ska jag använda?",
      "Fungerar all kattsand?",
      "Kattsand"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Passar kattlådorna för kattungar?",
    "answer": "Kontrollera modellens lägsta tillåtna kattvikt, ålder och säkerhetsinstruktioner. Använd inte automatisk rengöring om katten inte uppfyller kraven.",
    "aliases": [
      "Kan kattungar använda kattlådan?",
      "Kattunge",
      "Passar lådan för små katter?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Passar kattlådorna för stora katter?",
    "answer": "Det beror på modellens invändiga mått, öppning och tillåtna kattvikt. Kontrollera produktspecifikationerna eller kontakta oss för hjälp.",
    "aliases": [
      "Har ni kattlådor för stora katter?",
      "Stor katt",
      "Passar en Maine Coon?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Kan flera katter dela kattlåda?",
    "answer": "Det beror på modellen, kattarnas behov och användningsmönster. Kontrollera kapacitet och säkerhetskrav för aktuell modell.",
    "aliases": [
      "Två katter",
      "Flera katter",
      "Kattlåda för flera katter"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Har alla produkter appstyrning?",
    "answer": "Nej, appstöd och funktioner varierar mellan modellerna. Kontrollera specifikationerna för den produkt du är intresserad av.",
    "aliases": [
      "Finns det en app?",
      "Appstyrning",
      "Styrs alla produkter med app?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Vilket foder fungerar i automaten?",
    "answer": "Kontrollera modellens krav på fodertyp och storlek. Använd inte våtfoder om automaten inte uttryckligen är avsedd för det.",
    "aliases": [
      "Kan jag använda våtfoder?",
      "Vilken storlek på torrfoder?",
      "Fodertyp"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Produkter",
    "question": "Vilket filter passar min vattenfontän?",
    "answer": "Filterkompatibilitet varierar mellan FLOW-modellerna. Kontrollera exakt modell innan du beställer ett filter.",
    "aliases": [
      "Vilka filter behöver jag?",
      "Filter till vattenfontän",
      "Reservfilter"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Teknisk support",
    "question": "Hur installerar jag produkten?",
    "answer": "Följ bruksanvisningen för din specifika modell. Kontakta kundservice om du behöver hjälp med installationen.",
    "aliases": [
      "Installation",
      "Komma igång",
      "Hur monterar jag produkten?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Teknisk support",
    "question": "Hur ansluter jag produkten till wifi?",
    "answer": "Följ modellens app- och nätverksinstruktioner. Kontrollera särskilt vilket frekvensband produkten stöder.",
    "aliases": [
      "Wifi fungerar inte",
      "Ansluta wifi",
      "Ansluta till appen",
      "Wifi-anslutning"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Teknisk support",
    "question": "Hur rengör jag produkten?",
    "answer": "Följ modellens rengöringsinstruktioner. Koppla bort strömmen när instruktionerna kräver det och undvik att utsätta elektriska delar för vatten.",
    "aliases": [
      "Rengöring",
      "Underhåll",
      "Hur tvättar jag produkten?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Teknisk support",
    "question": "Kattlådan har fastnat",
    "answer": "Avbryt automatisk drift och håll katten borta från produkten. Följ modellens felsökningsinstruktioner och kontakta kundservice om problemet kvarstår.",
    "aliases": [
      "Kattlådan snurrar inte",
      "Kattlådan har stannat",
      "Kattlådan sitter fast"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Teknisk support",
    "question": "Vattenfontänen pumpar inte vatten",
    "answer": "Kontrollera vattennivån och följ modellens instruktioner för pump och filter. Koppla bort strömmen före underhåll enligt bruksanvisningen.",
    "aliases": [
      "Pumpen fungerar inte",
      "Fontänen har stannat",
      "Inget vatten kommer"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Teknisk support",
    "question": "Foderautomaten matar inte ut foder",
    "answer": "Kontrollera fodertyp, behållare och eventuella felmeddelanden enligt bruksanvisningen. Säkerställ att katten får mat på annat sätt tills problemet är löst.",
    "aliases": [
      "Automaten matar inte",
      "Foder fastnar",
      "Maten kommer inte ut"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Teknisk support",
    "question": "Vad gör jag om produkten blir ovanligt varm?",
    "answer": "Sluta använda produkten. Koppla bort strömmen om det kan göras säkert och kontakta kundservice.",
    "aliases": [
      "Produkten överhettas",
      "Det luktar bränt",
      "Produkten blir varm"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Integritet",
    "question": "Hur hanterar ni mina personuppgifter?",
    "answer": "Läs vår integritetspolicy för information om behandling av personuppgifter och dina rättigheter.",
    "aliases": [
      "GDPR",
      "Personuppgifter",
      "Integritetspolicy"
    ],
    "links": [
      {
        "label": "Integritetspolicy",
        "href": "/privacy-policy"
      }
    ]
  },
  {
    "category": "Integritet",
    "question": "Hur ändrar jag mina cookieinställningar?",
    "answer": "Du kan öppna Cookieinställningar i sidfoten och ändra dina val. Mer information finns i cookiepolicyn.",
    "aliases": [
      "Cookies",
      "Cookieinställningar",
      "Ändra samtycke"
    ],
    "links": [
      {
        "label": "Cookiepolicy",
        "href": "/cookiepolicy"
      }
    ]
  },
  {
    "category": "Integritet",
    "question": "Är du en människa?",
    "answer": "Nej, jag är Pawliras digitala assistent. För personlig hjälp kan du kontakta vår kundservice.",
    "aliases": [
      "Är du AI?",
      "Är du en robot?",
      "Pratar jag med en människa?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Integritet",
    "question": "Kan jag prata med en människa?",
    "answer": "Ja, kontakta Pawliras kundservice via kontaktsidan.",
    "aliases": [
      "Mänsklig support",
      "Prata med kundtjänst",
      "Jag vill prata med en person"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  },
  {
    "category": "Integritet",
    "question": "Kan jag skriva mitt ordernummer här?",
    "answer": "Dela inte ordernummer eller andra personuppgifter i chatten. Använd i stället ditt kundkonto eller kontaktsidan för personliga ärenden.",
    "aliases": [
      "Kan jag dela personuppgifter?",
      "Kan du se min order?"
    ],
    "links": [
      {
        "label": "Kundservice",
        "href": "/contact"
      }
    ]
  }
]];
const normalize = (s:string) => s.normalize("NFC").toLocaleLowerCase("sv-SE").trim().replace(/[?!.,]+$/g,"").replace(/\s+/g," ");
export function matchAssistantFaq(question:string) {
  const q = normalize(question);
  return assistantFaq.find(f=>[f.question,...f.aliases].some(a=>normalize(a)===q));
}
