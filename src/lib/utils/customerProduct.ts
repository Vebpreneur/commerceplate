import type {ProductVariant} from "@/lib/shopify/types";

// Supplier fulfilment options are not customer-configurable product properties.
// Never match manufacturing origin, material, safety information or ordinary delivery terms.
const normalize=(name:string)=>name.trim().toLowerCase().replace(/[_-]+/g," ").replace(/\s+/g," ");
const logisticsNames=new Set(["ships from","ship from","shipping from","shipped from","dispatch from","dispatch country","shipping origin","shipping country","ship from country","warehouse","warehouse location","fulfillment warehouse","fulfilment warehouse","skickas från","skickas ifrån","levereras från","levereras ifrån","avsändningsland","avsändningsplats","lagerplats","lagerland","lager","frakt från","fraktursprung"]);
const technicalSupplierOptionNames=new Set(["voltage/plug type","voltage / plug type","plug type","power plug","plug","adapter","voltage","kontakt","stickkontakt","spänning"]);
const optionTranslations:Record<string,string>={vit:"Vit",vitt:"Vit",grå:"Grå",svart:"Svart",rosa:"Rosa",blå:"Blå",grön:"Grön",ljusgrå:"Ljusgrå",mörkgrå:"Mörkgrå",white:"Vit",black:"Svart",gray:"Grå",grey:"Grå",pink:"Rosa",blue:"Blå",green:"Grön","light gray":"Ljusgrå","light grey":"Ljusgrå","dark gray":"Mörkgrå","dark grey":"Mörkgrå","grey white":"Grå/vit","white brown":"Vit/brun","dark-grey white":"Mörkgrå/vit","only 18 rolls":"18 rullar avfallspåsar","cat litter box set":"Kattlådeset","8 extra filters pack":"8 reservfilter","basic style":"Basic","wifi version":"Wi-Fi","video version":"Kamera","with plastic bowl":"Plastskål","with stainless bowl":"Rostfri skål","stainless steel bowl":"Rostfri skål","4lstainlesssteelbowl":"4 L med rostfri skål","2l wifi white":"Wi-Fi – vit","2l wifi black":"Wi-Fi – svart","2l button white":"Knappstyrning – vit","2l button black":"Knappstyrning – svart"};
export function isFulfillmentOption(name:string){return logisticsNames.has(normalize(name))}
export function isSupplierTechnicalOption(name:string,value?:string){
 const n=normalize(name);
 if(technicalSupplierOptionNames.has(n))return true;
 if(value&&/^\d{2,3}v(?:-\d{2,3}v)?\s+eu\s+plug(?:\s+type\s+[a-z])?$/i.test(value.trim()))return true;
 return false;
}
export function customerOptionValue(value:string){
 const trimmed=value.trim();
 const key=trimmed.toLowerCase();
 if(optionTranslations[key])return optionTranslations[key];
 const stainless=trimmed.match(/^(\d+(?:[.,]\d+)?)\s*l\s*stainless\s*steel\s*bowl$/i);
 if(stainless)return `${stainless[1]} L med rostfri skål`;
 const plastic=trimmed.match(/^(\d+(?:[.,]\d+)?)\s*l\s*plastic\s*bowl$/i);
 if(plastic)return `${plastic[1]} L med plastskål`;
 const liters=trimmed.match(/^(\d+(?:[.,]\d+)?)\s*l$/i);
 if(liters)return `${liters[1]} L`;
 return trimmed===trimmed.toUpperCase()&&trimmed.length>1?trimmed.charAt(0).toUpperCase()+trimmed.slice(1).toLowerCase():trimmed;
}
export function customerOptionSummary(options:{name:string;value:string}[]){
 const seen=new Set<string>();
 const result:string[]=[];
 for(const option of customerOptions(options)){
  if(!option.value||option.value==="Default Title"||isSupplierTechnicalOption(option.name,option.value))continue;
  const label=customerOptionValue(option.value);
  const key=label.toLowerCase();
  if(label&&!seen.has(key)){seen.add(key);result.push(label);}
 }
 return result;
}
export function customerOptions<T extends {name:string}>(options:T[]){return options.filter(o=>!isFulfillmentOption(o.name))}
export function customerVariants(variants:ProductVariant[]){
 const groups=new Map<string,ProductVariant>();
 for(const variant of variants){
  const key=JSON.stringify(customerOptions(variant.selectedOptions).map(o=>[normalize(o.name),o.value]).sort((a,b)=>a[0].localeCompare(b[0])));
  const old=groups.get(key);
  if(!old||(!old.availableForSale&&variant.availableForSale))groups.set(key,variant);
 }
 return [...groups.values()];
}
function plain(html:string){return html.replace(/<[^>]*>/g," ").replace(/&nbsp;|&#160;/gi," ").replace(/\s+/g," ").trim()}
function fulfillmentLine(line:string){
 const value=plain(line).replace(/^[-•]\s*/,"");
 const label=value.match(/^([^:：]{2,50})\s*[:：]/)?.[1];
 if(label&&isFulfillmentOption(label))return true;
 return /^(?:ships?\s+from|shipped\s+from|shipping\s+from|dispatch(?:ed)?\s+from|skickas\s+(?:i)?från|levereras\s+(?:i)?från)\s+[^.!?]{1,70}[.]?$/i.test(value);
}
export function customerText(value:string){
 return value.split(/\r?\n/).filter(line=>!fulfillmentLine(line)).join("\n").replace(/\n{3,}/g,"\n\n").trim();
}
export function customerHtml(value:string){
 return value.replace(/<(p|li)(?:\s[^>]*)?>([\s\S]*?)<\/\1\s*>/gi,(block,_tag,inner)=>fulfillmentLine(inner)?"":block)
 .replace(/<tr(?:\s[^>]*)?>([\s\S]*?)<\/tr\s*>/gi,(block,inner)=>{
   const first=inner.match(/<t[dh](?:\s[^>]*)?>([\s\S]*?)<\/t[dh]\s*>/i)?.[1];
   return first&&isFulfillmentOption(plain(first).replace(/[:：]$/,""))?"":block;
 })
 .replace(/<(ul|ol)(?:\s[^>]*)?>\s*<\/\1\s*>/gi,"");
}
