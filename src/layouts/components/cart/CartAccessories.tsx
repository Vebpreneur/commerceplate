"use client";
import Image from "next/image";
import {useActionState} from "react";
import {LuPlus} from "react-icons/lu";
import {addSelectedItem} from "@/lib/utils/cartActions";
import type {AccessoryOffer} from "@/lib/shopify/accessories";
function Accessory({item}:{item:AccessoryOffer}){
 const [message,action,pending]=useActionState(addSelectedItem,null);
 return <form action={action} className="flex items-center gap-3 py-2.5"><input type="hidden" name="variantId" value={item.variantId}/>{item.image&&<div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#f5f2ea] p-1.5"><Image src={item.image} alt="" width={48} height={48} className="h-full w-full object-contain"/></div>}<div className="min-w-0 flex-1"><p className="m-0 text-[13px] font-medium leading-snug text-[#171615]">{item.title}</p><strong className="mt-0.5 block text-[13px] font-semibold tabular-nums text-[#171615]">{new Intl.NumberFormat("sv-SE",{style:"currency",currency:item.price.currencyCode}).format(Number(item.price.amount))}</strong>{message&&<p role="status" className="m-0 mt-1 text-xs text-[#625b53]">{message}</p>}</div><button type="submit" disabled={pending} aria-label={"Lägg till "+item.title} className="btn btn-outline-primary shrink-0 !min-h-[36px] !px-3.5 !text-xs"><LuPlus size={14} strokeWidth={1.75}/>{pending?"Lägger till":"Lägg till"}</button></form>
}
export default function CartAccessories({items}:{items:AccessoryOffer[]}){if(!items.length)return null;return <div className="rounded-2xl bg-[#faf8f3] px-4 py-3.5"><h3 className="!text-[13.5px] !font-semibold !tracking-[-0.01em] text-[#171615] m-0 mb-1.5">Komplettera din beställning</h3><div className="divide-y divide-[#e8e3da]">{items.map(item=><Accessory key={item.variantId} item={item}/>)}</div></div>}
