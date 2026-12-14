"use client";
export default function CookieSettingsButton({className="cursor-pointer hover:underline",label="Cookieinställningar"}:{className?:string;label?:string}){
 return <button type="button" className={className} onClick={()=>window.dispatchEvent(new Event("pawlira:cookie-settings"))}>{label}</button>;
}
