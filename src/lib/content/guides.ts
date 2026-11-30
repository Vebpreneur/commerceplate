export type GuideSection={title:string;paragraphs:string[];bullets?:string[]};
export type GuideArticle={slug:string;title:string;description:string;summary:string;category:string;readTime:string;introduction:string;sections:GuideSection[]};

export const guideArticles:GuideArticle[]=[
 {slug:"valja-sjalvrengorande-kattlada",title:"Så väljer du självrengörande kattlåda",description:"En praktisk köpguide till mått, öppning, kompatibelt strö, kapacitet och säker användning av självrengörande kattlådor.",summary:"Jämför utrymme, öppning, strötyp, behållare och användningsgränser innan du väljer modell.",category:"Kattlådor",readTime:"6 min",introduction:"En självrengörande kattlåda kan minska en del av det dagliga arbetet, men modellerna skiljer sig i storlek, funktion och skötsel. Börja med kattens behov och platsen hemma – inte med flest funktioner.",sections:[
  {title:"Mät platsen och kontrollera öppningen",paragraphs:["Mät golvytan där lådan ska stå och lämna utrymme för att öppna behållare och komma åt vid rengöring. Kontrollera produktens yttermått, ingångens storlek och utrymmet inne i lådan. De måtten avgör om katten enkelt kan gå in, vända sig och använda den." ]},
  {title:"Utgå från kattens storlek och vana",paragraphs:["Kontrollera tillverkarens rekommenderade vikt och eventuell åldersgräns. En automatisk funktion passar inte alla katter eller alla situationer. Om katten är ovan vid en ny låda behöver introduktionen ske gradvis och enligt manualen."]},
  {title:"Kontrollera strö och avfallshantering",paragraphs:["Se vilken typ och kornstorlek av kattsand modellen är avsedd för och vilken fyllnadsnivå som rekommenderas. Jämför hur avfallet samlas upp, hur ofta behållaren behöver tömmas och om påsar eller andra tillbehör är modellspecifika."]},
  {title:"Titta på rengöring och drift",paragraphs:["Läs hur trumma, sil, behållare och andra delar rengörs. Kontrollera strömförsörjning, eventuella sensorer och vilka signaler produkten använder. Följ alltid instruktionerna om tillsyn, säkerhet och när rengöringscykeln får köras."]},
  {title:"Jämför konkreta uppgifter",paragraphs:["Jämför mått, kapacitet, tillbehör och produktens gränser sida vid sida. Om en uppgift inte står på produktsidan kan du kontakta kundservice innan köp."]}
 ],},
 {slug:"valja-foderautomat",title:"Så väljer du foderautomat",description:"Lär dig jämföra portionsinställningar, behållarvolym, foderstorlek, strömförsörjning och rengöring när du väljer foderautomat.",summary:"Se över foderkompatibilitet, måltidsinställningar, kapacitet, ström och rengöring.",category:"Foderautomater",readTime:"5 min",introduction:"En foderautomat kan hjälpa till att servera mat vid bestämda tider. Vilken modell som passar beror på fodret, hur portionerna ställs in och hur du vill rengöra och fylla på behållaren.",sections:[
  {title:"Kontrollera fodertyp och storlek",paragraphs:["Jämför fodrets form och storlek med tillverkarens rekommendationer. Vissa modeller är avsedda för torrfoder medan andra har särskilda begränsningar. Använd inte en automat med foder som manualen inte stödjer."]},
  {title:"Se hur måltider och portioner ställs in",paragraphs:["Kontrollera hur många måltider som kan schemaläggas och hur portionerna mäts. Portionsstorlek kan variera med fodrets form och densitet, så följ produktens instruktioner och kontrollera vad som faktiskt serveras."]},
  {title:"Välj en passande behållarvolym",paragraphs:["Jämför behållarens angivna volym med hur ofta du vill fylla på. Kontrollera även om locket försluts och om det finns en lösning för att se hur mycket foder som återstår."]},
  {title:"Kontrollera ström, anslutning och rengöring",paragraphs:["Se om modellen använder nätadapter, batterier eller båda. Om den har appstyrning, läs nätverks- och kompatibilitetskraven. Ta reda på vilka delar som går att ta loss och tvätta och håll elektronik torr enligt manualen."]},
  {title:"Tänk på hushållets rutiner",paragraphs:["Placera automaten på ett stabilt och lättstädat underlag. I hem med flera katter kan en gemensam matplats innebära att du behöver följa hur varje katt får tillgång till sin mat. Automaten ersätter inte kontroll av att katten äter och mår bra."]}
 ]},
 {slug:"valja-vattenfontan",title:"Så väljer du vattenfontän till katt",description:"Jämför vattenfontäner utifrån volym, material, filter, pump, rengöring och hur modellen passar kattens drickplats.",summary:"Kapacitet, filter och enkel rengöring är viktiga delar när du väljer fontän.",category:"Vattenfontäner",readTime:"5 min",introduction:"Vattenfontäner håller vatten i rörelse och kan vara ett alternativ till en vanlig skål. Modellerna skiljer sig åt i volym, material, filter och hur de plockas isär för rengöring.",sections:[
  {title:"Välj en praktisk placering",paragraphs:["Mät ytan där fontänen ska stå och välj en plats med tillgång till ström om modellen kräver det. Placera den så att katten kan dricka ostört och så att du kommer åt att fylla på och rengöra."]},
  {title:"Jämför volym och material",paragraphs:["Behållarens volym avgör hur ofta du behöver fylla på, men vattnet behöver ändå bytas och fontänen rengöras regelbundet. Kontrollera materialet och följ tillverkarens råd om rengöring och diskning."]},
  {title:"Läs om filter och reservdelar",paragraphs:["Ta reda på vilken filtertyp modellen använder, hur ofta filtret ska bytas och var reservfilter finns. Filterintervall beror på produktens instruktioner och användning. Ett filter ersätter inte vattenbyten eller rengöring."]},
  {title:"Kontrollera pump och underhåll",paragraphs:["Se hur pumpen tas loss och rengörs. Låg vattennivå eller beläggningar kan påverka driften. Koppla från strömmen och följ manualen innan du rengör eller hanterar pumpen."]},
  {title:"Låt katten vänja sig",paragraphs:["Ställ gärna fontänen bredvid kattens vanliga vattenskål i början och låt katten utforska den själv. Behåll tillgång till färskt vatten medan katten vänjer sig vid den nya lösningen."]}
 ]},
 {
  "slug": "introducera-ny-kattprodukt",
  "title": "Så vänjer du katten vid en ny automatisk produkt",
  "description": "En praktisk steg-för-steg-guide för att introducera självrengörande kattlådor, foderautomater och vattenfontäner.",
  "summary": "Förbered hemmet, behåll trygga rutiner och introducera nya funktioner stegvis.",
  "category": "Tillvänjning",
  "readTime": "4 min",
  "introduction": "En ny kattlåda, foderautomat eller vattenfontän kan innebära nya ljud, dofter och rörelser. Målet är att katten ska känna sig trygg och kunna välja själv, inte att den ska använda produkten så snabbt som möjligt. Anpassa stegen nedan efter kattens beteende och produktens manual.",
  "sections": [
    {
      "title": "1. Förbered hemmet",
      "paragraphs": [
        "Läs manualen innan du monterar produkten. Kontrollera placering, strömförsörjning och eventuella vikt- och åldersgränser. En automatisk kattlåda kan ha särskilda begränsningar för kattungar och små katter. Använd inte automatiken om katten inte uppfyller kraven.",
        "Välj en lugn plats där katten kan närma sig produkten och lämna den utan att bli trängd. Undvik att samtidigt ändra alla matplatser, byta strö och förändra andra vardagsrutiner."
      ],
      "bullets": [
        "Kontrollera att produkten står stabilt och är korrekt monterad.",
        "Behåll den gamla kattlådan, matskålen eller vattenskålen.",
        "Läs hur automatiska funktioner aktiveras och stängs av."
      ]
    },
    {
      "title": "2. Låt katten undersöka produkten",
      "paragraphs": [
        "Låt katten nosa och undersöka produkten på eget initiativ. Om manualen tillåter det kan en ny kattlåda introduceras utan aktiv rengöringscykel. Tvinga aldrig in katten i en låda och håll den inte kvar vid en produkt som den försöker lämna.",
        "En del katter närmar sig direkt, andra behöver flera dagar eller längre. Utgå från beteendet i stället för en fast tidsplan. Belöna lugnt och frivilligt utforskande på avstånd från rörliga delar."
      ]
    },
    {
      "title": "3. Självrengörande kattlådor",
      "paragraphs": [
        "Behåll den vanliga kattlådan ren och tillgänglig under hela övergången. Använd en strötyp som både katten känner igen och den nya modellen uttryckligen stödjer. Om ströet behöver bytas kan även den förändringen behöva göras gradvis.",
        "När katten använder den nya lådan avslappnat kan du introducera rengöringscykeln enligt manualen. Kör inte en cykel medan katten är i lådan eller nära rörliga delar. Observera kattens reaktion på ljudet från tryggt avstånd och gå tillbaka ett steg om den blir rädd.",
        "Kontrollera avfallsbehållaren och ströbädden regelbundet. Ta inte bort den gamla lådan förrän katten använder den nya pålitligt. I hem med flera katter behöver varje individ ha tillgång till en trygg toalettplats."
      ]
    },
    {
      "title": "4. Foderautomater",
      "paragraphs": [
        "Använd först ett välbekant foder som passar automatens angivna foderstorlek och typ. Behåll de ordinarie måltiderna medan katten bekantar sig med behållaren och skålen.",
        "Testa utmatningen under uppsikt enligt manualen. Kontrollera den verkliga mängden foder, eftersom en portionsinställning inte alltid motsvarar ett visst antal gram. Se att katten äter som vanligt innan du börjar förlita dig på schemalagda måltider.",
        "Har du flera katter behöver du kontrollera vem som faktiskt äter. En gemensam automat garanterar inte att varje katt får sin individuella portion."
      ]
    },
    {
      "title": "5. Vattenfontäner",
      "paragraphs": [
        "Placera fontänen där katten kan dricka ostört och behåll en vanlig skål med friskt vatten. Rengör och förbered fontänen enligt manualen före första användningen.",
        "Vattenflöde och pumpljud kan vara ovana. Låt katten undersöka fontänen utan att lyfta fram den eller blockera vägen bort. Följ instruktionerna för drift och kör aldrig pumpen torr.",
        "Byt vatten och rengör fontänen regelbundet. Kontrollera att katten faktiskt dricker; en ny fontän ersätter inte behovet av tillsyn eller andra tillgängliga vattenkällor."
      ]
    },
    {
      "title": "6. Följ kattens signaler",
      "paragraphs": [
        "En avslappnad katt som frivilligt närmar sig produkten, använder den och fortsätter sina vanliga rutiner ger bättre vägledning än antalet dagar som gått. Om katten gömmer sig, undviker platsen eller blir rädd av ljudet är det klokt att minska förändringarna och ge mer tid.",
        "Om katten slutar äta, dricka eller använda kattlådan, kontakta veterinär för råd. Upprepade försök att urinera utan att det kommer urin kan vara akut och kräver omedelbar veterinärvård."
      ],
      "bullets": [
        "Gå vidare först när katten verkar bekväm.",
        "Behåll fungerande alternativ vid bakslag.",
        "Avbryt användning vid felmeddelanden eller oväntade rörelser."
      ]
    },
    {
      "title": "7. När den nya rutinen fungerar",
      "paragraphs": [
        "När katten använder produkten regelbundet kan du gradvis anpassa vardagen. Fortsätt kontrollera mat, vatten, toalettvanor, rengöring och produktens funktion varje dag. Automatik är ett hjälpmedel, inte en ersättning för omsorg.",
        "Spara manualen och kontrollera vilka reservdelar och förbrukningsartiklar som passar modellen. Om du behöver hjälp med inställningar eller produktens funktion kan du kontakta Pawliras kundservice."
      ]
    }
  ]
},
 {slug:"rengora-automatiska-kattprodukter",title:"Rengöring och skötsel av automatiska kattprodukter",description:"Följ tillverkarens instruktioner för rengöring av kattlådor, foderautomater och vattenfontäner.",summary:"Håll produkten ren utan att skada motorer, elektronik, sensorer eller ytskikt.",category:"Skötsel och underhåll",readTime:"5 min",introduction:"Regelbunden skötsel hjälper produkten att fungera som avsett. Rengöringsmetod och intervall varierar mellan modeller, så manualen är alltid den viktigaste källan.",sections:[
  {title:"Gör produkten strömlös när instruktionen säger det",paragraphs:["Koppla från strömmen innan du rengör eller tar loss delar när manualen kräver det. Håll motorer, nätadaptrar, kontakter och elektronik torra om tillverkaren inte uttryckligen anger något annat."]},
  {title:"Rengör löstagbara delar på rätt sätt",paragraphs:["Kontrollera vilka delar som får sköljas, diskas eller torkas av. Använd endast rekommenderade rengöringsmedel och låt delarna torka enligt instruktionen innan du sätter ihop produkten igen."]},
  {title:"Kontrollera filter och förbrukningsdelar",paragraphs:["Byt filter, påsar eller andra förbrukningsdelar enligt tillverkarens angivna intervall. Använd delar som passar produktens modell och kontrollera kompatibiliteten före beställning."]},
  {title:"Gör en regelbunden funktionskontroll",paragraphs:["Kontrollera att behållare sitter rätt, att öppningar inte blockeras och att produkten inte visar felmeddelanden. Om produkten låter annorlunda eller fungerar oväntat, följ felsökningsdelen i manualen och kontakta kundservice vid behov."]}
 ]},
 {slug:"jamfora-kattprodukter",title:"Så jämför du kattprodukter före köp",description:"En enkel metod för att jämföra mått, kapacitet, funktioner, varianter och skötsel mellan olika kattprodukter.",summary:"Jämför uppgifter som påverkar användningen hemma – inte bara funktionernas antal.",category:"Modellval",readTime:"4 min",introduction:"Produktjämförelser blir mest användbara när du börjar med det som faktiskt spelar roll för din katt och ditt hem. Samla samma typer av uppgifter för varje modell och kontrollera vad som ingår.",sections:[
  {title:"Skriv ner dina krav först",paragraphs:["Mät platsen, fundera över hur ofta produkten används och notera eventuella begränsningar för kattens storlek eller ålder. Det gör det enklare att sortera bort modeller som inte passar."]},
  {title:"Jämför samma uppgifter för varje modell",paragraphs:["Titta på yttermått, kapacitet, material, strömförsörjning, appkrav, tillbehör och rengöring. För kattlådor är öppning och kompatibel strötyp viktiga. För foderautomater är portionsinställningar och foderstorlek relevanta. För fontäner bör du kontrollera volym, filter och pumpunderhåll."]},
  {title:"Skilj mellan saknad och negativ information",paragraphs:["Om en detalj inte anges på produktsidan går det inte att dra slutsatsen att funktionen saknas eller finns. Fråga kundservice om uppgiften påverkar ditt val."]},
  {title:"Använd jämförelseverktyget",paragraphs:["I Pawliras jämförelseverktyg kan du ställa upp till tre modeller från samma kategori sida vid sida. Fullständiga detaljer och aktuella varianter finns sedan på respektive produktsida."]}
 ]}
];

export function getGuide(slug:string){return guideArticles.find(article=>article.slug===slug);}
