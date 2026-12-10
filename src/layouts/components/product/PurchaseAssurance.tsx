import Link from "next/link";
import {LuTruck,LuRotateCcw,LuShieldCheck,LuChevronRight} from "react-icons/lu";

const items=[
 {Icon:LuTruck,title:"Fri frakt inom EU",detail:"2–7 arbetsdagar",href:"/shipping-policy"},
 {Icon:LuRotateCcw,title:"30 dagars öppet köp",detail:"Retur & villkor",href:"/refund-policy"},
 {Icon:LuShieldCheck,title:"Trygg affär & support",detail:"Kundservice",href:"/contact"}
];

export default function PurchaseAssurance(){
 return (
  <div className="pawlira-buybox-assurance" aria-label="Köptrygghet och villkor">
   {items.map(({Icon,title,detail,href})=>(
    <Link key={href} href={href} className="pawlira-buybox-assurance-row">
     <span className="pawlira-buybox-assurance-icon" aria-hidden="true">
      <Icon size={16} strokeWidth={1.65}/>
     </span>
     <span className="pawlira-buybox-assurance-title">{title}</span>
     <span className="pawlira-buybox-assurance-detail">{detail}</span>
     <LuChevronRight size={15} strokeWidth={1.75} className="pawlira-buybox-assurance-arrow" aria-hidden="true"/>
    </Link>
   ))}
  </div>
 );
}
