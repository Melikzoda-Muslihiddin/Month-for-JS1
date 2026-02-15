// Task 4

// function objKV(obj) {
//   let obj1 = {};
//   for (const key in obj) {
//     obj1[obj[key]] = key
//   }
//   return obj1
// }
// console.log(objKV({a:1, b:2}));

// Task 5

// function seniorUserj(arr) {
//   let max = -Infinity;
//   let obj = {};
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].age > max) {
//       obj.name = arr[i].name;
//       obj.age = arr[i].age;
//     }
//   }
//   return obj;
// }
// console.log(
//   seniorUserj([
//     { name: "John", age: 22 },
//     { name: "Johnson", age: 39 },
//   ]),
// );


// let fruits = arr.flatMap(x=>[x*10])
// console.log(fruits)
// function myArrayMax(arr) {
//   return Math.max.apply(null, arr);
// }
// console.log(myArrayMax([1,2,3,4,5,9]));
// const cars = [
//   {name:"X00",price:100 },
//   {name:"X01",price:100 },
//   {name:"X02",price:100 },
//   {name:"X03",price:100 },
//   {name:"X04",price:110 },
//   {name:"X05",price:110 },
//   {name:"X06",price:110 },
//   {name:"X07",price:110 }
// ];
// cars.sort(function(a, b){return a.price - b.price});
// console.log(cars);

const myArr = [1, 2, 3, 4, 5, 6];
const newArr = myArr.flatMap((x) => x * 2);
console.log(newArr);
