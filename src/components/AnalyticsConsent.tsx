"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";

const key = "pawlira-analytics-consent-v1";
const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("pawlira:consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("pawlira:consent-change", callback);
  };
};
const getClientSnapshot = (): "accepted" | "rejected" | "unset" => {
  try {
    const saved = localStorage.getItem(key);
    if (saved === "accepted" || saved === "rejected") return saved;
  } catch {}
  return "unset";
};
const getServerSnapshot = (): "accepted" | "rejected" | "unset" | "pending" => "pending";

export default function AnalyticsConsent() {
  const stored = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [manualOpen, setManualOpen] = useState(false);

  useEffect(() => {
    const reopen = () => setManualOpen(true);
    window.addEventListener("pawlira:cookie-settings", reopen);
    return () => window.removeEventListener("pawlira:cookie-settings", reopen);
  }, []);

  function choose(value: "accepted" | "rejected") {
    try { localStorage.setItem(key, value); } catch {}
    if (value === "accepted") Object.assign(window, { "ga-disable-G-2WJPE3XFD8": false });
    if (value === "rejected" && stored === "accepted") {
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
    setManualOpen(false);
    window.dispatchEvent(new Event("pawlira:consent-change"));
  }

  if (stored === "pending") return null;
  const open = manualOpen || stored === "unset";
  return (
    <>
      {stored === "accepted" && <GoogleAnalytics gaId="G-2WJPE3XFD8" />}
      {open ? (
        <section aria-label="Cookieinställningar" className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-lg rounded-2xl border border-[#e8e4de] bg-white p-5 text-neutral-900 shadow-xl">
          <h2 className="text-lg font-semibold">Dina cookieinställningar</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">Vi använder nödvändig teknik för att butiken ska fungera. Med ditt godkännande använder vi också Google Analytics för att förstå hur webbplatsen används. Du kan ändra ditt val när som helst. <Link href="/cookiepolicy" className="underline text-neutral-900">Läs vår cookiepolicy.</Link></p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("rejected")} className="flex-1 cursor-pointer rounded-full border border-neutral-900 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-neutral-100">Avvisa alla valfria</button>
            <button type="button" onClick={() => choose("accepted")} className="flex-1 cursor-pointer rounded-full border border-neutral-900 bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800">Acceptera alla</button>
          </div>
        </section>
      ) : null}
    </>
  );
}
