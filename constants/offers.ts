export type Fulfillment='pickup'|'delivery';
export type Offer={title:string;detail:string;kind:'percent'|'pair'|'delivery';value:number};
export function dailyOffer(date=new Date()):Offer {
 const month=date.getMonth()+1,day=date.getDate();
 const season=month===12?'Christmas':month===2?'February favourites':month===5?'Autumn gifting':month>=9&&month<=11?'Spring blooms':month>=6&&month<=8?'Winter warmth':'Summer blooms';
 const offers:Offer[]=[
  {title:season+' · 10% off',detail:'Save 10% on flower selections today.',kind:'percent',value:10},
  {title:season+' · Perfect pair',detail:'Save A$8 for every two bouquets.',kind:'pair',value:8},
  {title:season+' · Delivery treat',detail:'Free demo delivery on flower orders of A$80 or more.',kind:'delivery',value:80}
 ];
 return offers[(day-1)%offers.length];
}
export function checkoutTotals(subtotal:number,count:number,method:Fulfillment,offer:Offer){
 const round=(n:number)=>Math.round(n*100)/100;
 const discount=round(Math.min(subtotal,offer.kind==='percent'?subtotal*offer.value/100:offer.kind==='pair'?Math.floor(count/2)*offer.value:0));
 const fee=count===0||method==='pickup'||(offer.kind==='delivery'&&subtotal>=offer.value)?0:12;
 return {subtotal,discount,fee,total:round(subtotal-discount+fee)};
}
export const eventServices=[
 {name:'Weddings',description:'Bridal bouquets, ceremony flowers and reception arrangements.'},
 {name:'Corporate flowers',description:'Office arrangements, client gifts and recurring floral displays.'},
 {name:'Team & community events',description:'Group celebrations, workshops and event styling.'},
 {name:'Private celebrations',description:'Birthdays, anniversaries and bespoke floral arrangements.'}
];
