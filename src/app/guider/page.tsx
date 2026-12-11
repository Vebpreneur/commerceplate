import Link from "next/link";
import EditorialPhoto from "@/components/EditorialPhoto";
import {guideArticles} from "@/lib/content/guides";
import PawliraPageHero from "@/partials/PawliraPageHero";
import {LuArrowUpRight,LuClock3} from "react-icons/lu";

export const metadata={title:"Guider för kattens vardag | Pawlira",description:"Läs praktiska guider om kattlådor, foderautomater, vattenfontäner, introduktion, skötsel och modellval."};
const photos=[
 {url:"/images/Pawlira-kattlådor-produktsida-kategori-banner.png",alt:"Självrengörande kattlåda i ett ljust skandinaviskt hem"},
 {url:"/images/Pawlira-foderautomater-kategori-banner-produktsida.png",alt:"Automatisk foderautomat för katt i hemmiljö"},
 {url:"/images/Pawlira-vattenfontäner-produktsida-kategori-banner.png",alt:"Vattenfontän för katt i en lugn inomhusmiljö"},
 {url:"/images/about-everyday.webp",alt:"Katt som utforskar en ny kattprodukt i hemmiljö"},
 {url:"/images/about-product-choice.webp",alt:"Genomtänkt skötsel och smart kattvård i hemmet"},
 {url:"/images/about-cat-first.webp",alt:"Katt i ett harmoniskt hem med anpassade rutiner"}
];

export default function Guides(){
 const productGuides=guideArticles.slice(0,3);
 const everydayGuides=guideArticles.slice(3);
 return <div className="pawlira-editorial-page pawlira-guides-page">
  <PawliraPageHero title="Guider" description="Praktiska råd för att välja, introducera och ta hand om kattprodukter i vardagen."/>
  <section className="container pawlira-home-section pawlira-guides-feature">
   <div className="pawlira-section-heading"><div><h2>Välj rätt produkt</h2><p className="pawlira-section-description">Börja med det du funderar på att köpa.</p></div></div>
   <div className="pawlira-guides-feature-layout">
    {productGuides[0]&&<GuideFeature article={productGuides[0]} image={photos[0]}/>}
    <div className="pawlira-guides-feature-list">{productGuides.slice(1).map((article,i)=><GuideCompact key={article.slug} article={article} image={photos[i+1]}/>)}</div>
   </div>
  </section>
  <section className="container pawlira-home-section pawlira-guides-more">
   <div className="pawlira-section-heading"><div><h2>Råd för kattens vardag</h2><p className="pawlira-section-description">Introduktion, skötsel och jämförelser av kattprodukter.</p></div></div>
   <div className="pawlira-guides-card-grid">{everydayGuides.map((article,i)=><GuideCard key={article.slug} article={article} image={photos[i+3]||photos[0]}/>)}</div>
  </section>
  <section className="pawlira-guides-next"><div className="container pawlira-guides-next-inner"><div><h2>Redo att jämföra?</h2><p>Se modeller sida vid sida eller få hjälp att välja produkt utifrån dina behov.</p></div><div className="pawlira-guides-next-links"><Link className="btn btn-primary rounded-full" href="/compare">Jämför modeller <LuArrowUpRight size={18} strokeWidth={1.5}/></Link><Link href="/kopguide" className="pawlira-text-link">Öppna köpguide <LuArrowUpRight size={17} strokeWidth={1.5}/></Link></div></div></section>
 </div>;
}

type GuideCardProps={article:(typeof guideArticles)[number];image:(typeof photos)[number]};

function GuideFeature({article,image}:GuideCardProps){
 return <Link href={"/guider/"+article.slug} className="pawlira-guide-featured">
  <div className="pawlira-guide-featured-photo"><EditorialPhoto src={image.url} alt={image.alt} sizes="(max-width:767px) 92vw, (max-width:1023px) 60vw, 48vw"/></div>
  <div className="pawlira-guide-featured-copy"><div className="pawlira-guide-meta"><span>{article.category}</span><span><LuClock3 size={14} strokeWidth={1.6}/>{article.readTime}</span></div><h3>{article.title}</h3><p>{article.summary}</p><span className="pawlira-text-link">Läs guiden <LuArrowUpRight size={18} strokeWidth={1.5}/></span></div>
 </Link>;
}

function GuideCompact({article,image}:GuideCardProps){
 return <Link href={"/guider/"+article.slug} className="pawlira-guide-compact">
  <div className="pawlira-guide-compact-photo"><EditorialPhoto src={image.url} alt={image.alt} sizes="(max-width:767px) 35vw, 180px"/></div>
  <div className="pawlira-guide-compact-copy"><div className="pawlira-guide-meta"><span>{article.category}</span><span><LuClock3 size={13} strokeWidth={1.6}/>{article.readTime}</span></div><h3>{article.title}</h3><p>{article.summary}</p><span className="pawlira-text-link">Läs guiden <LuArrowUpRight size={16} strokeWidth={1.5}/></span></div>
 </Link>;
}

function GuideCard({article,image}:GuideCardProps){
 return <Link href={"/guider/"+article.slug} className="pawlira-guide-card-clean">
  <div className="pawlira-guide-card-photo"><EditorialPhoto src={image.url} alt={image.alt} sizes="(max-width:767px) 92vw, (max-width:1023px) 46vw, 31vw"/></div>
  <div className="pawlira-guide-card-copy"><div className="pawlira-guide-meta"><span>{article.category}</span><span><LuClock3 size={13} strokeWidth={1.6}/>{article.readTime}</span></div><h3>{article.title}</h3><p>{article.summary}</p><span className="pawlira-text-link">Läs guiden <LuArrowUpRight size={17} strokeWidth={1.5}/></span></div>
 </Link>;
}
