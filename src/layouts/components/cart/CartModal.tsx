"use client";
import {DEFAULT_OPTION} from "@/lib/constants";
import {customerOptions,customerOptionSummary} from "@/lib/utils/customerProduct";
import type {Cart} from "@/lib/shopify/types";
import {createUrl} from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {LuShoppingBag as BsBag,LuTruck,LuCheck} from "react-icons/lu";
import CartAccessories from "./CartAccessories";
import type {AccessoryOffer} from "@/lib/shopify/accessories";
import Price from "../Price";
import CloseCart from "./CloseCart";
import OpenCart from "./OpenCart";
import Logo from "@/components/Logo";
import {DeleteItemButton} from "./DeleteItemButton";
import {EditItemQuantityButton} from "./EditItemQuantityButton";

export default function CartModal({cart,accessories=[]}:{cart:Cart|undefined;accessories?:AccessoryOffer[]}){
 const [isOpen,setOpen]=useState(false);
 const lines=cart?.lines.filter(item=>item.quantity>0)??[];
 const quantity=lines.reduce((sum,item)=>sum+item.quantity,0);
 const quantityRef=useRef(quantity);
 const dialog=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const close=()=>setOpen(false);
 useEffect(()=>{if(quantity>quantityRef.current)setOpen(true);quantityRef.current=quantity;},[quantity]);
 useEffect(()=>{
  const el=dialog.current;
  if(!el)return;
  if(isOpen&&!el.open)el.showModal();
  if(!isOpen&&el.open)el.close();
  if(!isOpen)return;
  const before=document.body.style.overflow;document.body.style.overflow="hidden";
  return()=>{document.body.style.overflow=before;};
 },[isOpen]);
 return <>
  <button ref={trigger} type="button" aria-label={`Öppna varukorg, ${quantity} ${quantity===1?"produkt":"produkter"}`} aria-haspopup="dialog" aria-expanded={isOpen} onClick={()=>setOpen(true)} className="cursor-pointer p-1 caat-cart-trigger"><OpenCart quantity={quantity}/><span className="caat-cart-label">Varukorg</span></button>
  <dialog ref={dialog} aria-labelledby="cart-heading" className="pawlira-cart-dialog" onClose={()=>{close();trigger.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
   <section className="flex flex-col h-full bg-white text-[#171615]" onClick={e=>e.stopPropagation()}>
    <div className="border-b border-[#e8e3da] bg-white px-6 py-5 flex justify-between items-center gap-4"><div className="min-w-0"><Logo variant="black" width={118} onClick={close} className="mb-2.5"/><div className="flex items-baseline gap-2.5"><h2 id="cart-heading" className="!text-[22px] !font-medium !leading-[1.2] !tracking-[-0.03em] text-[#171615] m-0">Din varukorg</h2><span className="text-[13px] font-normal text-[#6a645c]">{quantity} {quantity===1?"produkt":"produkter"}</span></div></div><button type="button" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e4dfd6] bg-white cursor-pointer transition-colors hover:border-[#171615]" onClick={close} aria-label="Stäng varukorg" autoFocus><CloseCart/></button></div>
    <div className="border-b border-[#e8e3da] bg-[#faf8f3] px-6 py-3"><div className="flex items-center gap-2.5 text-[13px] font-medium text-[#242222]"><LuTruck size={17} strokeWidth={1.65} className="shrink-0 text-[#171615]"/><span className="flex-1">{quantity>0?"Din beställning har fri standardfrakt inom EU":"Alltid fri standardfrakt inom EU"}</span><span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#171615] text-white"><LuCheck size={11} strokeWidth={2.5}/></span></div></div>
    {!cart||quantity===0 ? <div className="flex-1 flex flex-col items-center justify-center gap-4 px-8 text-center bg-white"><div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#faf8f3] text-[#242222]"><BsBag size={32} strokeWidth={1.4}/></div><h3 className="!text-[20px] !font-medium !tracking-[-0.025em] text-[#171615] m-0">Din varukorg är tom</h3><p className="text-sm leading-relaxed text-[#5c5750] max-w-[26ch] m-0">Upptäck genomtänkt teknik för en enklare vardag med katt.</p><Link onClick={close} href="/products" className="btn btn-primary rounded-full w-full max-w-[250px] py-3.5 mt-2">Utforska sortimentet</Link></div>:
    <><ul className="flex-1 min-h-0 overflow-y-auto bg-white px-6 divide-y divide-[#ece8e1]">
     {lines.map(item=>{
      const visibleOptions=customerOptions(item.merchandise.selectedOptions).filter(o=>o.value!==DEFAULT_OPTION);const optionLabels=customerOptionSummary(item.merchandise.selectedOptions);const params=new URLSearchParams();visibleOptions.forEach(({name,value})=>{if(value!==DEFAULT_OPTION)params.set(name.toLowerCase(),value);});
      const url=createUrl(`/products/${item.merchandise.product.handle}`,params);
      const image=item.merchandise.image||item.merchandise.product.featuredImage;
      return <li key={item.id} className="py-5 flex gap-4">
       <Link href={url} onClick={close} className="shrink-0 w-[92px] h-[92px] rounded-xl bg-[#f5f2ea] p-2 overflow-hidden transition-colors hover:bg-[#eee9de]">{image?.url?<Image src={image.url} alt={item.merchandise.product.title} width={92} height={92} className="w-full h-full object-contain"/>:<div className="h-full flex items-center justify-center text-xs text-[#625b53]">Bild saknas</div>}</Link>
       <div className="flex-1 min-w-0 flex flex-col"><div className="flex justify-between items-start gap-2.5"><Link href={url} onClick={close} className="font-semibold text-[14.5px] tracking-[-0.015em] text-[#171615] leading-snug hover:underline">{item.merchandise.product.title}</Link><DeleteItemButton item={item}/></div>{optionLabels.length>0&&<p className="text-xs text-[#625b53] mt-1 m-0">{optionLabels.join(" · ")}</p>}
       <div className="mt-3 flex items-center justify-between gap-3"><div className="inline-flex items-center rounded-full border border-[#dfd9ce] bg-white"><EditItemQuantityButton item={item} type="minus"/><span className="text-[13px] font-medium px-2.5 tabular-nums text-[#171615]" aria-label="Antal">{item.quantity}</span><EditItemQuantityButton item={item} type="plus"/></div><Price amount={item.cost.totalAmount.amount} currencyCode={item.cost.totalAmount.currencyCode} className="font-semibold text-[15px] tracking-tight text-[#171615] tabular-nums m-0"/></div></div>
      </li>;
     })}
    {accessories.some(a=>!lines.some(l=>l.merchandise.product.handle===a.handle))&&<li className="list-none py-4"><CartAccessories items={accessories.filter(a=>!lines.some(l=>l.merchandise.product.handle===a.handle))}/></li>}</ul><div className="border-t border-[#e6e1d8] bg-[#faf8f3] px-6 py-5 space-y-3.5">
     <div className="space-y-2">
      <div className="flex justify-between items-center text-sm text-[#4a4641]"><span>Delsumma</span><Price amount={cart.cost.subtotalAmount.amount} currencyCode={cart.cost.subtotalAmount.currencyCode} className="font-medium text-[#171615] tabular-nums m-0"/></div>
      <div className="flex justify-between items-center text-sm text-[#4a4641]"><span>Frakt</span><span className="font-medium text-[#171615]">Fri inom EU</span></div>
     </div>
     <div className="flex justify-between items-baseline text-[17px] font-semibold border-t border-[#e2dcd2] pt-3.5 text-[#171615]"><span>Beräknat totalbelopp</span><Price amount={cart.cost.totalAmount.amount} currencyCode={cart.cost.totalAmount.currencyCode} className="tabular-nums m-0"/></div>
     <p className="text-[11.5px] leading-relaxed text-[#625b53] m-0">Slutligt belopp, leverans och betalningsalternativ visas i kassan.</p>
     <a href={cart.checkoutUrl} className="btn btn-primary rounded-full w-full py-4 text-[15px] font-semibold">Till kassan</a>
     <button type="button" onClick={close} className="pawlira-text-link w-full cursor-pointer justify-center text-[13.5px]">Fortsätt handla</button>
    </div></>}
   </section>
  </dialog>
 </>;
}
