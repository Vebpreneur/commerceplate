"use client";
import MerchandiseCard from "@/components/product/MerchandiseCard";
import Link from "next/link";
import {LuSearch,LuArrowUpRight} from "react-icons/lu";
import {useCatalogProducts,type CatalogData} from "@/hooks/useCatalogProducts";
export default function ProductCardView({searchParams,initialData}:{searchParams:Record<string,string|string[]|undefined>;initialData:CatalogData}){
 const {products,endCursor,hasNextPage,isLoadingMore,error,fetchDataWithNewCursor}=useCatalogProducts(searchParams,initialData);
 const sale=searchParams.sale==="1";
 return <div>
 {products.length===0&&!hasNextPage?<div className="rounded-3xl border border-[#e6e1d8] bg-white px-6 py-14 text-center flex flex-col items-center gap-3.5"><span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#faf8f3] text-[#242222]"><LuSearch size={24} strokeWidth={1.5}/></span><h2 className="!text-2xl !font-medium !tracking-[-0.03em] text-[#171615] m-0">{sale?"Inga aktuella kampanjprodukter":"Inga produkter hittades"}</h2><p className="text-[15px] leading-relaxed text-[#5c5750] max-w-md m-0">{sale?"Just nu har vi inga nedsatta kampanjmodeller i den här vyn. Utforska hela vårt ordinarie sortiment under tiden.":"Prova ett annat sökord eller visa alla kategorier i sortimentet."}</p><Link href="/products" className="btn btn-primary rounded-full mt-2">Visa alla produkter <LuArrowUpRight size={17} strokeWidth={1.6}/></Link></div>:<div className="pawlira-merch-grid pawlira-catalog-grid">{products.map(p=><MerchandiseCard key={p.id} product={p} catalog/>)}</div>}
 {error&&<p role="alert" className="text-base text-[#8e251d] text-center mt-4">Det gick inte att läsa in fler produkter. Försök igen.</p>}
 {hasNextPage&&<div className="flex justify-center py-9"><button type="button" className="btn btn-primary rounded-full cursor-pointer" disabled={isLoadingMore} onClick={()=>fetchDataWithNewCursor(endCursor)}>{isLoadingMore?"Laddar…":"Visa fler produkter"}</button></div>}
 </div>;
}
