"use client";
import Image from "next/image";
import {useSearchParams} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {LuChevronLeft as FiChevronLeft,LuChevronRight as FiChevronRight,LuMaximize2 as FiMaximize2,LuMinimize2 as FiMinimize2,LuImage as FiImage,LuX as FiX} from "react-icons/lu";
import type {ProductVariant} from "@/lib/shopify/types";
import {selectedProductVariant} from "@/lib/utils/productSelection";

export interface ImageItem {url:string;altText:string;width:number;height:number}
type Props={images:ImageItem[];variants?:ProductVariant[];title?:string};
const imageKey=(url:string)=>url.split("?")[0];
function GalleryView({images,title}:{images:ImageItem[];title:string}){
 const [index,setIndex]=useState(0),[failed,setFailed]=useState<string[]>([]),[expanded,setExpanded]=useState(false),[zoom,setZoom]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null),thumbs=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null),lastTrigger=useRef<HTMLButtonElement|null>(null);
 const touch=useRef<{x:number;y:number}|null>(null);
 const list=images.filter(p=>!failed.includes(p.url)),i=Math.min(index,Math.max(0,list.length-1)),current=list[i];
 const isExpanded=expanded&&!!current,isZoomed=isExpanded&&zoom;
 const move=(step:number)=>{if(list.length<2)return;setIndex((i+step+list.length)%list.length);setZoom(false)};
 useEffect(()=>{const el=dialog.current;if(!el)return;if(isExpanded&&!el.open)el.showModal();if(!isExpanded&&el.open)el.close();if(!isExpanded)return;const prev=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=prev}},[isExpanded]);
 useEffect(()=>{const el=thumbs.current?.children[i] as HTMLElement|undefined;if(!el||!thumbs.current)return;const holder=thumbs.current;const a=el.getBoundingClientRect(),b=holder.getBoundingClientRect();if(a.left<b.left||a.right>b.right||a.top<b.top||a.bottom>b.bottom){holder.scrollBy({left:a.left<b.left?a.left-b.left:a.right>b.right?a.right-b.right:0,top:a.top<b.top?a.top-b.top:a.bottom>b.bottom?a.bottom-b.bottom:0,behavior:"auto"})}},[i]);
 const keys=(e:React.KeyboardEvent)=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1)}};
 const close=()=>{setExpanded(false);setZoom(false)};
 const error=(url:string)=>setFailed(old=>old.includes(url)?old:[...old,url]);
 if(!current)return <div className="pawlira-gallery-missing"><FiImage size={38} strokeWidth={1.5}/><p>Produktbild saknas</p></div>;
 return <div className="pawlira-product-gallery pawlira-portrait-gallery" onKeyDown={keys}>
 <style>{`
.pawlira-gallery-frame:has(.pawlira-portrait-gallery){background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;overflow:visible!important;}
.pawlira-portrait-gallery{display:grid!important;grid-template-columns:minmax(0,1fr);gap:14px;padding:0!important;background:transparent!important;border:0!important;position:relative;}
.pawlira-portrait-gallery .pawlira-gallery-stage{position:relative!important;aspect-ratio:4/5!important;height:auto!important;min-height:0!important;width:100%!important;border-radius:22px!important;overflow:hidden!important;background:#fff;border:1px solid #e6e1d8;box-shadow:none!important;}
.pawlira-portrait-gallery .pawlira-gallery-photo{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;aspect-ratio:auto!important;}
.pawlira-portrait-gallery .pawlira-gallery-photo img{padding:clamp(12px,2vw,24px);}
.pawlira-portrait-gallery .pawlira-gallery-thumbs{display:flex!important;position:relative!important;inset:auto!important;gap:12px;overflow-x:auto!important;overflow-y:hidden!important;max-width:100%;width:100%!important;padding:3px!important;min-width:0;}
.pawlira-portrait-gallery .pawlira-gallery-thumbs>button{position:relative!important;flex:0 0 72px!important;aspect-ratio:4/5!important;width:72px!important;height:auto!important;min-height:0!important;border-radius:16px;overflow:hidden;background:white;border:1px solid #e6e1d8;opacity:.72;transition:opacity .2s ease,border-color .2s ease,box-shadow .2s ease;}
.pawlira-portrait-gallery .pawlira-gallery-thumbs>button img{padding:6px;}
.pawlira-portrait-gallery .pawlira-gallery-thumbs>button:is(:hover,:focus-visible,[aria-pressed=true]){opacity:1;border-color:#b9b1a5;}
.pawlira-portrait-gallery .pawlira-gallery-thumbs>button[aria-pressed=true]{border-color:#171615;box-shadow:0 0 0 1px #171615;}
@media(min-width:1024px){
.pawlira-portrait-gallery:has(.pawlira-gallery-thumbs){grid-template-columns:80px minmax(0,1fr);align-items:start;gap:16px;}
.pawlira-portrait-gallery .pawlira-gallery-stage{grid-column:2;grid-row:1;align-self:start;}
.pawlira-portrait-gallery:not(:has(.pawlira-gallery-thumbs)) .pawlira-gallery-stage{grid-column:1;}
.pawlira-portrait-gallery .pawlira-gallery-thumbs{grid-column:1;grid-row:1;align-self:stretch;flex-direction:column!important;overflow-x:hidden!important;overflow-y:auto!important;min-height:0!important;height:0!important;min-height:100%!important;scrollbar-width:none;}
.pawlira-portrait-gallery .pawlira-gallery-thumbs::-webkit-scrollbar{display:none;}
.pawlira-portrait-gallery .pawlira-gallery-thumbs{background:transparent!important;border:0!important;box-shadow:none!important;}
.pawlira-portrait-gallery .pawlira-gallery-thumbs>button{flex:0 0 auto!important;width:100%!important;aspect-ratio:4/5!important;}
}
@media(prefers-reduced-motion:reduce){.pawlira-portrait-gallery .pawlira-gallery-thumbs>button{transition:none}}
`}</style>
 <div className="pawlira-gallery-stage" onTouchStart={e=>{const t=e.changedTouches[0];touch.current={x:t.clientX,y:t.clientY}}} onTouchEnd={e=>{const start=touch.current,t=e.changedTouches[0];touch.current=null;if(start&&Math.abs(t.clientX-start.x)>55&&Math.abs(t.clientY-start.y)<45){if(e.cancelable)e.preventDefault();move(t.clientX<start.x?1:-1)}}}>
 <button ref={trigger} type="button" className="pawlira-gallery-photo" aria-label="Öppna produktbild i stort format" onClick={e=>{lastTrigger.current=e.currentTarget;setExpanded(true)}}>
 <Image key={current.url} src={current.url} alt={current.altText||title} fill sizes="(max-width: 1023px) 95vw, 720px" className="object-contain" onError={()=>error(current.url)} priority={i===0}/>
 </button>
 <span className="pawlira-gallery-counter" aria-live="polite">{i+1} / {list.length}</span>
 <button type="button" className="pawlira-gallery-expand" aria-label="Förstora bild" onClick={e=>{lastTrigger.current=e.currentTarget;setExpanded(true)}}><FiMaximize2 size={20} strokeWidth={1.5}/></button>
 {list.length>1&&<><button type="button" className="pawlira-gallery-arrow prev" aria-label="Föregående bild" onClick={()=>move(-1)}><FiChevronLeft size={25} strokeWidth={1.5}/></button><button type="button" className="pawlira-gallery-arrow next" aria-label="Nästa bild" onClick={()=>move(1)}><FiChevronRight size={25} strokeWidth={1.5}/></button></>}
 </div>
 {list.length>1&&<div ref={thumbs} className="pawlira-gallery-thumbs" aria-label="Produktbilder">{list.map((p,n)=><button type="button" key={p.url} aria-label={`Visa produktbild ${n+1}`} aria-pressed={i===n} onClick={()=>{setIndex(n);setZoom(false)}}><Image src={p.url} alt="" fill sizes="100px" className="object-contain" onError={()=>error(p.url)}/></button>)}</div>}
 <dialog ref={dialog} className="pawlira-gallery-dialog" aria-label="Förstorad produktbild" onClose={()=>{close();(lastTrigger.current||trigger.current)?.focus()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
 <div className="pawlira-lightbox">
 <div className="pawlira-lightbox-head"><div><p>{title}</p><span>Bild {i+1} av {list.length}</span></div><div className="flex items-center gap-2"><button type="button" aria-label={zoom?"Återställ zoom":"Zooma in"} aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?<FiMinimize2 size={22} strokeWidth={1.5}/>:<FiMaximize2 size={22} strokeWidth={1.5}/>}</button><button type="button" autoFocus aria-label="Stäng bildvisning" onClick={close}><FiX size={23} strokeWidth={1.5}/></button></div></div>
 {isExpanded&&<div className={"pawlira-lightbox-body "+(isZoomed?"is-zoomed":"")}><div className="pawlira-lightbox-image"><Image src={current.url} alt={current.altText||title} fill sizes="(max-width: 767px) 100vw, 1200px" className="object-contain" onError={()=>error(current.url)}/></div></div>}
 <div className="pawlira-lightbox-foot">{list.length>1&&<><button type="button" aria-label="Föregående bild" onClick={()=>move(-1)}><FiChevronLeft size={24} strokeWidth={1.5}/></button><div className="pawlira-lightbox-thumbs">{list.map((p,n)=><button key={p.url} type="button" aria-label={`Visa bild ${n+1}`} aria-pressed={i===n} onClick={()=>{setIndex(n);setZoom(false)}}><Image src={p.url} alt="" width={58} height={58} className="object-contain aspect-square"/></button>)}</div><button type="button" aria-label="Nästa bild" onClick={()=>move(1)}><FiChevronRight size={24} strokeWidth={1.5}/></button></>}</div>
 </div></dialog>
 </div>;
}
export default function ProductGallery({images,variants=[],title="Produktbild"}:Props){
 const params=useSearchParams();
 const variant=selectedProductVariant(variants,params);
 const variantImage=variant?.image;
 const color=params.get("color")||params.get("colour")||params.get("färg");
 const preferred=variantImage?.url?{url:variantImage.url,altText:variantImage.altText||title,width:variantImage.width||800,height:variantImage.height||800}:color?images.find(p=>p.altText?.toLowerCase()===color.toLowerCase()):undefined;
 const unique=Array.from(new Map(images.filter(p=>p.url).map(p=>[imageKey(p.url),p])).values());
 const ordered=preferred?[preferred,...unique.filter(p=>imageKey(p.url)!==imageKey(preferred.url))]:unique;
 return <GalleryView key={preferred?.url||"default"} images={ordered} title={title}/>;
}
