"use client";
import { useState, useRef, useEffect, type FormEvent } from "react";
import Link from "next/link";
import { assistantFaq, matchAssistantFaq } from "../lib/pawlira-assistant/faq";
import { FiX, FiArrowUp } from "react-icons/fi";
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
 {open&&<section aria-label="Pawlira Assistant" className="fixed bottom-[88px] left-3 right-3 flex h-[min(580px,calc(100dvh-120px))] flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white text-neutral-900 shadow-2xl sm:absolute sm:bottom-[72px] sm:left-auto sm:right-0 sm:w-[390px]">
  <header className="flex items-center justify-between bg-neutral-950 px-5 py-4 text-white"><div className="flex items-center gap-3"><span className="flex h-12 w-12 shrink-0 items-end justify-center overflow-hidden rounded-full bg-[#eae5dc]"><img src={mascot} alt="" width={48} height={48} className="h-full w-full object-contain"/></span><div><p className="font-semibold tracking-tight">Pawlira Assistant</p><p className="text-xs text-neutral-300">Din digitala shoppingassistent</p></div></div><button type="button" aria-label="Stäng chatten" onClick={()=>setOpen(false)} className="rounded-full p-2 hover:bg-white/15"><FiX size={21}/></button></header>
  <div role="log" aria-live="polite" className="flex-1 space-y-4 overflow-y-auto p-4 text-sm">
   <div className="flex items-center gap-3 rounded-2xl bg-[#f7f5f0] p-3"><img src={mascot} alt="" width={76} height={76} className="h-[76px] w-[76px] shrink-0 object-contain"/><p>Hej! Jag hjälper dig gärna att hitta rätt produkt eller svara på frågor om Pawlira.</p></div>
   {showTopics&&<div className="space-y-2"><p className="text-xs font-medium text-neutral-500">Vad behöver du hjälp med?</p>{category?<><button type="button" onClick={()=>setCategory(null)} className="text-xs underline">Alla ämnen</button><div className="flex flex-col items-start gap-2">{assistantFaq.filter(f=>f.category===category).map(f=><button type="button" key={f.question} onClick={()=>{setShowTopics(false);void send(f.question)}} className="rounded-xl border border-neutral-200 px-3 py-2 text-left hover:border-neutral-900">{f.question}</button>)}</div></>:<div className="flex flex-wrap gap-2">{categories.map(s=><button type="button" key={s} onClick={()=>setCategory(s)} className="rounded-full border border-neutral-200 px-3 py-2 text-left hover:border-neutral-900">{s}</button>)}</div>}</div>}
   {messages.map((m,i)=><div key={i} className={m.role==="user"?"ml-8":"mr-3"}>{m.role==="assistant"&&<div className="mb-1 flex items-center gap-2 text-[11px] font-medium text-neutral-500"><img src={mascot} alt="" width={24} height={24} className="h-6 w-6 rounded-full bg-[#eeeae2] object-contain"/>Pawlira Assistant</div>}<div className={"whitespace-pre-wrap break-words rounded-2xl p-3 "+(m.role==="user"?"bg-neutral-950 text-white":"bg-neutral-100")}>{m.content}</div>
   {m.links?.map(l=><Link key={l.href} href={l.href} className="mt-2 block rounded-xl border border-neutral-200 px-3 py-2 text-sm underline hover:border-neutral-900">{l.label}</Link>)}
   {m.products?.map(p=><Link key={p.handle} href={"/products/"+encodeURIComponent(p.handle)} className="mt-2 flex items-center gap-3 rounded-xl border border-neutral-200 p-2 hover:border-neutral-900">{p.image&&<img src={p.image} alt="" className="h-16 w-16 rounded-lg bg-neutral-50 object-contain"/>}<div className="min-w-0"><p className="text-sm font-medium">{p.title}</p><p className="text-xs">{p.price.amount!==p.maxPrice.amount?"Från ":""}{new Intl.NumberFormat("sv-SE",{style:"currency",currency:p.price.currencyCode,maximumFractionDigits:0}).format(Number(p.price.amount))}</p><span className="text-xs underline">Visa produkt</span></div></Link>)}</div>)}
   {!showTopics&&<button type="button" onClick={()=>{setCategory(null);setShowTopics(true)}} className="text-xs underline">Visa fler snabbfrågor</button>}
   {busy&&<p className="text-neutral-500">Söker efter svar…</p>}{error&&<p role="alert" className="rounded-xl bg-neutral-100 p-3">{error} <Link href="/contact" className="underline">Kundservice</Link></p>}<div ref={end}/>
  </div>
  <form onSubmit={submit} className="border-t border-neutral-200 p-3"><div className="flex items-center gap-2 rounded-full border border-neutral-300 p-1 pl-4"><input aria-label="Din fråga" value={input} onChange={e=>setInput(e.target.value)} maxLength={1000} placeholder="Skriv din fråga…" className="min-w-0 flex-1 border-0 bg-transparent text-sm outline-none focus:ring-0"/><button type="submit" disabled={busy||!input.trim()} aria-label="Skicka" className="rounded-full bg-neutral-950 p-3 text-white disabled:opacity-40"><FiArrowUp size={18}/></button></div><p className="mt-2 text-center text-[10px] text-neutral-500">AI kan göra misstag. Dela inga personuppgifter. <Link href="/contact" className="underline">Kundservice</Link></p></form>
 </section>}
 <button type="button" aria-label={open?"Stäng Pawlira Assistant":"Öppna Pawlira Assistant"} aria-expanded={open} onClick={()=>setOpen(!open)} className={"flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-neutral-200 shadow-xl transition hover:scale-105 "+(open?"bg-neutral-950 text-white":"bg-[#eeeae2]")}>{open?<FiX size={25}/>:<img src={mascot} alt="" width={56} height={56} className="h-full w-full object-contain"/>}</button>
 </div>;
}
