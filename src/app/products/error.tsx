"use client";
import Link from "next/link";
export default function CatalogError({reset}:{error:Error & {digest?:string};reset:()=>void}){
 return <section className="py-16 sm:py-24"><div className="container max-w-2xl"><div className="rounded-3xl border border-[#e6e1d8] bg-[#faf8f3] px-6 py-12 text-center sm:px-12 sm:py-16"><h1 className="!text-3xl sm:!text-4xl !font-medium !tracking-[-0.03em] text-[#171615] mb-3">Sortimentet kunde inte läsas in</h1><p className="text-base leading-relaxed text-[#524e49] max-w-md mx-auto mb-7">Ett tillfälligt fel uppstod vid hämtning av produkterna. Försök igen eller återvänd till startsidan.</p><div className="flex flex-wrap gap-3 justify-center"><button type="button" onClick={reset} className="btn btn-primary rounded-full cursor-pointer">Försök igen</button><Link href="/" className="btn btn-outline-primary rounded-full !border-[#242222] !text-[#242222]">Till startsidan</Link></div></div></div></section>;
}
