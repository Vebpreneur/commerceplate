"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";

const key = "pawlira-analytics-consent-v1";

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved === "accepted" || saved === "rejected") setChoice(saved);
      else setOpen(true);
    } catch { setOpen(true); }
    setReady(true);
    const reopen = () => setOpen(true);
    window.addEventListener("pawlira:cookie-settings", reopen);
    return () => window.removeEventListener("pawlira:cookie-settings", reopen);
  }, []);

  function choose(value: "accepted" | "rejected") {
    try { localStorage.setItem(key, value); } catch {}
    if (value === "accepted") Object.assign(window, { "ga-disable-G-2WJPE3XFD8": false });
    if (value === "rejected" && choice === "accepted") {
      Object.assign(window, { "ga-disable-G-2WJPE3XFD8": true });
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.split("=")[0].trim();
        if (name === "_ga" || name.startsWith("_ga_")) {
          for (const domain of ["", "; domain=" + location.hostname, "; domain=.pawlira.se"]) {
            document.cookie = name + "=; Max-Age=0; path=/" + domain;
          }
        }
      }
      window.location.reload();
    }
    setChoice(value);
    setOpen(false);
  }

  if (!ready) return null;
  return (
    <>
      {choice === "accepted" && <GoogleAnalytics gaId="G-2WJPE3XFD8" />}
      {open ? (
        <section aria-label="Cookieinställningar" className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-lg rounded-2xl border border-neutral-200 bg-white p-5 text-neutral-900 shadow-xl">
          <h2 className="text-lg font-semibold">Dina cookieinställningar</h2>
          <p className="mt-2 text-sm">Vi använder nödvändig teknik för att butiken ska fungera. Med ditt godkännande använder vi också Google Analytics för att förstå hur webbplatsen används. Du kan ändra ditt val när som helst. <Link href="/cookiepolicy" className="underline">Läs vår cookiepolicy.</Link></p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("rejected")} className="flex-1 rounded-full border border-neutral-900 px-4 py-2 text-sm font-medium">Avvisa alla valfria</button>
            <button type="button" onClick={() => choose("accepted")} className="flex-1 rounded-full border border-neutral-900 bg-neutral-900 px-4 py-2 text-sm font-medium text-white">Acceptera alla</button>
          </div>
        </section>
      ) : null}
    </>
  );
}
