import {NextRequest,NextResponse} from "next/server";
import {randomUUID} from "node:crypto";
export const runtime="nodejs";
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean=(v:unknown,n:number)=>typeof v==="string"?v.trim().slice(0,n):"";
export async function POST(request:NextRequest){
 try{
 if(Number(request.headers.get("content-length")||0)>12000)return NextResponse.json({message:"Meddelandet är för långt."},{status:413});
 const d=await request.json();const name=clean(d.name,120),email=clean(d.email,254),order=clean(d.order,200),items=clean(d.items,2000);
 if(d.website||!name||!emailPattern.test(email)||!order||!items)return NextResponse.json({message:"Kontrollera alla uppgifter."},{status:400});
 const recipient=process.env.PAWLIRA_SUPPORT_EMAIL?.trim()||"",sender=process.env.PAWLIRA_CONTACT_FROM_EMAIL?.trim()||"",key=process.env.RESEND_API_KEY?.trim()||"";
 if(!emailPattern.test(recipient)||!emailPattern.test(sender)||!key)return NextResponse.json({message:"Formuläret är tillfälligt otillgängligt. Du kan fortfarande meddela ånger via info@pawlira.se."},{status:503});
 const reference=randomUUID(),received=new Date().toISOString();
 const details=["Ångermeddelande", "Referens: "+reference,"Mottaget (UTC): "+received,"Namn: "+name,"E-post: "+email,"Köp: "+order,"Varor: "+items].join("\n");
 async function send(to:string,subject:string,text:string,reply_to:string){return fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({from:sender,to:[to],subject,text,reply_to}),cache:"no-store"});}
 const inbox=await send(recipient,"Pawlira – Ångermeddelande",details,email);
 if(!inbox.ok)return NextResponse.json({message:"Meddelandet kunde inte tas emot. Försök igen eller meddela ånger via e-post."},{status:502});
 const ack=await send(email,"Pawlira – Mottagningsbekräftelse", "Vi har mottagit ditt ångermeddelande. Detta är din mottagningsbekräftelse.\n\n"+details+"\n\nKontakta info@pawlira.se för returinstruktioner.",recipient);
 if(!ack.ok)return NextResponse.json({message:"Ditt ångermeddelande har mottagits, men bekräftelsen kunde inte skickas. Spara referensen "+reference+" och kontakta info@pawlira.se."},{status:502});
 return NextResponse.json({ok:true,reference});
 }catch{return NextResponse.json({message:"Det gick inte att slutföra. Kontakta info@pawlira.se om du saknar bekräftelse."},{status:400});}
}