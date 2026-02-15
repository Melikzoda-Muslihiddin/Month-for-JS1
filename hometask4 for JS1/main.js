//  Task 1

// function countFood(narxiPirashkiS,narxiPirashkiD,narxSomoni,narxDiram){

//     let allNarxDiram = ( narxSomoni * 100 ) + narxDiram
//     let allPirashkiDiram = ( narxiPirashkiS * 100 ) + narxiPirashkiD
//     return chandPirashkiMeshavad = Math.round(allNarxDiram / allPirashkiDiram)
// }
// console.log(countFood(2,10,6,90))

// Task 2

// function triangle(a,b,c){
//     let numPow = ""
//     if( a > b && b > c || c > b && b > a ){
//         a *= a
//         numPow +=  a
//         b *= b
//         numPow += " " + b + " "
//         c *= c
//         numPow += c
//         return numPow
//     }
//     else {
//         a *= -1
//         numPow += a
//         b *= -1
//         numPow += " " + b + " "
//         c *= -1
//         numPow += c
//         return numPow
//     }
// }
// console.log(triangle(1,-2,3));


// Task 3

// function nextEvenandPrev(Num){
//     switch (Num > 0) {
//         case Num % 2 == 0 :
//             let num1 = "Next:"
//             let num2 = "Prev:"
//             let allNum = " "
//             num1 += Num + 2
//             num2 += Num - 2
//             allNum += num1 + " " + num2
//             return allNum ;
        
//         default :
//             let num3 = "Next:"
//             let num4 = "Prev:"
//             let allNum2 = " "
//             num3 += Num + 1
//             num4 += Num - 1
//             allNum2 += num3 + " " + num4
//             return allNum2 ;

//     }
// }
// console.log(nextEvenandPrev(4));

// Task 4

// function subtractNum(n){
//     if(n > 0){
//         return n - 2
//     }
//     else if (n < 0) {
//         return n - 1
//     }
//     else return n = 10
// }
// console.log(subtractNum(-9));

// Task 5

// function leastCommonMultiple(a,b){
//     let min = Math.min(a,b)
//     let max = Math.max(a,b)
//     for(let i = max; i > 0; i++){
//         if(i % max == 0 && i % min == 0){
//             return i
//         }
//     }
// }
// console.log(leastCommonMultiple(3,8));

// Task 6

// function isPerfectNumber(n){
//     for(let i = n; i > 0; i/2){
//         if(i == 0){
//             return true
//         }
//     }
//     return false
// }
// console.log(isPerfectNumber(28))

// Task 7

// function countGreaterRight(num) {
//   let str = num.toString()

//   for (let i = 0; i < str.length - 1; i++) {
//     if (Number(str[i]) == Number(str[i + 1]) || Number(str[i]) == Number(str[i + 2]) || Number(str[i]) == Number(str[i + 3])) {
//       return false
//    }
//   }

//   return true
// }

// console.log(countGreaterRight(1234))
// console.log(countGreaterRight(2211))
// console.log(countGreaterRight(4231))

// Task 8

// function sumOfPrimesInRange(n1,n2) {

//     let sum = 0

//     for (let i = n1; i <= n2; i++) {
//         let prost = true

//         for (let j = 2; j < i; j++) {
//             if (i % j === 0) {
//             prost = false
//             break
//             }
//         }

//         if (prost) sum += i
//     }
//     return sum
// }
// console.log(sumOfPrimesInRange(10,50))
// console.log(sumOfPrimesInRange(4,20))
// console.log(sumOfPrimesInRange(52,66))


// Task 10

// function factorial(num){
//         let firstStep = 1
//         for(let i = 1; i <= num; i++){ 
//             firstStep *= i
//         }
//         let rev = ""
//         for(let j = firstStep; j > 0; j = ~~( j / 10 )){
//             let k = Math.floor( j % 10 )
//             rev += k
//         }
//         return Number(rev)
//     }
//     console.log(factorial(4))