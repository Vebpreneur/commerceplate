import Link from "next/link";
import {notFound} from "next/navigation";
import {LuArrowUpRight,LuClock3} from "react-icons/lu";
import PawliraPageHero from "@/partials/PawliraPageHero";
import {getGuide,guideArticles} from "@/lib/content/guides";

export function generateStaticParams(){return guideArticles.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const article=getGuide((await params).slug);if(!article)return {};
 return {title:article.title+" | Pawlira",description:article.description,alternates:{canonical:"/guider/"+article.slug},openGraph:{title:article.title+" | Pawlira",description:article.description,type:"article" as const}};
}
export default async function GuideArticlePage({params}:{params:Promise<{slug:string}>}){
 const article=getGuide((await params).slug);if(!article)return notFound();
 const wordCount=[article.introduction,...article.sections.flatMap(s=>[s.title,...s.paragraphs,...(s.bullets||[])])].join(" ").trim().split(/\s+/).length;
 const readTime=Math.max(1,Math.ceil(wordCount/200))+" min";
 const related=guideArticles.filter(g=>g.slug!==article.slug).slice(0,3);
 return <article className="pawlira-editorial-page pawlira-guide-article"><PawliraPageHero title={article.title} breadcrumbs={[{label:"Guider",href:"/guider"}]}/><div className="container pawlira-guide-article-content"><div className="pawlira-guide-article-lead"><p>{article.introduction}</p><span><LuClock3 size={16} strokeWidth={1.5}/>{readTime} läsning</span></div>{article.sections.map((section)=><section key={section.title} className="pawlira-guide-article-section"><h2>{section.title}</h2>{section.paragraphs.map((paragraph,j)=><p key={j}>{paragraph}</p>)}{section.bullets&&<ul>{section.bullets.map(b=><li key={b}>{b}</li>)}</ul>}</section>)}<div className="pawlira-guide-article-cta"><div><h2>Vill du jämföra produkter?</h2><p>Se vilka modeller som passar dina behov och kontrollera detaljerna på respektive produktsida.</p></div><div className="flex flex-wrap gap-3"><Link href="/compare" className="btn btn-primary rounded-full">Jämför modeller <LuArrowUpRight size={18}/></Link><Link href="/products" className="btn btn-outline-primary rounded-full border-[#242222] text-[#242222]">Se sortimentet</Link></div></div>{related.length>0&&<section className="mt-14 pt-10 border-t border-[#e5e0d8]" aria-labelledby="related-guides-heading"><div className="pawlira-section-heading"><div><h2 id="related-guides-heading">Fler guider för kattens vardag</h2></div><Link href="/guider" className="pawlira-text-link">Alla guider <LuArrowUpRight size={18}/></Link></div><div className="pawlira-support-grid">{related.map(item=><Link key={item.slug} href={"/guider/"+item.slug} className="pawlira-guide-card"><h3>{item.title}</h3><p>{item.summary}</p><span className="pawlira-text-link">Läs guiden <LuArrowUpRight size={17}/></span></Link>)}</div></section>}<nav aria-label="Fler guider" className="pawlira-guide-related"><Link href="/guider" className="pawlira-text-link">Till alla guider <LuArrowUpRight size={18}/></Link><Link href="/kopguide" className="pawlira-text-link">Öppna köpguiden <LuArrowUpRight size={18}/></Link></nav></div></article>;
}
