import {flowers,occasions} from './flowers';
export function recommendGifts(occasion:string,budget:number){
 if(!occasions.includes(occasion)||!Number.isFinite(budget)||budget<=0||budget>100000)return [];
 return flowers.filter(p=>(occasion==='All'||p.occasions.includes(occasion))&&p.price<=budget).sort((a,b)=>a.price-b.price).slice(0,3);
}
export function giftMessage(occasion:string,recipient:string){
 const name=recipient.trim().slice(0,60);
 const messages:Record<string,string>={'Birthday':'Wishing you a lovely birthday filled with little joys.','Romance':'A little reminder of how much you mean to me.','Thank you':'Thank you for everything you do.','Christmas':'Wishing you a warm and wonderful Christmas.','Just because':'Just a little something to brighten your day.'};
 return (name?'Dear '+name+',\n':'')+(messages[occasion]||'Sending you a little joy today.');
}
