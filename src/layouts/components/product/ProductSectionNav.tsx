"use client";
import {useEffect,useState,useRef,useMemo,useSyncExternalStore,type MouseEvent} from "react";
import {createPortal} from "react-dom";
import {modelName} from "@/lib/utils/modelName";
type Item={id:string;label:string};
const subscribeNoop=()=>()=>{};
const getPortalSnapshot=()=>true;
const getPortalServerSnapshot=()=>false;
export default function ProductSectionNav({title,hasFaq,hasRelated}:{title:string;hasFaq:boolean;hasRelated:boolean}){
 const items=useMemo<Item[]>(()=>[
  {id:"pdp-oversikt",label:"Detaljer"},
  {id:"pdp-fordelar",label:"Funktioner"},
  {id:"produktinformation",label:"Specifikationer"},
  ...(hasFaq?[{id:"kundinformation",label:"Vanliga frågor"}]:[]),
  ...(hasRelated?[{id:"relaterade",label:"Relaterat"}]:[])
 ],[hasFaq,hasRelated]);
 const [active,setActive]=useState("pdp-oversikt");
 const [docked,setDocked]=useState(false);
 const portalReady=useSyncExternalStore(subscribeNoop,getPortalSnapshot,getPortalServerSnapshot);
 const nav=useRef<HTMLElement>(null);
 const short=modelName(title);
 useEffect(()=>{
  const ids=items.map(item=>item.id);
  let frame=0;
  const onScroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   let current="pdp-oversikt";
   for(const id of ids){const target=document.getElementById(id);if(target&&target.getBoundingClientRect().top<220)current=id;}
   setActive(current);
   const bar=nav.current;
   const buyArea=document.getElementById("kop");
   const footer=document.querySelector<HTMLElement>("footer.pawlira-footer");
   if(bar){
    const passedBuy=!buyArea||buyArea.getBoundingClientRect().bottom<0;
    const passedBar=bar.getBoundingClientRect().bottom<0;
    const beforeFooter=!footer||footer.getBoundingClientRect().top>window.innerHeight+32;
    setDocked(passedBuy&&passedBar&&beforeFooter);
   }
  })};
  onScroll();window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll)};
 },[items]);
 function jump(e:MouseEvent<HTMLAnchorElement>,id:string){
  const target=document.getElementById(id);if(!target)return;
  e.preventDefault();
  const header=document.querySelector<HTMLElement>("header.pawlira-polished-header");
  const offset=(header?.getBoundingClientRect().height||0)+24;
  window.scrollTo({top:window.scrollY+target.getBoundingClientRect().top-offset,behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
  history.replaceState(null,"","#"+id);setActive(id);
 }
 return <>
  <nav ref={nav} aria-label="Produktnavigation" className="pawlira-product-sticky-nav pawlira-pdp-experience-nav">
   <div className="pawlira-pdp-nav-inner">
    <div className="pawlira-pdp-nav-title" title={title}><strong>{title}</strong></div>
    <div className="pawlira-pdp-nav-links">{items.map(item=><a key={item.id} href={"#"+item.id} onClick={e=>jump(e,item.id)} aria-current={active===item.id?"location":undefined}>{item.label}</a>)}</div>
    <a className="pawlira-pdp-nav-buy" href="#kop" onClick={e=>jump(e,"kop")}>Handla nu</a>
   </div>
  </nav>
  {docked&&portalReady&&createPortal(<div className="pawlira-pdp-floating-dock" role="region" aria-label="Snabbnavigering för produkt">
   <div className="pawlira-pdp-floating-dock-inner">
    <span className="pawlira-pdp-floating-dock-title" title={title}>{short}</span>
    <div className="pawlira-pdp-floating-dock-links">{items.map(item=><a key={"dock-"+item.id} href={"#"+item.id} onClick={e=>jump(e,item.id)} aria-current={active===item.id?"location":undefined}>{item.label}</a>)}</div>
    <a className="pawlira-pdp-floating-dock-buy" href="#kop" onClick={e=>jump(e,"kop")}>Handla nu</a>
   </div>
  </div>,document.body)}
 </>;
}
