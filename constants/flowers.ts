export type Flower = { id: string; name: string; price: number; occasions: string[]; colors: string[]; description: string; tone: string };
export const occasions = ['All', 'Birthday', 'Romance', 'Thank you', 'Just because', 'Christmas'];
export const flowers: Flower[] = [
 {id:'rose',name:'Rose Whisper',price:39,occasions:['Birthday','Romance'],colors:['#C86F83','#E8A3AF','#F5C6CB'],tone:'#F5E4E5',description:'Soft rose-inspired blooms wrapped with care. A thoughtful gesture for someone special.'},
 {id:'sun',name:'Golden Hour',price:35,occasions:['Birthday','Thank you'],colors:['#DAA34F','#F2C86C','#FFE1A0'],tone:'#F8EED7',description:'Warm golden blooms to brighten an ordinary day and celebrate a little happiness.'},
 {id:'lily',name:'Quiet Morning',price:45,occasions:['Thank you','Just because'],colors:['#FFF8E9','#E0DFBD','#F7E2C6'],tone:'#E8EEE0',description:'Gentle ivory flowers and fresh foliage, inspired by the stillness of a garden at dawn.'},
 {id:'violet',name:'Lavender Letter',price:42,occasions:['Romance','Just because'],colors:['#A58AC1','#C2AED9','#E9C6DD'],tone:'#EEE7F4',description:'Lilac and dusty pink blooms, like a handwritten note to someone you love.'},
 {id:'peony',name:'Pink Promise',price:49,occasions:['Birthday','Romance'],colors:['#D77D9C','#F3ABCA','#FBE0E8'],tone:'#F5E5ED',description:'A romantic arrangement inspired by lush pink peonies.'},
 {id:'blue',name:'Blue Daydream',price:46,occasions:['Thank you','Just because'],colors:['#85A9C7','#B0CDE2','#E1EAF4'],tone:'#E6EFF4',description:'A delicate blue and ivory arrangement for quiet, everyday occasions.'},
 {id:'christmas',name:'Christmas Noel',price:55,occasions:['Christmas'],colors:['#A94C51','#E8DCC6','#F4EFE5'],tone:'#E9ECE2',description:'Festive red and ivory blooms inspired by a Christmas gathering.'},
 {id:'festive',name:'Festive Table',price:65,occasions:['Christmas'],colors:['#A55A5D','#D5B16A','#EEE2CA'],tone:'#EEE9DF',description:'A festive floral centrepiece for a seasonal table or a thoughtful host gift.'},
];
export type Bag = Record<string, number>;
export const money = (n: number) => 'A$' + n.toFixed(2);
export function filterFlowers(query: string, occasion: string, favorites?: string[]) {
 const term = query.trim().toLowerCase();
 return flowers.filter(p => (occasion === 'All' || p.occasions.includes(occasion)) && (!favorites || favorites.includes(p.id)) && [p.name,p.description,...p.occasions].join(' ').toLowerCase().includes(term));
}
export function changeBag(bag: Bag,id: string,delta: number): Bag {
 if(!flowers.some(p=>p.id===id) || !Number.isFinite(delta)) return bag;
 const next={...bag}; const qty=Math.max(0,Math.min(99,(bag[id]||0)+Math.trunc(delta)));
 if(qty) next[id]=qty; else delete next[id]; return next;
}
export const bagCount = (bag: Bag) => flowers.reduce((n,p)=>n+(bag[p.id]||0),0);
export const bagTotal = (bag: Bag) => flowers.reduce((n,p)=>n+p.price*(bag[p.id]||0),0);

export const newArrivals=flowers.filter(p=>['christmas','festive','blue'].includes(p.id));
export function similarFlowers(id:string,budget=Infinity){
 const base=flowers.find(p=>p.id===id);if(!base)return [];
 return flowers.filter(p=>p.id!==id&&p.price<=budget).sort((a,b)=>{
 const score=(p:Flower)=>p.occasions.filter(o=>base.occasions.includes(o)).length;
 return score(b)-score(a)||Math.abs(a.price-base.price)-Math.abs(b.price-base.price)||a.price-b.price;
 }).slice(0,3);
}
export function bagRecommendations(bag:Bag){
 const ids=Object.keys(bag).filter(id=>bag[id]>0);
 return [...new Set(ids.flatMap(id=>similarFlowers(id).map(p=>p.id)))].filter(id=>!ids.includes(id)).map(id=>flowers.find(p=>p.id===id)!).slice(0,3);
}
