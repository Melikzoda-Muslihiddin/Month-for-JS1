// Task 1

// function makesTen(a,b){
//     if(a+b == 10 || a == 10 || b == 10){
//         return true
//     }
//     else return false
// }
// console.log(makesTen(9,2));

// Task 2

// function sumOfPrime(a,b){
//     let sum = a + b
//     if(sum % 2 == 0 || sum % 3 == 0){
//         return false
//     }
//     else return true
// }
// console.log(sumOfPrime(9,3));

// Task 3 

// function fibonachiNum(n){
//     let a = 1
//     let b = 1
//     for(let i = 3; i <= n; i++){
//         let k = a + b
//         a = b
//         b = k
//     }
//     return b
// }
// console.log(fibonachiNum(8));


// Task 4

// function calculateExponent(a,b){
//     return Math.pow(a,b)
// }
// console.log(calculateExponent(5,5));

// Task 5

// function largestSwap(n){
//     let rev = ""
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k = Math.floor(i % 10)
//         rev += k
//     }
//     Number(rev)
//     if(n>rev){
//         return true
//     }
//     else return false
// }
// console.log(largestSwap(27));
// console.log(largestSwap(43));

// Task 6

// function primeInRange(a,b){
//     let cnt = 0
//     for(let i = a; i <= b; i++){
//         if(i % 2 != 0 || i % 3 != 0 || i % 5 != 0){
//             cnt++
//         }
//     }
//     if(cnt>0) return true
//     else if(cnt<1) return false
// }
// console.log(primeInRange(10,15))
// console.log(primeInRange(62,66))

// Task 7

// function numbersSquares(n){
//     let sum = 0
//     for(let i = 1; i <= n; i++){
//         sum += Math.pow(i,2)
//     }
//     return sum
// }
// console.log(numbersSquares(2));
// console.log(numbersSquares(4));

// Task 8

// function solveForExp(num1, num2){
//     let cnt = 0
//     let num3 = 1
//     while(num3 < num2){
//         num3 *= num1
//         cnt++
//     }
//     return cnt
// }
// console.log(solveForExp(4,1024));

// Task 10

// function factorial(num){
//         let oneStep = 1
//         for(let i = 1; i <= num; i++){ 
//             oneStep *= i
//         }
//         return oneStep
//     }
//     console.log(factorial(5))
//     console.log(factorial(4))

// Task 11

// function sumOfNumbers(n){
//     let sum = 0
//     for(let i = n; i > 0; i = ~~(i /= 10)){
//         let k = i % 10
//         sum += k
//     }
//     return sum
// }
// console.log(sumOfNumbers(12345));

// Task 12 

function 
