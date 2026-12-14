"use client";
import { useState, useRef, useEffect, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { assistantFaq, matchAssistantFaq } from "../lib/pawlira-assistant/faq";
import { LuX, LuArrowUp } from "react-icons/lu";
type Product = {handle:string;title:string;image:string|null;price:{amount:string;currencyCode:string};maxPrice:{amount:string;currencyCode:string};available:boolean};
type Message = {role:"user"|"assistant";content:string;products?:Product[];links?:{label:string;href:string}[]};
const mascot = "/images/Pawlira-mascot.png";
const categories = [...new Set(assistantFaq.map(f=>f.category))];
export default function PawliraAssistant() {
 const [open,setOpen]=useState(false),[input,setInput]=useState(""),[messages,setMessages]=useState<Message[]>([]),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const [category,setCategory]=useState<string|null>(null);
 const [showTopics,setShowTopics]=useState(true);
 const end=useRef<HTMLDivElement>(null);
 const pending=useRef(false);
 useEffect(()=>{const show=()=>setOpen(true);window.addEventListener("pawlira:assistant-open",show);return()=>window.removeEventListener("pawlira:assistant-open",show)},[]);
 useEffect(()=>{if(open)end.current?.scrollIntoView({block:"nearest"});},[messages,busy,open]);
 useEffect(()=>{if(!open)return;const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[open]);
 async function send(value:string){
  const question=value.trim();if(!question||pending.current)return;
  pending.current=true;setBusy(true);setError("");setInput("");
  const next:Message[]=[...messages,{role:"user",content:question}];setMessages(next);
  const faq=matchAssistantFaq(question);
  if(faq){setMessages([...next,{role:"assistant",content:faq.answer,links:faq.links}]);pending.current=false;setBusy(false);return;}
  try{
   const res=await fetch("/api/pawlira-assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:next.slice(-9).map(({role,content})=>({role,content:content.slice(0,1000)}))})});
   const data=await res.json();
   if(!res.ok)throw new Error(data.message||"Något gick fel.");
   setMessages([...next,{role:"assistant",content:data.answer,products:data.products,links:data.links}]);
  }catch(e){setError(e instanceof Error?e.message:"Något gick fel.");}
  finally{pending.current=false;setBusy(false);}
 }
 function submit(e:FormEvent){e.preventDefault();void send(input)}
 return <div className="fixed bottom-5 right-5 z-[60] sm:bottom-7 sm:right-7">
 {open&&<section aria-label="Pawlira Assistant" className="fixed bottom-[88px] left-3 right-3 flex h-[min(580px,calc(100dvh-120px))] flex-col overflow-hidden rounded-[22px] border border-[#e6e1d8] bg-white text-[#171615] shadow-[0_18px_48px_rgba(23,22,21,0.14)] sm:absolute sm:bottom-[72px] sm:left-auto sm:right-0 sm:w-[392px]">
  <header className="flex items-center justify-between bg-[#171615] px-5 py-4 text-white"><div className="flex items-center gap-3"><span className="flex h-11 w-11 shrink-0 items-end justify-center overflow-hidden rounded-full bg-[#eae5dc]"><Image src={mascot} alt="" width={44} height={44} className="h-full w-full object-contain"/></span><div><p className="font-semibold tracking-tight text-[#f5f4f1] m-0">Pawlira Assistant</p><p className="text-xs text-[#c9c5be] m-0">Din digitala shoppingassistent</p></div></div><button type="button" aria-label="Stäng chatten" onClick={()=>setOpen(false)} className="rounded-full p-2 cursor-pointer transition-colors hover:bg-white/15"><LuX size={20}/></button></header>
  <div role="log" aria-live="polite" className="flex-1 space-y-4 overflow-y-auto p-4 text-sm">
   <div className="flex items-center gap-3 rounded-2xl border border-[#ece7de] bg-[#faf8f3] p-3"><Image src={mascot} alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 object-contain"/><p className="m-0 leading-relaxed text-[#242222]">Hej! Jag hjälper dig gärna att hitta rätt produkt eller svara på frågor om Pawlira.</p></div>
   {showTopics&&<div className="space-y-2"><p className="text-xs font-medium text-[#625b53] m-0">Vad behöver du hjälp med?</p>{category?<><button type="button" onClick={()=>setCategory(null)} className="text-xs underline cursor-pointer text-[#171615]">Alla ämnen</button><div className="flex flex-col items-start gap-2">{assistantFaq.filter(f=>f.category===category).map(f=><button type="button" key={f.question} onClick={()=>{setShowTopics(false);void send(f.question)}} className="rounded-xl border border-[#e6e1d8] bg-white px-3.5 py-2 text-left cursor-pointer transition-colors hover:border-[#171615]">{f.question}</button>)}</div></>:<div className="flex flex-wrap gap-2">{categories.map(s=><button type="button" key={s} onClick={()=>setCategory(s)} className="rounded-full border border-[#dfd9ce] bg-white px-3.5 py-2 text-left cursor-pointer transition-colors hover:border-[#171615]">{s}</button>)}</div>}</div>}
   {messages.map((m,i)=><div key={i} className={m.role==="user"?"ml-8":"mr-3"}>{m.role==="assistant"&&<div className="mb-1 flex items-center gap-2 text-[11px] font-medium text-[#625b53]"><Image src={mascot} alt="" width={24} height={24} className="h-6 w-6 rounded-full bg-[#eeeae2] object-contain"/>Pawlira Assistant</div>}<div className={"whitespace-pre-wrap break-words rounded-2xl p-3 "+(m.role==="user"?"bg-[#171615] text-white":"bg-[#faf8f3] border border-[#ece7de] text-[#171615]")}>{m.content}</div>
   {m.links?.map(l=><Link key={l.href} href={l.href} className="mt-2 block rounded-xl border border-[#e6e1d8] bg-white px-3.5 py-2 text-sm underline transition-colors hover:border-[#171615]">{l.label}</Link>)}
   {m.products?.map(p=><Link key={p.handle} href={"/products/"+encodeURIComponent(p.handle)} className="mt-2 flex items-center gap-3 rounded-xl border border-[#e6e1d8] bg-white p-2.5 transition-colors hover:border-[#171615]">{p.image&&<span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#f5f2ea] p-1"><Image src={p.image} alt="" width={60} height={60} className="h-full w-full object-contain"/></span>}<div className="min-w-0"><p className="text-sm font-semibold text-[#171615] m-0">{p.title}</p><p className="text-xs text-[#4a4641] mt-0.5 m-0">{p.price.amount!==p.maxPrice.amount?"Från ":""}{new Intl.NumberFormat("sv-SE",{style:"currency",currency:p.price.currencyCode,maximumFractionDigits:0}).format(Number(p.price.amount))}</p><span className="text-xs underline text-[#171615]">Visa produkt</span></div></Link>)}</div>)}
   {!showTopics&&<button type="button" onClick={()=>{setCategory(null);setShowTopics(true)}} className="text-xs underline cursor-pointer text-[#171615]">Visa fler snabbfrågor</button>}
   {busy&&<p className="text-[#625b53] m-0">Söker efter svar…</p>}{error&&<p role="alert" className="rounded-xl bg-[#faf8f3] border border-[#e6e1d8] p-3 m-0">{error} <Link href="/contact" className="underline">Kundservice</Link></p>}<div ref={end}/>
  </div>
  <form onSubmit={submit} className="border-t border-[#e8e3da] bg-[#faf8f3] p-3"><div className="flex items-center gap-2 rounded-full border border-[#dfd9ce] bg-white p-1 pl-4"><input aria-label="Din fråga" value={input} onChange={e=>setInput(e.target.value)} maxLength={1000} placeholder="Skriv din fråga…" className="min-w-0 flex-1 border-0 bg-transparent text-sm text-[#171615] outline-none focus:ring-0"/><button type="submit" disabled={busy||!input.trim()} aria-label="Skicka" className="rounded-full bg-[#171615] p-2.5 text-white cursor-pointer disabled:opacity-40"><LuArrowUp size={18}/></button></div><p className="mt-2 text-center text-[10.5px] text-[#625b53] m-0">AI kan göra misstag. Dela inga personuppgifter. <Link href="/contact" className="underline text-[#171615]">Kundservice</Link></p></form>
 </section>}
 <button type="button" aria-label={open?"Stäng Pawlira Assistant":"Öppna Pawlira Assistant"} aria-expanded={open} onClick={()=>setOpen(!open)} className={"flex h-13 w-13 items-center justify-center overflow-hidden rounded-full border border-[#dfd9ce] shadow-[0_8px_24px_rgba(23,22,21,0.14)] cursor-pointer transition-colors "+(open?"bg-[#171615] border-[#171615] text-white":"bg-[#f3efe6] hover:border-[#171615]")}>{open?<LuX size={22}/>:<Image src={mascot} alt="" width={52} height={52} className="h-full w-full object-contain"/>}</button>
 </div>;
}
