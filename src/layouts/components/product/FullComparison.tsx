"use client";
import {useState,useTransition} from "react";
import Link from "next/link";
import Image from "next/image";
import {useRouter} from "next/navigation";
import {LuArrowUpRight,LuBox,LuCheck,LuChevronDown,LuPlus,LuX} from "react-icons/lu";
import type {ProductField} from "@/lib/utils/productFields";
import type {Specification} from "@/lib/utils/productSpecifications";
import type {Product} from "@/lib/shopify/types";
import {modelName} from "@/lib/utils/modelName";
import FieldDetails from "./FieldDetails";

type ImageData={url:string;altText?:string}|null;
type Category={title:string;handle:string;image?:ImageData;products:{title:string;handle:string;featuredImage?:ImageData}[]};
type Compared=Pick<Product,"id"|"handle"|"title"|"description"|"availableForSale"|"options"|"priceRange"> & {featuredImage:ImageData;variants:{availableForSale:boolean;price:{amount:string;currencyCode:string}}[];fields:ProductField[];specs:Specification[]};
type Row={key:string;label:string;values:(string|null)[];detail?:boolean};
const labels:Record<string,string>={color:"Färg",colour:"Färg",färg:"Färg",size:"Storlek",storlek:"Storlek",material:"Material",style:"Utförande"};
const optionLabel=(name:string)=>labels[name.trim().toLowerCase()]||name;
const shortTitle=(title:string)=>modelName(title).match(/(?:CLEAN|FEED|FLOW)\s+\d+(?:\s+(?:Pro|Vision|Pure))?/i)?.[0]||modelName(title);
const categoryTitle=(title:string)=>/kattlå|kattla|litter/i.test(title)?"Kattlådor":title;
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
 const category=categories.find(c=>c.handle===categoryHandle)!;
 const slots=selectedHandles.map(handle=>({handle,data:products.find(p=>p.handle===handle),summary:category.products.find(p=>p.handle===handle)}));
 const go=(handle:string,next:string[])=>{const params=new URLSearchParams({c:handle});next.forEach(p=>params.append("product",p));startTransition(()=>router.replace("/compare?"+params.toString(),{scroll:false}))};
 const optionNames=[...new Set(products.flatMap(p=>p.options.filter(o=>o.values.some(v=>v!=="Default Title")).map(o=>optionLabel(o.name))))];
 const specs=[...new Map(products.flatMap(p=>p.specs).map(s=>[normalize(s.label),s.label])).entries()];
 const rows:Row[]=[{key:"price",label:"Pris",values:slots.map(s=>s.data?price(s.data):null)},{key:"availability",label:"Tillgänglighet",values:slots.map(s=>s.data?s.data.availableForSale?"Tillgänglig att beställa":"Ej tillgänglig att beställa":null)},...optionNames.map(name=>({key:"option-"+name,label:name,values:slots.map(s=>s.data?.options.find(o=>optionLabel(o.name)===name)?.values.filter(v=>v!=="Default Title").join(", ")||null)}))];
 const technical:Row[]=specs.map(([key,label])=>({key:"spec-"+key,label,values:slots.map(s=>s.data?.specs.find(v=>normalize(v.label)===key)?.value||null)}));
 const fields=[...new Map(products.flatMap(p=>p.fields.filter(f=>!["spec_json","faq"].includes(f.key))).map(f=>[f.key,f.title])).entries()];
 const details:Row[]=fields.filter(([key])=>key!=="spec"||slots.some(s=>s.data?.fields.some(f=>f.key==="spec")&&!s.data.specs.length)).map(([key,title])=>({key:"field-"+key,label:key==="included"?"Ingår i paketet":title,detail:true,values:slots.map(s=>key==="spec"&&s.data?.specs.length?null:s.data?.fields.filter(f=>f.key===key).map(f=>f.value).join("\n\n")||null)}));
 const extra=category.products.find(p=>!selectedHandles.includes(p.handle));
 const groups=[{title:"Översikt",rows},{title:"Tekniska specifikationer",rows:technical},{title:"Produktdetaljer",rows:details}].map(g=>({...g,rows:onlyDifferences?g.rows.filter(knownDifference):g.rows})).filter(g=>g.rows.length);
 const gridStyle={ "--pc-columns":slots.length } as React.CSSProperties;
 return <section className="container pc-page">
  <h2>Välj kategori</h2>
  <div className="pc-categories">{categories.map(c=><button type="button" disabled={pending} key={c.handle} aria-pressed={c.handle===categoryHandle} onClick={()=>go(c.handle,c.products.slice(0,2).map(p=>p.handle))}><span className="pc-category-image">{c.image?.url?<Image src={c.image.url} alt="" fill sizes="100px" className="object-cover"/>:<LuBox size={24}/>}</span><span>{categoryTitle(c.title)}</span>{c.handle===categoryHandle&&<LuCheck className="pc-category-check" size={18}/>}</button>)}</div>
  <div className="pc-toolbar"><div><h2>Välj modeller</h2><p>Jämför upp till tre modeller från samma kategori.</p></div>{extra&&slots.length<3&&<button type="button" disabled={pending} className="btn btn-outline-primary rounded-full pc-add" onClick={()=>go(categoryHandle,[...selectedHandles,extra.handle])}><LuPlus size={18}/> Lägg till modell</button>}</div>
  <div className="pc-status" role="status" aria-live="polite">{pending?"Hämtar produktuppgifter…":slots.length+" modeller valda"}</div>
  {slots.length===3&&<p className="pc-mobile-hint">Svep i sidled för att se den tredje modellen, eller ta bort en modell.</p>}
  <div className="pc-scroll" aria-busy={pending} tabIndex={0} aria-label="Produktjämförelse">
   <div className="pc-matrix" style={gridStyle}>
    <div className="pc-models pc-grid">{slots.map(({handle,data,summary},i)=>{const photo=data?.featuredImage||summary?.featuredImage;return <article className="pc-model" key={handle}>
      <div className="pc-model-select"><label><span className="sr-only">Välj modell {i+1}</span><select value={handle} disabled={pending} onChange={e=>go(categoryHandle,selectedHandles.map((p,n)=>n===i?e.target.value:p))}>{category.products.map(p=><option key={p.handle} value={p.handle} disabled={p.handle!==handle&&selectedHandles.includes(p.handle)}>{shortTitle(p.title)}</option>)}</select><LuChevronDown size={16} aria-hidden="true"/></label>{slots.length>2&&<button type="button" disabled={pending} aria-label={"Ta bort "+shortTitle(data?.title||summary?.title||handle)} onClick={()=>go(categoryHandle,selectedHandles.filter(p=>p!==handle))}><LuX size={18}/></button>}</div>
      <Link className="pc-product-image" href={productHref(handle)}>{photo?.url?<Image src={photo.url} alt={shortTitle(data?.title||summary?.title||handle)} fill sizes="(max-width:767px) 46vw, 350px" className="object-contain"/>:<LuBox size={32}/>}</Link>
      <div className="pc-model-copy"><h3>{shortTitle(data?.title||summary?.title||handle)}</h3><p>{data?price(data)||"Ej tillgängligt":"Ej tillgängligt"}</p><Link className="btn btn-primary rounded-full pc-product-link" href={productHref(handle)}>Visa produkt <LuArrowUpRight size={16}/></Link></div>
    </article>})}</div>
    <div className="pc-difference"><label><input type="checkbox" checked={onlyDifferences} onChange={e=>setOnlyDifferences(e.target.checked)}/> Visa endast skillnader</label></div>
    {groups.map(g=><section className="pc-group" key={g.title}><h2>{g.title}</h2><dl>{g.rows.map(row=><div className="pc-row" key={row.key}><dt>{row.label}</dt><dd className="pc-grid">{row.values.map((value,i)=><div key={slots[i].handle}><span className="sr-only">{shortTitle(slots[i].data?.title||slots[i].summary?.title||slots[i].handle)}: </span>{value?(row.detail?<FieldDetails value={value}/>:value):<span className="pc-missing">Ej angivet</span>}</div>)}</dd></div>)}</dl></section>)}
    {!groups.length&&<p className="pc-empty">Inga bekräftade skillnader i de tillgängliga uppgifterna. Visa alla uppgifter för att se hela jämförelsen.</p>}
   </div>
  </div>
  <p className="pc-note">”Ej angivet” betyder att uppgiften saknas i produktinformationen, inte att funktionen saknas. Kontrollera alltid den valda modellens specifikationer och användningsgränser innan köp.</p>
  <div className="pc-help"><div><h2>Behöver du hjälp att välja?</h2><p>Kontakta oss om du har frågor om vilken modell som passar din katt.</p></div><Link href="/contact" className="btn btn-primary rounded-full">Kontakta oss <LuArrowUpRight size={17}/></Link></div>
 </section>;
}
