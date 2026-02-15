// Task 1✅

// function main(n) {
//     if (n < 2) return false
//     for (let i = 2; i <= Math.sqrt(n); i++) {
//         if (n % i === 0) return false
//     }
//     return true
// }
// function cntPrime(arr) {
//         return arr.filter(main).length  
// }

// console.log(cntPrime([2, 3, 4, 5, 9, 11]));



// Task 2✅

// function main(arr){
//     let max = Math.max(...arr)
//     let min = Math.min(...arr)
//     return max-min
// }
// console.log(main([10,2,8,15]));

// Task 3✅

// function main(str){
//     let sTr = ""
//     let arr = str.split("")
//     for(let i = 0; i < arr.length; i++){
//         if(i%2!=0){
//             sTr+=arr[i].toUpperCase()
//         }
//         else sTr+=arr[i]
//     }
//     return sTr
// }
// console.log(main("javascript"));

// Task 4✅

// function main(str){
//     let arr = str.split("")
//     let res = ""
//     for(let i = 0; i < arr.length; i++){
//         if(!res.includes(arr[i])){
//             res+=arr[i]
//         }
//     }
//     return res
// }
// console.log(main("programming"));

// Task 5✅

// function main(arr){
//     let str = [],res = [], sum = 0
//     for(let i = 0; i < arr.length; i++){
//         if(!str.includes(arr[i])){
//             str.push(arr[i])
//         }
//         else res.push(arr[i])
//     }
//     for(let i = 0; i < arr.length; i++){
//         if(!res.includes(arr[i])){
//             sum+=arr[i]
//         }
//     }
//     return sum
// }
// console.log(main([1, 2, 2, 3, 4, 4, 5]));


// Task 6✅

// function arrayOfMultiples(num,length){
//     let sum = 0
//     let arr = []
//     for(let i = 0; i < length; i++){
//         sum+=num
//         arr.push(sum)
//     }
//     return arr
// }
// console.log(arrayOfMultiples(7, 5));
// console.log(arrayOfMultiples(12,10));

// Task 7✅

// function main(obj) {
//     return Object.keys(obj).reduce((obje, key) => {
//         obje[obj[key]] = key
//         return obje
//     },{})
// }

// console.log(main({a:1, b:2, c:3}));

// Task 8✅

// function main(arr){
//     let max = -Infinity
//     let min = Infinity
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i].score<min){
//             min=arr[i].score
//         }
//         else if(arr[i].score>max){
//             max=arr[i].score
//         }
//     }
//     return {highest:max,lowest:min,average:(max+min)/2}
// }
// console.log(main([{ name: 'Alex', score: 80 }, { name: 'Emily', score: 95 },
// { name: 'Charlie', score: 88 }]));

// Task 9✅

// function main(year,month){
//     return year+(~~(month/12))
// }
// console.log(main(2023,18));

// Task 10✅

// function main(year,month){
//     let date = new Date(year,month-1,1)
//     let week = ["yakshanbe","dushanbe","seshanbe","chorshanbe","panjshanbe","juma","shanbe"]
//     return week[date.getDay()]
// }
// console.log(main(2026,2));

// Task 1

// function main(arr){
//     let count = 0
//     for (let el of arr) {
//         let cnt = 0
//         for (let  i= 0; i <= el; i++) {
//             if(el%i==0){
//                 cnt++
//             }
//         }
//         if(cnt<=2){
//             count++
//         }
//     }
//     return count
// }
// console.log(main([2, 3, 4, 5, 9, 11]));

// Task 2

// function main(arr){
//     return Math.max(...arr)-Math.min(...arr)
// }
// console.log(main([10,3,8,15]));