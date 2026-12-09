import {LuTruck,LuRotateCcw,LuShieldCheck} from "react-icons/lu";
import Link from "next/link";
export default function PurchaseAssurance(){
 return <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-neutral-200 pt-5 text-neutral-800" style={{fontSize:"13px",lineHeight:"1.35"}}>
  <Link className="flex items-center justify-center gap-2 rounded-xl bg-[#faf8f3] px-3 py-2.5 text-center font-medium transition-colors hover:bg-[#f1ede4]" href="/shipping-policy"><LuTruck size={18} strokeWidth={1.6} className="shrink-0"/><span>Fri frakt inom EU</span></Link>
  <Link className="flex items-center justify-center gap-2 rounded-xl bg-[#faf8f3] px-3 py-2.5 text-center font-medium transition-colors hover:bg-[#f1ede4]" href="/refund-policy"><LuRotateCcw size={18} strokeWidth={1.6} className="shrink-0"/><span>30 dagars öppet köp</span></Link>
  <span className="flex items-center justify-center gap-2 rounded-xl bg-[#faf8f3] px-3 py-2.5 text-center font-medium"><LuShieldCheck size={18} strokeWidth={1.6} className="shrink-0"/><span>Trygg kassa</span></span>
 </div>;
}
