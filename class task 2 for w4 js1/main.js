// Task 1

// function formatPerson(obj){
//     let {name,age,location} = obj
//     return `${name} is ${age} years old and lives in ${location}`
// }
// console.log(formatPerson({ name: "John", age: 30, location: "New York" }));

// Task 2

// function getVoteCount(obj){
//     let {upvotes,downvotes} = obj
//     return upvotes-downvotes
// }
// console.log(getVoteCount({ upvotes: 132, downvotes: 132 }));

// Task 3

// function getTotalPrice(arr){
//     let sum = 0
//     arr.forEach(el => {
//         sum+=el.price
//     });
//     return sum
// }
// console.log(getTotalPrice([ { name: "Book", price: 10 }, { name: "Pen", price: 2 },
// { name: "Notebook", price: 5 } ]));

// Task 4

// function getAge(obj){
//     return 2026 - obj.birthYear
// }
// console.log(getAge({ firstName: "Bob", lastName: "Brown", birthYear: 2006 }));

// Task 5

// function summarizeBook(obj){
//     let cnt = 0
//     let sum = 0
//     let arr = obj.ratings
//     arr.forEach((el) => {
//         sum+=el
//         cnt++
//     });
//     return `${obj.title} ${obj.author}  has an average rating of ${sum/cnt}`
// }
// console.log(summarizeBook({ title: "The Great Gats by", author: "F. Scott Fitzgerald",
// ratings: [5, 4, 5, 3, 4] }));

// Task 6

// function totalAmountAdjectives(obj){
//     return arr = Object.keys(obj).length
// }
// console.log(totalAmountAdjectives({ a: "moron", b: "scumbag", c:"moron", d: "dirtbag" }));

// Task 7

// function nSidedShape(n){
//     let obj = {1:"circle",2:"semi-sircle",3:"triangle",4:"square",5:"pentagon",6:"hexagon",7:"heptagon",8:"octagon",9:"nonagon",10:"decagon"}
//     return obj[n]
// }
// console.log(nSidedShape(3));

// Task 8

// function isInRange(n,obj){
//     if(obj.min<=n && obj.max>=n) return true
//     return false
// }
// console.log(isInRange(4, { min: 0, max: 5 }));

// Task 9

// function mommy(obj){
//     return `${obj['1']} ${obj['2']} ${obj['3']} ${obj['2']}`
// }
// console.log(mommy({ 1: "Mommy", 2: "please", 3: "help" }) );

// Task 10

// function hasKey(obj,str){
//     let keys = Object.keys(obj)
//     return keys.includes(str)
// }
// console.log(hasKey({ pot: 1, tot: 2, not: 3 }, "not"));

// Task 11

// function inkLevels(obj){
//     let arr = Object.values(obj)
//     return Math.min(...arr)
// }
// console.log(inkLevels({"cyan": 432,"magenta": 543,"yellow": 777}));

// Task 12

// function isEmpty(obj){
//     let arr = Object.keys(obj)
//     return !arr.length>0
// }
// console.log(isEmpty({ a: 1 }) );

// Task 13

// function calculateDifference(obj,n){
//     let arr = Object.values(obj)
//     let sum = 0
//     arr.forEach((el) => {
//         sum+=el
//     })
//     return sum-n
// }
// console.log(calculateDifference({ skate: 200, painting: 200, shoes: 1 }, 400));

// Task 14

// function maximumScore(arr){
//     let sum = 0
//     arr.forEach(el => {
//         sum+=el.score
//     });
//     return sum
// }
// console.log(maximumScore([
// { tile: "N", score: 1 }, { tile: "K", score: 5 },
// { tile: "Z", score: 10 }, { tile: "X", score: 8 }, { tile: "D", score: 2 },
// { tile: "A", score: 1 }, { tile: "E", score: 1 }
// ]));

// Task 15

// function addName(obj,str,num){
//     return {...obj,[str]:num}
// }
// console.log(addName({ piano: 500, stereo: 300 }, "Caligula", 440));

// Task 16

// function valueObj(obj){
//     let val = []
//     for (const k in obj) {
//         val.push(obj[k])
//     }
//     return val
// }
// console.log(valueObj({name: "Softclub"}));

// Task 17

// function isEqualObj(obj1,obj2){
//     let keys = Object.keys(obj1)
//     let keys2 = Object.keys(obj2)
//     let val = Object.values(obj1)
//     let val2 = Object.values(obj2)
//     if(keys.join("")==keys2.join("") && val.join("")==val2.join("")) return true
//     else return false
// }
// console.log(isEqualObj({a: 1, b:2}, {a:1, b:2}));
// console.log(isEqualObj({a:1, b:2, с:3}, {a:1, b:2}));

// Task 18

// function stringObjLN(str){
//     let arr = str.replaceAll(" ","").split("")
//     let num = 0,lett = 0,sym = ""
//     let obj = {}
//     arr.forEach(el => {
//         if(/[...]/.test(el)){
//             sym+=el
//         }
//         if(/[0-9]/.test(el)){
//             num++
//         }
//         else if(/[a-zA-Zа-яА-Я]/.test(el)){
//             lett++
//         }
//     });
//     obj.letters = lett
//     obj.numbers = num
//     return obj
// }
// console.log(stringObjLN("Hello, World1!"));

// Task 19

// function objKV(obj) {
//     const res = {};
//     for (const key in obj) {
//       res[obj[key]] = key;
//     }
//     return res
// }
// console.log(objKV({a:1, b:2}));