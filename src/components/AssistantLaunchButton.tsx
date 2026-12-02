"use client";
export default function AssistantLaunchButton() {
 return <button type="button" onClick={()=>window.dispatchEvent(new Event("pawlira:assistant-open"))} className="shrink-0 rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700">Öppna assistenten</button>;
}
