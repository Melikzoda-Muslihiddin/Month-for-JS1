// Task 1

// function f1(num){
//     if(num==1){
//         return 1
//     }
//     return num + f1(num-1)
// }
// console.log(f1(10));

// Task 2

// function f2(num){
//     if(num==30){
//         return num
//     }
//     return num + f2(num+1)
// }
// console.log(f2(20));

// Task 3

// function factorial(n){
//     if(n==1){
//         return 1
//     }
//     return n * factorial(n-1)
// }
// console.log(factorial(5));

// Task 4

// function evenRecursion(num,i=0){
//     if(i==1){
//         return num%2==0
//     }
//     return evenRecursion(num,i+1)
// }
// console.log(evenRecursion(125));

// Task 5

// function pow(a,b){
//     if(b <= 1){
//         return a
//     }
//     return a * pow(a,b-1)
// }
// console.log(pow(2,2));

// Task 6

// function sumDigit(num){
//     if(num<=0){
//         return 0
//     }
//     return num%10 + sumDigit(num=~~(num/10))
// }
// console.log(sumDigit(111));

// Task 7

// function multiSum(num,cnt=0,i=1){
//     if(i>10){
//         return cnt
//     }
//     cnt += num*i
//     return multiSum(num,cnt,i+=1)
// }
// console.log(multiSum(1));

// Task 8

// function fori(a,b){
//     let cnt = 0
//     let max = Math.max(a,b)
//     let min = Math.min(a,b)
//     for(let i = max; i >= min; i--){
//         if(max%i==0 && min%i==0){
//             cnt = i
//         }
//     }
//     return cnt
// }
// console.log(fori(32,8));

// function main(a,b,i=a){
//     if(a%i==0 && b%i==0){
//         return i
//     }
//     return main(a,b,i-1)
// }
// console.log(main(36,8));