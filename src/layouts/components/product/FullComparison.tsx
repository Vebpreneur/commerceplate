"use client";
import {useEffect,useRef,useState,useTransition} from "react";
import Link from "next/link";
import Image from "next/image";
import {useRouter} from "next/navigation";
import {LuArrowUpRight,LuBox,LuCheck,LuChevronDown,LuPlus,LuX,LuListChecks,LuSlidersHorizontal,LuPackage,LuLayers,LuGitCompare} from "react-icons/lu";
import type {ProductField} from "@/lib/utils/productFields";
import type {Specification} from "@/lib/utils/productSpecifications";
import type {Product} from "@/lib/shopify/types";
import {modelName} from "@/lib/utils/modelName";
import {customerOptionValue,isSupplierTechnicalOption} from "@/lib/utils/customerProduct";
import FieldDetails from "./FieldDetails";

type ImageData={url:string;altText?:string}|null;
type Category={title:string;handle:string;image?:ImageData;products:{title:string;handle:string;featuredImage?:ImageData}[]};
type Compared=Pick<Product,"id"|"handle"|"title"|"description"|"availableForSale"|"options"|"priceRange"> & {featuredImage:ImageData;variants:{availableForSale:boolean;price:{amount:string;currencyCode:string}}[];fields:ProductField[];specs:Specification[]};
type Row={key:string;label:string;values:(string|null)[];detail?:boolean};
const labels:Record<string,string>={color:"Färg",colour:"Färg",färg:"Färg","välj färg":"Färg",färgalternativ:"Färg",färger:"Färg",colors:"Färg",colours:"Färg",size:"Storlek",storlek:"Storlek","välj storlek":"Storlek",material:"Material",style:"Utförande",utförande:"Utförande",model:"Modell",modell:"Modell","välj modell":"Modell",dimensions:"Produktmått",dimensioner:"Produktmått",mått:"Produktmått",produktmått:"Produktmått",weight:"Produktvikt",nettovikt:"Produktvikt",vikt:"Produktvikt",produktvikt:"Produktvikt","cat weight":"Rekommenderad kattvikt","pet weight":"Rekommenderad kattvikt",kattvikt:"Rekommenderad kattvikt","rekommenderad kattvikt":"Rekommenderad kattvikt","noise level":"Ljudnivå",ljudnivå:"Ljudnivå",sensors:"Sensorer",sensorer:"Sensorer",capacity:"Kapacitet",kapacitet:"Kapacitet",voltage:"Spänning",spänning:"Spänning",width:"Bredd",height:"Höjd",depth:"Djup",power:"Effekt",entryway:"Öppning",ingång:"Öppning",öppning:"Öppning",price:"Pris",pris:"Pris",availability:"Tillgänglighet",tillgänglighet:"Tillgänglighet"};
const fieldKey=(name:string)=>name.normalize("NFKC").trim().toLocaleLowerCase("sv-SE").replace(/[:：]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ");
const optionLabel=(name:string)=>labels[fieldKey(name)]||name.trim().replace(/[:：]+$/,"").replace(/^./u,c=>c.toLocaleUpperCase("sv-SE"));
const canonicalKey=(name:string)=>fieldKey(optionLabel(name));
const valid=(value:string)=>!!value.trim()&&!/^(default title|ej angivet|ej specificerat|okänt|saknas|n\/a|[-–—])$/i.test(value.trim());
const joinValues=(values:string[])=>{const unique=new Map<string,string>();for(const value of values){if(valid(value)&&!unique.has(fieldKey(value)))unique.set(fieldKey(value),value.trim())}return [...unique.values()].join(", ")||null};
const shortTitle=(title:string)=>modelName(title).match(/(?:CLEAN|FEED|FLOW)\s+\d+(?:\s+(?:Pro|Vision|Pure))?/i)?.[0]||modelName(title);
const categoryTitle=(title:string)=>/kattlå|kattla|litter/i.test(title)?"Kattlådor":title;
const colorLabelPattern=/^(vit|svart|grå|rosa|blå|grön|ljusgrå|mörkgrå|grå\/vit|vit\/brun|mörkgrå\/vit)$/i;
const normalize=(value:string)=>value.trim().toLocaleLowerCase("sv-SE").replace(/\s+/g," ");
const productHref=(handle:string)=>"/products/"+encodeURIComponent(handle);
function price(p:Compared){
 const available=p.variants.filter(v=>v.availableForSale),variants=available.length?available:p.variants;
 const values=variants.map(v=>v.price).sort((a,b)=>Number(a.amount)-Number(b.amount));
 const lowest=values[0];if(!lowest)return null;
 return (values.some(v=>Number(v.amount)!==Number(lowest.amount))?"Från ":"")+new Intl.NumberFormat("sv-SE",{style:"currency",currency:lowest.currencyCode,maximumFractionDigits:2}).format(Number(lowest.amount));
}
function knownDifference(row:Row){const known=row.values.filter((v):v is string=>!!v&&!/^(ej angivet|ej specificerat|okänt|saknas)$/i.test(v.trim()));return new Set(known.map(normalize)).size>1}
export default function FullComparison({categories,categoryHandle,selectedHandles,products}:{categories:Category[];categoryHandle:string;selectedHandles:string[];products:Compared[]}){
 const router=useRouter();const [pending,startTransition]=useTransition();const [onlyDifferences,setOnlyDifferences]=useState(false);
 const [stickyTop,setStickyTop]=useState<number|null>(null);
 const modelsRef=useRef<HTMLDivElement>(null),matrixRef=useRef<HTMLDivElement>(null),scrollRef=useRef<HTMLDivElement>(null),stickyScrollRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  let frame=0;
  const measure=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   const models=modelsRef.current,matrix=matrixRef.current;if(!models||!matrix)return;
   const header=document.querySelector<HTMLElement>(".pawlira-polished-header");
   const hRect=header?.getBoundingClientRect();
   const top=hRect&&header&&["sticky","fixed"].includes(getComputedStyle(header).position)?Math.max(0,hRect.bottom):0;
   const mRect=models.getBoundingClientRect(),xRect=matrix.getBoundingClientRect();
   setStickyTop(mRect.bottom<=top&&xRect.bottom>top+120?top:null);
   if(stickyScrollRef.current&&scrollRef.current)stickyScrollRef.current.scrollLeft=scrollRef.current.scrollLeft;
  })};
  window.addEventListener("scroll",measure,{passive:true});window.addEventListener("resize",measure);measure();
  return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",measure);window.removeEventListener("resize",measure)};
 },[selectedHandles,categoryHandle,onlyDifferences]);
 const category=categories.find(c=>c.handle===categoryHandle)!;
 const slots=selectedHandles.map(handle=>({handle,data:products.find(p=>p.handle===handle),summary:category.products.find(p=>p.handle===handle)}));
 const go=(handle:string,next:string[])=>{const params=new URLSearchParams({c:handle});next.forEach(p=>params.append("product",p));startTransition(()=>router.replace("/compare?"+params.toString(),{scroll:false}))};
 const optionNames=[...new Map(products.flatMap(p=>p.options.filter(o=>!isSupplierTechnicalOption(o.name)&&o.values.some(v=>valid(v)&&!isSupplierTechnicalOption(o.name,v))).map(o=>[canonicalKey(o.name),optionLabel(o.name)] as const))).entries()].filter(([key])=>!["pris","tillgänglighet"].includes(key));
 const optionKeys=new Set(optionNames.map(([key])=>key));
 const specs=[...new Map(products.flatMap(p=>p.specs.filter(s=>valid(s.value)).map(s=>[canonicalKey(s.label),optionLabel(s.label)] as const))).entries()].filter(([key])=>!optionKeys.has(key)&&!["pris","tillgänglighet"].includes(key));
 const specValue=(p:Compared|undefined,key:string)=>joinValues(p?.specs.filter(s=>canonicalKey(s.label)===key).map(s=>s.value)||[]);
 const optionValue=(p:Compared|undefined,key:string)=>joinValues(p?.options.filter(o=>canonicalKey(o.name)===key&&!isSupplierTechnicalOption(o.name)).flatMap(o=>o.values.filter(v=>valid(v)&&!isSupplierTechnicalOption(o.name,v)).map(customerOptionValue))||[])||specValue(p,key);
 const displayOptionLabel=(key:string,label:string)=>{
  if(key!=="färg")return label;
  const allValues=products.flatMap(p=>p.options.filter(o=>canonicalKey(o.name)===key).flatMap(o=>o.values.filter(valid).map(customerOptionValue)));
  if(!allValues.length)return label;
  const hasColors=allValues.some(v=>colorLabelPattern.test(v));
  const hasNonColors=allValues.some(v=>!colorLabelPattern.test(v));
  if(hasNonColors)return hasColors?"Utförande / Färg":"Utförande";
  return label;
 };
 const rows:Row[]=[{key:"price",label:"Pris",values:slots.map(s=>s.data?price(s.data):null)},{key:"availability",label:"Tillgänglighet",values:slots.map(s=>s.data?s.data.availableForSale?"Tillgänglig att beställa":"Ej tillgänglig att beställa":null)},...optionNames.map(([key,label])=>({key:"option-"+key,label:displayOptionLabel(key,label),values:slots.map(s=>optionValue(s.data,key))}))];
 const technical:Row[]=specs.map(([key,label])=>({key:"spec-"+key,label,values:slots.map(s=>specValue(s.data,key))}));
 const fields=[...new Map(products.flatMap(p=>p.fields.filter(f=>!["spec_json","faq"].includes(f.key))).map(f=>[f.key,f.title])).entries()];
 const details:Row[]=fields.filter(([_key,title])=>!optionKeys.has(canonicalKey(title))&&!specs.some(([k])=>k===canonicalKey(title))&&!["pris","tillgänglighet"].includes(canonicalKey(title))).filter(([key])=>key!=="spec"||slots.some(s=>s.data?.fields.some(f=>f.key==="spec")&&!s.data.specs.length)).map(([key,title])=>({key:"field-"+key,label:key==="included"?"Ingår i paketet":optionLabel(title),detail:true,values:slots.map(s=>key==="spec"&&s.data?.specs.length?null:[...new Set(s.data?.fields.filter(f=>f.key===key).map(f=>f.value.trim()).filter(valid)||[])].join("\n\n")||null)}));
 const extra=category.products.find(p=>!selectedHandles.includes(p.handle));
 const groups=[{title:"Översikt",rows,Icon:LuListChecks},{title:"Tekniska specifikationer",rows:technical,Icon:LuSlidersHorizontal},{title:"Produktdetaljer",rows:details,Icon:LuPackage}].map(g=>({...g,rows:onlyDifferences?g.rows.filter(knownDifference):g.rows})).filter(g=>g.rows.length);
 const gridStyle={ "--pc-columns":slots.length } as React.CSSProperties;
 return <section className="container pc-page">
  <div className="pc-intro"><h2>Hitta modellen som passar din katt</h2><p>Jämför upp till tre modeller sida vid sida. Se skillnader i pris, funktioner och tekniska specifikationer innan du bestämmer dig.</p><div className="pc-intro-steps"><span><LuLayers size={19}/> Välj kategori</span><span><LuGitCompare size={19}/> Välj modeller</span><span><LuListChecks size={19}/> Jämför detaljer</span></div></div>
  <h2>Välj kategori</h2>
  <div className="pc-categories">{categories.map(c=><button type="button" disabled={pending} key={c.handle} aria-pressed={c.handle===categoryHandle} onClick={()=>go(c.handle,c.products.slice(0,2).map(p=>p.handle))}><span className="pc-category-image">{c.image?.url?<Image src={c.image.url} alt="" fill sizes="100px" className="object-cover"/>:<LuBox size={24}/>}</span><span>{categoryTitle(c.title)}</span>{c.handle===categoryHandle&&<LuCheck className="pc-category-check" size={18}/>}</button>)}</div>
  <div className="pc-toolbar"><div><h2>Välj modeller</h2></div>{extra&&slots.length<3&&<button type="button" disabled={pending} className="btn btn-outline-primary rounded-full pc-add" onClick={()=>go(categoryHandle,[...selectedHandles,extra.handle])}><LuPlus size={18}/> Lägg till modell</button>}</div>
  <div className="pc-status" role="status" aria-live="polite">{pending?"Hämtar produktuppgifter…":slots.length+" modeller valda"}</div>
  {slots.length===3&&<p className="pc-mobile-hint">Svep i sidled för att se den tredje modellen, eller ta bort en modell.</p>}
  {stickyTop!==null&&<div className="pc-sticky-bar" style={{paddingTop:stickyTop+4}} aria-hidden="true"><div className="container"><div className="pc-sticky-scroll" ref={stickyScrollRef}><div className={"pc-sticky-grid"+(slots.length===3?" is-three":"")} style={gridStyle}>{slots.map(({handle,data,summary})=><div key={"sticky-"+handle} className="pc-sticky-cell"><strong>{shortTitle(data?.title||summary?.title||handle)}</strong><span>{data?price(data)||"":""}</span><Link href={productHref(handle)} tabIndex={-1}>Visa →</Link></div>)}</div></div></div></div>}
  <div className="pc-scroll" ref={scrollRef} onScroll={e=>{if(stickyScrollRef.current)stickyScrollRef.current.scrollLeft=e.currentTarget.scrollLeft}} aria-busy={pending} tabIndex={0} aria-label="Produktjämförelse">
   <div className="pc-matrix" ref={matrixRef} style={gridStyle}>
    <div className="pc-models pc-grid" ref={modelsRef}>{slots.map(({handle,data,summary},i)=>{const photo=data?.featuredImage||summary?.featuredImage;return <article className="pc-model" key={handle}>
      <div className="pc-model-select"><label><span className="sr-only">Välj modell {i+1}</span><select value={handle} disabled={pending} onChange={e=>go(categoryHandle,selectedHandles.map((p,n)=>n===i?e.target.value:p))}>{category.products.map(p=><option key={p.handle} value={p.handle} disabled={p.handle!==handle&&selectedHandles.includes(p.handle)}>{shortTitle(p.title)}</option>)}</select><LuChevronDown size={16} aria-hidden="true"/></label>{slots.length>2&&<button type="button" disabled={pending} aria-label={"Ta bort "+shortTitle(data?.title||summary?.title||handle)} onClick={()=>go(categoryHandle,selectedHandles.filter(p=>p!==handle))}><LuX size={18}/></button>}</div>
      <Link className="pc-product-image" href={productHref(handle)}>{photo?.url?<Image src={photo.url} alt={shortTitle(data?.title||summary?.title||handle)} fill sizes="(max-width:767px) 46vw, 350px" className="object-contain"/>:<LuBox size={32}/>}</Link>
      <div className="pc-model-copy"><h3>{shortTitle(data?.title||summary?.title||handle)}</h3><p>{data?price(data)||"Ej tillgängligt":"Ej tillgängligt"}</p><Link className="btn btn-primary rounded-full pc-product-link" href={productHref(handle)}>Visa produkt <LuArrowUpRight size={16}/></Link></div>
    </article>})}</div>
    <div className="pc-difference"><label><input type="checkbox" checked={onlyDifferences} onChange={e=>setOnlyDifferences(e.target.checked)}/> Visa endast skillnader</label></div>
    {groups.map(g=><section className="pc-group" key={g.title}><h2><span className="pc-group-icon"><g.Icon size={23} strokeWidth={1.6}/></span>{g.title}</h2><dl>{g.rows.map(row=><div className="pc-row" key={row.key}><dt className="sr-only">{row.label}</dt><dd className="pc-grid">{row.values.map((value,i)=><div key={slots[i].handle}><span className="sr-only">{shortTitle(slots[i].data?.title||slots[i].summary?.title||slots[i].handle)}: </span><span className="pc-cell-label" aria-hidden="true">{row.label}</span>{value?(row.detail?<FieldDetails value={value}/>:value):<span className="pc-missing">Ej angivet</span>}</div>)}</dd></div>)}</dl></section>)}
    {!groups.length&&<p className="pc-empty">Inga bekräftade skillnader i de tillgängliga uppgifterna. Visa alla uppgifter för att se hela jämförelsen.</p>}
   </div>
  </div>
 </section>;
}
