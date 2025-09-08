Map.prototype.deleteMany = function (...keys) {
  for (let key of keys) this.delete(key);
  return this;
};

let obj = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3],
  ['d', 4]
]);
console.log(obj.deleteMany('a', 'c'));

function mapSum(map) {
  let sum = 0;
  for (let v of map.values()) sum += v;
  return sum;
}
let obj2 = new Map([['a', 2], ['b', 5], ['c', 3]]);
console.log(mapSum(obj2));

function getMapIntersection(map1, map2) {
  let res = new Map();
  for (let [k, v] of map1) if (!map2.has(k)) res.set(k, v);
  for (let [k, v] of map2) if (!map1.has(k)) res.set(k, v);
  return res;
}
let map1 = new Map([['apple', 1], ['banana', 2], ['orange', 3]]);
let map2 = new Map([['apple', 4], ['orange', 5], ['grape', 6]]);
console.log(getMapIntersection(map1, map2));

class MyWeakMap extends WeakMap {
  get size() { return this._c || 0; }
  set(k, v) {
    if (!this.has(k)) this._c = (this._c || 0) + 1;
    return super.set(k, v);
  }
}
let obj3 = new MyWeakMap([[{id:1},'John'],[{id:2},'Jane'],[{id:3},'Alice']]);
console.log(obj3.size);

function setUnion(s1, s2) {
  return new Set([...s1, ...s2]);
}
let set1 = new Set([1,2,3]);
let set2 = new Set([2,3,4]);
console.log(setUnion(set1, set2));

function setIntersection(s1, s2) {
  return new Set([...s1].filter(x=>s2.has(x)));
}
console.log(setIntersection(set1, set2));

function checkSetSubset(s1, s2) {
  for (let x of s1) if (!s2.has(x)) return false;
  return true;
}
let set3 = new Set([1,2]);
let set4 = new Set([1,2,3,4]);
console.log(checkSetSubset(set3,set4));

function removeDuplicates(arr) {
  return [...new Set(arr)];
}
let arr = [1,2,2,3,4,4,5];
console.log(removeDuplicates(arr));

function mergeArr(a1,a2) {
  return [...a1,...a2];
}
let arr1=[1,5,8], arr2=[7,9,10];
console.log(mergeArr(arr1,arr2));

function concatArrays(...arrays) {
  return [].concat(...arrays);
}
console.log(concatArrays([1,2],[3,4],[5,6]));
