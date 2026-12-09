import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";

const quickLinks = [
  { title: "Alla produkter", detail: "Utforska kattlådor, foderautomater och vattenfontäner.", href: "/products" },
  { title: "Köpguide", detail: "Hitta rätt produktkategori och modell för din katt.", href: "/kopguide" },
  { title: "Jämför modeller", detail: "Se pris, funktioner och specifikationer sida vid sida.", href: "/compare" },
];

const NotFound = async () => {
  return (
    <>
      <SeoMeta title={"Sidan hittades inte"} />
      <section className="py-16 sm:py-24">
        <div className="container max-w-4xl">
          <div className="rounded-3xl border border-[#e8e4de] bg-[#faf8f3] px-6 py-12 text-center sm:px-12 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#77716a]">Felkod 404</p>
            <h1 className="mt-3 text-3xl font-medium tracking-tight text-[#171615] sm:text-5xl">
              Sidan kunde inte hittas
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#524e49]">
              Länken kan vara gammal eller så har sidan flyttats. Använd genvägarna nedan för att hitta rätt.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/" className="btn btn-primary rounded-full">
                Till startsidan
              </Link>
              <Link href="/products" className="btn btn-outline-primary rounded-full border-[#242222] text-[#242222]">
                Utforska sortimentet
              </Link>
            </div>
          </div>

          <div className="mt-8 pawlira-support-grid">
            {quickLinks.map((item) => (
              <Link key={item.href} href={item.href} className="pawlira-guide-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <span className="pawlira-text-link">
                  Gå vidare <LuArrowUpRight size={17} strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
