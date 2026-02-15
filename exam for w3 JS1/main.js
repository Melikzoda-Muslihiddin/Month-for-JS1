// Task 1 ✅

// function getDiscounts(arr,str){
//     let b = str.replace("%","")
//     let n = Number(b)
//     return arr.map((a) => a * n/100)
// }
// console.log(getDiscounts ([2,4,6,11],"50%"));

// Task 2 ✅

// 1

// function transform(arr){
//     let res = []
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i]%2==0){
//             res.push(arr[i]-1)
//         }
//         else{
//             res.push(arr[i]+1)
//         }
//     }
//     return res
// }

// 2

// function transform(arr){
//     return arr.map((e)=>{
//         if(e%2==0){
//             return e-1
//         }
//         else{
//             return e+1
//         }
//     })
// }

// console.log(transform([1, 2, 3, 4, 5]));
// console.log(transform([3, 3, 4, 3]));

// Task 3 ✅

// 1

// function main(arr){
//     let max = Math.max(...arr)
//     let max2 = -Infinity
//     for(let i = 0; i < arr.length;i++){
//         if(arr[i]>max2 && arr[i] < max){
//             max2 = arr[i]
//         }
//     }
//     return max2
// }

// console.log(main([10, 5, 20, 8]));
// console.log(main([-10, -5, -20, -8]));

// Task 4 ✅

// function main(arr){
//     let res = []
//     for(let i = 0; i < arr.length; i++){
//         if(!res.includes(arr[i]) && arr[i]%2==0){
//             res.push(arr[i])
//         }
//     }
//     return res
// }
// console.log(main([2, 4, 6, 2, 3, 4]));
// console.log(main([1, 2, 2, 3, 3, 4, 5, 6]));

// Task 5 ✅

// function rangeOfNum(a,b){
//     let arr = []
//     for(let i = a + 1; i < b; i++){
//         arr.push(i)
//     }
//     return arr
// }
// console.log(rangeOfNum(5,9));
// console.log(rangeOfNum(2,11));

// Task 6 ✅

// function main(arr){
//     let cnt = ""
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i].length>cnt.length){
//             cnt = arr[i]
//         }
//     }
//     return cnt
// }
// console.log(main(["apple", "banana", "kiwi", "strawberry"]));

// Task 7 ✅

// 1

// function main(str) {
//     if (str.length <= 1) {
//         return true
//     }
//     if (str[0] != str[str.length - 1]) {
//         return false
//     }
//     return main(str.slice(1,-1));
// }

// 2

// function main(str,cnt="",i = str.length-1){
//     if(i<0){
//         return cnt==str
//     }
//     cnt+=str[i]
//     return main(str,cnt,i-=1)
// }

// console.log(main("level"));
// console.log(main("dad"));

// Task 8 ✅

// function main(num,sum=0,cnt=0){
//     if(cnt===10){
//         return sum
//     }
//     cnt++
//     sum=sum+(num*cnt)
//     return main(num,sum,cnt)
// }

// 2

// function main(num,cnt=0,i=1){
//     if(i>10){
//         return cnt
//     }
//     cnt+=num*i
//     return main(num,cnt,i+=1)
// }

// console.log(main(6));

// Task 9 ✅

// function createSum(){
//     let sum = 0
//     return (m=0)=>{
//        return sum+=m

//     }
// }
// let sum = createSum()
// console.log(sum(5));
// console.log(sum(10));
// console.log(sum(-3));

// task 10 ✅

// function getSumOfDigit(){
//     let m = 0
//     let sum = 0
//     return (n)=>{
//         for(let i = n; i > 0; i = ~~(i/10)){
//             let k = i%10
//             sum+=k
//         }
//         return sum
//     }
// }
// let sum = getSumOfDigit()
// console.log(sum(12345));
// console.log(sum(98765));

// function main(arr){
//     let sum = []
//     for (const str of arr) {
//         str.toLowerCase().str[0].toUpperCase()
//         sum.push(str[i])
//     }
//     return sum
// }
// console.log(main(["neMeaIl","aLiSheR","mehRIDIn"]));

//  Task 1

// function getDiscounts(arr, discount){
//     let d = []
//     let foiz=discount/100
//     for(let i=0;i<arr.length;i++){
//         d.push(arr[i]*foiz)
//     }
//     return d
// }
// console.log(getDiscounts([2, 4, 6, 11, 11, 11], 50));

// function add(arr) {
//   let cnt = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (!cnt.includes(arr[i])) cnt.push(arr[i]);
//   }
//   return cnt.toSorted((a, b) => a-b).at(-2)
// }
// console.log(add([10, 5, 28, 10, 20]));