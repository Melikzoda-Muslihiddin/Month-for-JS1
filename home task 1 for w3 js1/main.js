// Task 1

// function sumDig(num){
//     if(num <= 0){
//         return 0
//     }
//     return num%10 + sumDig(num=~~(num/10))
// }
// console.log(sumDig(123));

// Task 2

// function multiSum(num,cnt=0,i=1){
//     if(i>10){
//         return cnt
//     }
//     cnt += num*i
//     return multiSum(num,cnt,i+=1)
// }
// console.log(multiSum(2));

// Task 3

// function gcd(a,b,i=a){
//     if(a%i==0 && b%i==0){
//         return i
//     }
//     return gcd(a,b,i-=1)
// }
// console.log(gcd(8,32));

// Task 4

// function evenRecursion(num,i=0){
//     if(i==1){
//         return num%2==0
//     }
//     return evenRecursion(num,i+1)
// }
// console.log(evenRecursion(125));

// Task 5

// function doubleFactorial(num){
//     if(num == 1){
//         return 1
//     }
//     return num*doubleFactorial(num-2)
// }
// console.log(doubleFactorial(9));

// Task 6

// function pow(a,b){
//     if(b <= 1){
//         return a
//     }
//     return a * pow(a,b-1)
// }
// console.log(pow(2,2));

// Task 7

// function sumOddTo(num,cnt=0){
//     if(num==0){
//         return 0
//     }
//     if(num%2!=0){
//         return cnt += num
//     }
//     return cnt = sumOddTo(num-1)
// }
// console.log(sumOddTo(5));
