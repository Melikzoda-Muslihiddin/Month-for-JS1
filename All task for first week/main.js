// TAsk 1

// function sumTwoNumber(a,b){
//     return a+b
// }
// console.log(sumTwoNumber(2,4));

// Task 2

// function checkNumber(n){
//     if(n<0) return "Negative"
//     if(n>0) return "Positive"
//     if(n==0) return "Zero"
// }
// console.log(checkNumber(5));
// console.log(checkNumber(-5));
// console.log(checkNumber(0));

// Task 3

// function generateMultiplicationTable(n){
//     for(let i = 1; i <= 10; i++){
//         console.log(n +  " " + "*" + " " + i + " " + "=" + " " + n * i)   
//     }
// }
// console.log(generateMultiplicationTable(5));

// Task 4

// function endNine(n){
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k = ~~(i%10)
//         return k == 9
//     }
// }
// console.log(endNine(479));

// Task 5

// function century(n){
//      return Math.ceil(n/100)
// }
// console.log(century(1705));          full time 16 min

// Task 1

// function longestTime(h,m,s){
//     let hours = h * 3600
//     let minutes = m * 60
//     let seconds = s
//     if(hours>minutes && hours>seconds) return h
//     if(hours<minutes && minutes>seconds) return m
//     if(seconds>minutes && hours<seconds) return s
// }
// console.log(longestTime(1,59,3698));

// Task 2

// function metods(n){
//     let str = String(n)
//     if(str.at(0)==str.at(1) || str.at(0)==str.at(2) || str.at(1)==str.at(2)) return true
//     else return false
// }
// console.log(metods(212));

// Task 3

// function largestSwap(n){
//     let str = String(n)
//     if(str.at(0)<str.at(1)) return false
//     else return true
// }
// console.log(largestSwap(14))


// Task 4 

// function addUp(num){
//     let sum = 0
//     for(let i = 1; i <= num; i++){
//         sum += i
//     }
//     return sum
// }
// console.log(addUp(4));

// Task 5

// function different(a,b,c){
//     if(a==b) return 3
//     else if(a==c) return 2
//     else return 1
// }
// console.log(different(5,5,10))

// Task 6

// function evenNum(a,b){
//     let min = Math.min(a,b)
//     let max = Math.max(a,b)
//     let sum = 0
//     for(let i = min; i <= max; i++){
//         if(i % 2 == 0) sum+=i
//     }
//     return sum
// }
// console.log(evenNum(-5,-3));

// Task 7

// function maxNum(num){
//     let str = String(num)
//     return max = Math.max(...str)
// }
// console.log(maxNum(7132));

// Task 8

// function maxAndMinNumber(n){
//     let min = 10
//     let max = 0
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k = ~~(i % 10)
//         let num = Number(k)
//         if(num < min) {
//             min = num
//         }
//         else if(num > max) {
//             max = num
//         }
//     }
//     return ("Min: " + min) + " " + ("Max: " + max)
// }
// console.log(maxAndMinNumber(5732));

// Task 9

// function sum(n){
//     let sum = 0
//     for(let i = 1; i <= n; i++){
//         sum+=i
//     }
//     return sum
// }
// console.log(sum(12));

// Task 10

// function digit(n){
//     let dig = 1
//     for(let i = n; i > 0; i = ~~ ( i / 10)){
//         let k = ~~(i % 10)
//         dig *= k
//     }
//     return dig
// }
// console.log(digit(713));
// console.log(digit(897));

// TAsk 1

// function calculateCircleArea(r){
//     let p = 3.14
//     return s = Math.round(p * r **2)
// }
// console.log(calculateCircleArea(5));

// Task 2

// function number(n){
//     let sum = 0
//     for(let i = n; i > 0; i = ~~ ( i / 10)){
//         let k = ~~(i % 10)
//         sum += k
//     }
//     return sum
// }
// console.log(number(321));

// Task 3

// function even(n){
//     if(n % 2 == 0) return n+1
//     else return n-2
// }
// console.log(even(22));

// Task 4

// function doubleEachDigit(n){
//     let m = String(n)
//     let str = m.split("").reverse().join("")
//     let dig = ""
//     for(let i = str; i > 0; i = ~~(i / 10)){
//         let k = ~~ (i % 10) * 2
//         dig += k
//     }
//     return Number(dig)
// }
// console.log(doubleEachDigit(123));

// Task 5

// function truev(a,b){
//     return a+b<100
// }
// console.log(truev(22,22));

// Task 6

// function main(a){
//     return p = 4 * a
// }
// console.log(main(4));

// Task 7

// function main(a){
//     return s = a*a
// }
// console.log(main(4));

// Task 8

// function main(a,b){
//     return c = (a+b)/2
// }
// console.log(main(7,9));

// Task 9 

// function main(n){
//     return m = n % 2==0?3:4
// }
// console.log(main(7));

// Task 10

// function main(x){
//     return y = 17*x**2 - 6 * x + 13
// }
// console.log(main(3));

// Task 1

// function main(n){
//     return m = n == 1?0:1
// }
// console.log(main(0));

// Task 2

// function main(a,b){
//     return x = -b/a
// }
// console.log(main(4,5));

// Task 3

// function main(a,b){
//     return m = (a*2)+(b*3)
// }
// console.log(main(1,1));

// Task 4

// function main(n){
//     for(let i = 1; i < a; i++){
//         if(i**2==a){
//             return true
//         }
//     }
//     return false
// }
// console.log(main(4));

// Task 5

// function main(n){
//     let str = String(n)
//     return str.at(0)>str.at(1)?true:false
// }
// console.log(main(43));

// Task 1

// function main(as,ad,bs,bd){
//     let p = (as * 100) + ad
//     let s = (bs * 100) + bd
//     return dona = ~~(s/p) 
// }
// console.log(main(1,70,3,80));

// TAsk 2

// function main(a,b,c){
//     if(a<0 || b<0 | c<0) return n = a*-1 +" "+ b*-1 +" "+ c*-1
//     else if(a>b && b>c || c>b && b>a) return m = a**2 +" "+ b**2 +" "+ c**2
// }
// console.log(main(1,2,3));

// Task 3

// function main(n){
//     return m = n%2==0?(n+2) +" "+ (n-2):(n+1)+" "+(n-1)
// }
// console.log(main(3));

// Task 4

// function main(n){
//     if(n==0) return 10
//     return m = n > 0 ? n - 2 : n + 1 
// }
// console.log(main(-2));

// Task 5

// function main(a,b){
//     let xku = 0
//     let max = Math.max(a,b)
//     for(let i = max; i > 0; i++){
//         if(i % a == 0 && i % b == 0){
//             xku = i
//             return xku
//         }
//     }
// }
// console.log(main(3,8));

// Task 6

// function main(n){
//     let sum = 0
//     for(let  i = 1; i < n; i ++){
//         if(n % i == 0){
//             sum += i
//         }
//     }
//     return sum == n
// }
// console.log(main(496));

// Task 7

// function hasUniqueDigits(num) {
//     let str = String(num)
//     for (let i = 0; i < str.length - 1; i++) {
//         if (Number(str[i]) == Number(str[i + 1]) || Number(str[i]) == Number(str[i + 2]) || Number(str[i]) == Number(str[i + 3])) {
//             return false
//         }
//     }
//     return true
// }
// console.log(countGreaterRight(1234))

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Task 8                                   //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                          //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // function isPrime(a){                 //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //     if( a < 2) return false          //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //     for(let i = 2; i < a; i++){      //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //         if(a % i === 0) return false //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //     }                                //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //     return true                      //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // }                                    //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                                            //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // function main(a,b){                  //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //     let sum = 0                      //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //     for(let i = a; i <= b; i++){     //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //         if(isPrime(i))               //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //         sum += i                     //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //     }                                //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //     return sum                       //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // }                                    //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // console.log(main(10,50));            //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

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

// Task 1

// function main(a,b){
//     if(a+b==10 || a==10 || b==10) return true
//     return false
// }
// console.log(main(1,11));

// Task 2

// function main(a,b){
//     let cnt = 0
//     let sum = a + b
//     for(let i = 2; i < sum; i++){
//         if(sum % i == 0){
//             cnt++
//         }
//     }
//     return cnt>1?false:true
// }
// console.log(main(9,4));

// Task 3

// function fibonachi(cnt){
//     let a = 0 
//     let b = 1
//     let res = 0
//     for(let i = 2; i <= cnt; i++){
//         res = a + b
//         a = b
//         b = res
//     }
//     return res
// }
// console.log(fibonachi(8));

// Task 4

// function main(a,b){
//     return a**b
// }
// console.log(main(5,5));

// Task 5

// function main(n){
//     let str = String(n)
//     return m = str.at(0)>str.at(1)?true:false
// }
// console.log(main(27));

// Task 6

// function main(a,b){
//     let cnt = 0
//     for(let i = a; i <=b ; i++){
//         if(i % 2 == 0 || i % 3 == 0){
//             cnt++
//         }
//     }
//     return cnt>1?true:false
// }
// console.log(main(9,10));

// function isPalindromePrime(n) {
//     if (n < 2) return false
//     for (let i = 2; i <= Math.sqrt(n); i++) {
//         if (n % i === 0) return false
//     }
//     let str = String(n)
//     let revStr = str.split("").reverse().join("")
//     return str === revStr
// }

// console.log(isPalindromePrime(131))
// console.log(isPalindromePrime(121))

// 1

    // function main(n){
    //     let b = ""
    //     for(let i = n; i > 0; i = ~~(i / 10)){
    //         let k = i % 10
    //         b += k
    //     }
    //     let a = ""
    //     for(let i = b; i > 0; i = ~~(i / 10)){
    //         let k = Math.floor((i % 10) * 2)
    //         a += k
            
    //     }
    //     return +a
    // }
    // console.log(main(425));

// 2

    // function main(a,b){
    //     let max = Math.max(a,b)
    //     let min = Math.min(a,b)
    //     let sum = 0
    //     for(let i = min; i <= max; i++){
    //         if(i % 2 == 0){
    //             sum += i
    //         }
    //     }
    //     return sum
    // }
    // console.log(main(-10,-4));
    
//  3

    // function main(n){
    //     return n == 0 ? 0 : (1+(n*1)%9)
    // }
    // console.log(main(39));
    
// 4

// function main(n){
//     let sum = 0
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k = Math.floor(i % 10)
//         if(k%2==0){
//             sum += k
//         }
//     }
//     return sum
// }
// console.log(main(123454));

// 5

// function main(n){
//     let z = " "
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k =i % 10
//         z += k
//     }
//     let sum1 = 1
//     for(let i = z; i > 0; i = ~~(i / 10)){
//         let k = i % 10
//         sum1 *= k
//     }
//     let sum2 = 0
//     for(let i = z; i > 0; i = ~~(i / 10)){
//         let k =i % 10
//         sum2 += k
//     }
//     return sum1 - sum2
// }
// console.log(main(234));

// 6 

// function main(n){
//     let sev = 0
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k = Math.floor(i % 10)
//         if(k==7){
//             sev++
//         }
//     }
//     return sev
// }
// console.log(main(707771));

// 7

    // function main(a,b){
    //     let min = Math.min(a,b)
    //     let max = Math.max(a,b)
    //     let all = 0
    //     for(let i = min; i <= max; i++){
    //         if(i%2==0 && i%3==0){
    //             all++
    //         }
    //     }
    //     return all
    // }
    // function main(n){
    //     let res = ""
    //     let str = n + ""
    //     for(let i = n; i > str.length; i++){
    //         res += str * 2
    //     }
    //     return +res
    // }
    // console.log(main(1,20))

// 8

    // function main(n){
    //     let cnt = ""
    //     for(let i = n; i > 0; i = ~~(i /10)){
    //         let k = ~~(i % 10)
    //         cnt += k
    //     }
    //     return cnt
    // }
    // console.log(main(5410));
    // console.log(main(8643));
    // console.log(main(920));
    

// 9

    // function main(n){
    //     let cnt = ""
    //     let cnt3 = 0
    //     for(let i = n; i > 0; i = ~~(i /10)){
    //         let k = ~~(i % 10)
    //         cnt += k
    //         cnt3++
    //     }
    //     let cnt1 = ""
    //     let cnt2 = 0
    //     for(let i = cnt; i > 0; i = ~~(i /10)){
    //         let k = ~~(i % 10)
    //         cnt1 += k
    //         cnt2++
    //     }
    // }
    // console.log(main(57362));
    // console.log(main(11123));
    

// 10 

// function main(n){
//     let cnt = 0
//     let sum = 0
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k = Math.floor(i % 10)
//         cnt++
//         sum += k
//     }
//     return all = sum / cnt
// }
// console.log(main(42));