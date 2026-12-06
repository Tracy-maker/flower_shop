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
