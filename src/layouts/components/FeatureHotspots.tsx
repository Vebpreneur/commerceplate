"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {LuPlus,LuMinus,LuArrowUpRight,LuShieldCheck,LuVolume2,LuTrash2,LuLayers} from "react-icons/lu";
import {customerTitle} from "@/lib/utils/customerTitle";
const features=[
 {title:"Sensorer och säkerhet",text:"Kontrollera vilka sensorer modellen har och hur automatiken fungerar. Följ tillverkarens användningsgränser och säkerhetsinstruktioner.",Icon:LuShieldCheck,x:25,y:28},
 {title:"Ljudnivå",text:"Jämför eventuell angiven ljudnivå och läs modellens felsökningsråd om ljudet förändras under användning.",Icon:LuVolume2,x:74,y:28},
 {title:"Luktfilter",text:"Kontrollera om modellen har luktfilter och vad tillverkaren anger om skötsel och byte.",Icon:LuTrash2,x:50,y:78},
 {title:"Rengöring",text:"Ta reda på hur modellens rengöring fungerar och vilka delar som behöver underhåll. Följ anvisningarna i manualen.",Icon:LuLayers,x:54,y:46}
];
type Model={title:string;href:string;specs:(string|null)[]};
export default function FeatureHotspots({image,href,model,showHeadingLink=true}:{image?:{url:string;altText?:string}|null;href:string;model?:Model;showHeadingLink?:boolean}){
 const [active,setActive]=useState(0),[failed,setFailed]=useState(false);
 const f=features[active];
 const activeSpec=model?.specs?.[active]?.trim()||null;
 return <section className="container pawlira-home-section pawlira-feature-showcase">
 <div className="pawlira-section-heading"><div><h2>Kattlådans funktioner</h2></div>{showHeadingLink&&<Link href={href} className="pawlira-text-link">Utforska modeller<LuArrowUpRight size={20} strokeWidth={1.5}/></Link>}</div>
 <div className="pawlira-hotspot-layout pawlira-hotspot-inline"><div className="pawlira-hotspot-stage">{image?.url&&!failed?<Image src={image.url} alt={image.altText||model?.title||"Självrengörande kattlåda"} fill sizes="(max-width:1023px) 95vw, 900px" className="object-contain" onError={()=>setFailed(true)}/>:<Image src="/images/hero.png" alt="Pawliras produktvärld" fill sizes="100vw" className="object-contain"/>}
 {image?.url&&!failed&&features.map(({title,x,y},i)=><button type="button" key={title} className="pawlira-hotspot" style={{left:x+"%",top:y+"%"}} aria-label={title} aria-pressed={active===i} aria-controls="pawlira-hotspot-detail" onClick={()=>setActive(i)}>{active===i?<LuMinus size={20} strokeWidth={1.5}/>:<LuPlus size={20} strokeWidth={1.5}/>}</button>)}
 </div><div id="pawlira-hotspot-detail" className="pawlira-hotspot-popover"><div className="pawlira-hotspot-icon"><f.Icon size={30} strokeWidth={1.5}/></div><div className="pawlira-hotspot-description" aria-live="polite"><h3>{f.title}</h3><p>{f.text}</p>{activeSpec&&<span className="mt-2.5 w-fit self-start rounded-full bg-[#faf8f3] border border-[#e6e2dc] px-3 py-1 text-xs font-medium text-[#242222]">{activeSpec}</span>}</div>{model&&<div className="pawlira-hotspot-model"><Link href={model.href} className="pawlira-hotspot-model-link"><span className="pawlira-hotspot-model-name">{customerTitle(model.title)}</span><span className="pawlira-hotspot-model-action">Visa produkt</span></Link></div>}</div></div>
 <div className="pawlira-hotspot-tabs">{features.map(({title,Icon},i)=><button key={title} type="button" aria-pressed={active===i} aria-controls="pawlira-hotspot-detail" onClick={()=>setActive(i)}><Icon size={20} strokeWidth={1.5}/>{title}</button>)}</div>
 </section>;
}
