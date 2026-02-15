// Task 1

// function inclusiveArray(a,b,cnt=[]){
//     for(let i = a; i <= b; i++){
//         cnt.push(i)
//     }
//     return cnt
// }
// console.log(inclusiveArray(1, 5));

// Task 2

// function isumOddAndEven(arr,a=0,b=0){
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i]%2==0){
//             a+=arr[i]
//         }
//         else{
//             b+=arr[i]
//         }
//     }
//     return [a,b]
// }
// console.log(isumOddAndEven([1,2,3,4,5,6]));

// Task 3

// function prodArray(arr){
//     return arr.reduce((a,b)=> a*b)
// }
// console.log(prodArray([7, 13, 2, 6, 4]));

// task 4

// function maxMinArray(arr){
//     let a = Math.max(...arr)
//     let b = Math.min(...arr)
//     return `${a} , ${b}`
// }
// console.log(maxMinArray([7, 13, 2, 6, 4]));

// Task 5

// function isPrime(num) {
//     if (num <= 1) return false
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) return false
//     }
//     return true
// }
// function countPrimeArray(arr) {
//     const primes = arr.filter(isPrime)
//     console.log(primes.length)
// }

// countPrimeArray([7, 13, 2, 6, 4]);  
// countPrimeArray([89, 7, 5, 21]);    
// countPrimeArray([8, 11, 1]);       

// Task 6

// function sortArrayAsc(arr){
//     return arr.sort((a,b)=> {
//         return a - b
//     })
// }
// console.log(sortArrayAsc([7, 13, 2, 6, 4]));

// Task 7

// function numberBoom(arr,n){
//     if(arr.includes(n)) return "Boom"
//     return "there is no 7 in the array"
// }
// console.log(numberBoom([1, 2, 3, 4, 5, 6], 7));

// Task 8

// function modeArray(arr){
//     let res = arr.sort()
//     let cnt=0
//     for(let i = 0; i < res.length; i++){
//         if(arr[i]==arr[i+1]){
//             cnt = arr[i]
//         }
//     }
//     return cnt
// }
// console.log(modeArray([7, 13, 2, 6, 0, 2]));

// Task 9

// function factionNumArray(arr){
//     return arr.reduce((acc,num) => {
//         acc.push((acc.at(-1)||1)*num)
//         return acc
//     },[])
// }
// console.log(factionNumArray([1, 2, 3, 4, 5]));

// Task 10

// function isPrime(num) {
//     if (num <= 1) return false
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) return false
//     }
//     return true
// }
// function primeNumArray(arr) {
//     return arr.every(num=> isPrime(num))
// }
// console.log(primeNumArray([5,23]));

// Task 11

// function rangeArray(arr){
//     let max = Math.max(...arr)
//     let min = Math.min(...arr)
//     return max-min
// }
// console.log(rangeArray([7, 13, 2, 6, 4]));

// Task 12

// function numIndexArray(arr){
//     return arr.every((elm,i)=>elm==i)
// }
// console.log(numIndexArray([1, 2, 3, 4, 5, 6, 7]));

// Task 13

// function uniqueArray(arr){
//     return arr.filter((el,i) => arr.indexOf(el)==i)
// }
// console.log(uniqueArray([7, 13, 2, 6, 4, 7, 2]));

// Task 14

// function myFuncLength(arr){
//     return arr.reduce((cnt) =>cnt+1,0)
// }
// console.log(myFuncLength([1,2,3,3]));

// Task 15

// function alfagroup(str){
//     let filstr = str.replaceAll(",","")
//     let low = filstr.toLowerCase()
//     let alfabet = "abcdefghijklmnopqrstuvwxyz"
//     let arr = []
//     for (const i of low) {
//         arr.push(alfabet.indexOf(i)+1)
//     }
//     return arr
// }
// console.log(alfagroup("abc"));