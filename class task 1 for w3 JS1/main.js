// Object

// let car = {
//     "first name": "BMW",
//     color: "red",
//     motor: "5",
//     age: "2025",
// }
// let res1 = Object.keys(car)
// let res2 = Object.values(car)
// let res3 = Object.entries(car)

// console.log(res1,res2,res3);

// let {color:color2,motor,age,["first name"]:names} = car

// console.log(names);

// Tasks for Object

// function formatPerson(obj){
//     let {name,age,location} = obj
//     return `${name} is ${age} years old and lives in ${location}`
// }
// console.log(formatPerson({ name: "John", age: 30, location: "New York" }));

// Taks 2

// function getVoteCount(obj){
//     let {upvotes,downvotes} = obj
//     return upvotes-downvotes
// }
// console.log(getVoteCount({ upvotes: 13, downvotes: 0 }));
// console.log(getVoteCount({ upvotes: 2, downvotes: 33 }))

// Task 3

// function getTotalPrice(arr,sum=0){
//     arr.forEach(el => {
//         sum+=el.price
//     });
//     return sum
// }
// console.log(getTotalPrice([{name:"Book",price:10},{name:"Pen",price:2},{name:"Notebook",price:5}]));

// Task 4

// function getAge(obj){
//     let {firstName,lastName,birthYear} = obj
//     const currentYear = 2026
//     return currentYear - birthYear
// }
// console.log(getAge({firstName:"John",lastName:"Doe",birthYear:2000}));

// Task 5

// function summarizeBook(obj){
//     let {title,author,ratings} = obj
//     let sum = 0, avg = 0, cnt = 0
//     for(let i = 0; i < ratings.length; i++){
//         sum+=ratings[i]
//         cnt++
//     }
//     avg=sum/cnt
//     return `${title} ${author} has an average rating of ${avg}`
// }
// console.log(summarizeBook({ title: "The Great Gats by", author: "F. Scott Fitzgerald",ratings:[5, 4, 5, 3, 4]}));

// Task 1

// function totalAmountAdjectives(obj){
//     let arr = Object.entries(obj)
//     return arr.length
// }
// console.log(totalAmountAdjectives({ a: "moron", b: "scumbag", c:"moron", d: "dirtbag" }));

// Task 2

// function nSidedShape(n){
//     let obj = {1:"circle",2:"semi-sircle",3:"triangle",4:"square",5:"pentagon",6:"hexagon",7:"heptagon",8:"octagon",9:"nonagon",10:"decagon"}
//     return obj[n]
// }
// console.log(nSidedShape(9));

// Task 3

// function isInRange(num,obj){
//     let arr = Object.values(obj)
//     let a = Math.min(...arr)
//     let b = Math.max(...arr)
//     for(let i = a; i <= b; i++){
//         if(i===num){
//             return true
//         }
//     }
//     return false
// }
// console.log(isInRange(4, { min: 0, max: 5 }) );
// console.log(isInRange(4, { min: 4, max: 5 }) );
// console.log(isInRange(4, { min: 6, max: 10 }) );

// Task 4

// function main(obj){
//     let {1:key1 , 2:key2 , 3:key3} = obj
//     return `${key1} ${key2} ${key3} ${key2}`
// }
// console.log(main({ 1: "Mommy", 2: "please", 3: "help" } ));

// Task 5

// function hasKey(obj,str){
//     let arr = Object.keys(obj)
//     return arr.includes(str)
// }
// console.log(hasKey({ a: 44, b: 45, c: 46 }, "d"));
// console.log(hasKey({ pot: 1, tot: 2, not: 3 }, "not"));

// Task 6

// function inkLevels(obj){
//     let arr = Object.values(obj)
//     return Math.min(...arr)
// }
// console.log(inkLevels({"cyan": 432,"magenta": 543,"yellow": 777}) );

// Task 7

// function isEmpty(obj){
//     let arr = Object.keys(obj)
//     return arr.length>0
// }
// console.log(isEmpty({a:1}));

// Task 8

// function calculateDifference(obj,num){
//     let arr = Object.values(obj)
//     let sum = 0
    
//     arr.forEach((el)=>{
//         sum+=el
//     })
//     return Math.abs(sum-num)
// }
// console.log(calculateDifference({skate:200,painting:200,shoes:1}),400);

// Task 9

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

// Task 10

// function addName(obj,str,num){
//     let keyName = str
//     obj[keyName] = num
//     return obj
// }
// console.log(addName({ piano: 500, stereo: 300 }, "Caligula", 440));