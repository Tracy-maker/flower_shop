import {filterFlowers,changeBag,bagCount,bagTotal} from '../flowers';
describe('flower store',()=>{
 test('filters by query, occasion and saved ids',()=>{
  expect(filterFlowers('rose','All').map(p=>p.id)).toEqual(['rose']);
  expect(filterFlowers('','Birthday').map(p=>p.id)).toEqual(['rose','sun','peony']);
  expect(filterFlowers('','All',['blue']).map(p=>p.id)).toEqual(['blue']);
  expect(filterFlowers('not a flower','All')).toEqual([]);
 });
 test('updates immutable bag and calculates AUD total',()=>{
  const original={rose:1};const bag=changeBag(changeBag(original,'rose',1),'sun',1);
  expect(original).toEqual({rose:1});expect(bagCount(bag)).toBe(3);expect(bagTotal(bag)).toBe(113);
  expect(changeBag(bag,'rose',-2)).toEqual({sun:1});
 });
 test('guards invalid ids, bounds and removals',()=>{
  expect(changeBag({},'unknown',1)).toEqual({});
  expect(changeBag({},'rose',200)).toEqual({rose:99});
  expect(changeBag({},'rose',-1)).toEqual({});
  expect(changeBag({},'rose',NaN)).toEqual({});
 });
});

import {dailyOffer,checkoutTotals} from '../offers';
describe('seasonal offers and fulfillment',()=>{
 test('Christmas offers rotate daily',()=>{expect(dailyOffer(new Date(2026,11,7)).title).toBe('Christmas · 10% off');expect(dailyOffer(new Date(2026,11,8)).kind).toBe('pair');expect(dailyOffer(new Date(2026,11,9)).kind).toBe('delivery');expect(filterFlowers('','Christmas').map(p=>p.id)).toEqual(['christmas','festive']);});
 test('pickup is free and percentage discounts are applied',()=>{expect(checkoutTotals(55,1,'pickup',dailyOffer(new Date(2026,11,7)))).toEqual({subtotal:55,discount:5.5,fee:0,total:49.5});});
 test('pair discounts and delivery thresholds are transparent',()=>{expect(checkoutTotals(100,2,'delivery',dailyOffer(new Date(2026,11,8))).total).toBe(104);expect(checkoutTotals(80,2,'delivery',dailyOffer(new Date(2026,11,9))).fee).toBe(0);expect(checkoutTotals(79,1,'delivery',dailyOffer(new Date(2026,11,9))).fee).toBe(12);expect(checkoutTotals(0,0,'delivery',dailyOffer(new Date(2026,11,9))).total).toBe(0);});
});

import {dateKey,monthDays,validDate} from '../calendar';
describe('flower calendar',()=>{
 test('month starts Monday and handles leap years',()=>{expect(monthDays(2026,11)[0]).toBeNull();expect(monthDays(2026,11)[1]).toBe('2026-12-01');expect(monthDays(2028,1).filter(Boolean)).toHaveLength(29);});
 test('validates real local dates and booking range',()=>{expect(dateKey(new Date(2026,11,7))).toBe('2026-12-07');expect(validDate('2026-12-06','2026-12-07')).toBe(false);expect(validDate('2027-02-30','2026-12-07')).toBe(false);expect(validDate('2027-01-15','2026-12-07','2027-03-07')).toBe(true);expect(validDate('2027-04-01','2026-12-07','2027-03-07')).toBe(false);});
});

import {similarFlowers,bagRecommendations,newArrivals} from '../flowers';
test('recommendations exclude selected bouquet and respect budget',()=>{expect(similarFlowers('rose',38).every(p=>p.id!=='rose'&&p.price<=38)).toBe(true);expect(similarFlowers('rose',38).length).toBeGreaterThan(0);expect(bagRecommendations({rose:1,sun:1}).every(p=>!['rose','sun'].includes(p.id))).toBe(true);expect(newArrivals.length).toBeGreaterThan(0);});

import {recommendGifts,giftMessage} from '../giftAssistant';
test('gift recommendations respect budget and occasion',()=>{expect(recommendGifts('Birthday',40).map(p=>p.id)).toEqual(['sun','rose']);expect(recommendGifts('Christmas',30)).toEqual([]);expect(recommendGifts('All',NaN)).toEqual([]);expect(giftMessage('Birthday','Mum')).toContain('Dear Mum');});
