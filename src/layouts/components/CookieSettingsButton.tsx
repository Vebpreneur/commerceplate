"use client";
export default function CookieSettingsButton(){
 return <button type="button" className="cursor-pointer hover:underline" onClick={()=>window.dispatchEvent(new Event("pawlira:cookie-settings"))}>Cookieinställningar</button>;
}
