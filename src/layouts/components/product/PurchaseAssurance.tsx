import {LuTruck,LuRotateCcw,LuShieldCheck} from "react-icons/lu";
export default function PurchaseAssurance(){
 return <ul className="mt-5 flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-2 border-t border-neutral-200 pt-4 text-[13px] font-medium text-neutral-700 list-none m-0 p-0" aria-label="Köptrygghet">
  <li className="inline-flex items-center gap-1.5 whitespace-nowrap"><LuTruck size={15} strokeWidth={1.75} className="shrink-0 text-[#242222]" aria-hidden="true"/><span>Fri frakt inom EU</span></li>
  <li className="inline-flex items-center gap-1.5 whitespace-nowrap"><LuRotateCcw size={15} strokeWidth={1.75} className="shrink-0 text-[#242222]" aria-hidden="true"/><span>30 dagars öppet köp</span></li>
  <li className="inline-flex items-center gap-1.5 whitespace-nowrap"><LuShieldCheck size={15} strokeWidth={1.75} className="shrink-0 text-[#242222]" aria-hidden="true"/><span>Trygg betalning</span></li>
 </ul>;
}
