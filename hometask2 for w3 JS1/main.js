// Task 1

// function countDigits(num,cnt=0){
    
//     if(num<=0){
//         return cnt
//     }
//     if(num>0){
//         cnt++
//     }
//     return cnt = countDigits(num = ~~(num/10),cnt++)
// }
// console.log(countDigits(1204));

// Task 2

// function reverseNum(num,cnt=""){
//     if(num<=0){
//         return cnt
//     }
//     cnt += (num%10)
//     return reverseNum(num=~~(num/10),cnt=cnt)
// }
// console.log(reverseNum(9801));

// Task 3

// function fib(n){
//     if(n<=1){
//         return n
//     }
//     return fib(n-1)+fib(n-2)
// }
// console.log(fib(100));

// Task 4

// function sumEvenDigit(n,sum=0,e=0){
//     if(n<=0){
//         return sum
//     }
//     if(e%2==0){
//         sum += e
//     }
//     e = n%10
//     return sumEvenDigit(n=~~(n/10),sum,e)
// }
// console.log(sumEvenDigit(1234562));

// Task 5

// function isPalindrome(n){
//     function revese(num,res=0){
//         if(num==0){
//             return res
//         }
//         return revese(~~(num/10),res*10+(num%10))
//     }
//     return n == revese(n)
// }
// console.log(isPalindrome(121));

// Task 5.1

// function isPalindrome(n,rev=0,cnt=n) {
//     if (cnt==0) {
//         return n==rev
//     }
//     return isPalindrome(n,rev*10+(cnt%10),~~(cnt/10))
// }
// console.log(isPalindrome(121));
// console.log(isPalindrome(123));


// Task 6

// function sumOffDigit(n,sum=1;cnt=0){
//     if(n==0){
//         return sum
//     }
//     if(cnt%2!=0){
//         sum+=cnt
//     }
//     return sumOffDigit(n=~~(n/10),)
// }


// Task 7

// function countZero(num,cnt=0,num1=1){
//     if(num===0){
//         return cnt
//     }
//     if(num1===0){
//         cnt++
//     }
//     num1=num%10
//     return countZero(num=~~(num/10),cnt,num1)
// }
// console.log(countZero(1020300,2,0));

// Task 8


// function countZero(num,cnt=0,num1=1){
//     if(num===0){
//         return cnt
//     }
//     if(num1>cnt){
//         cnt = num1
//     }
//     num1=num%10//4
//     return countZero(num=~~(num/10),cnt,num1)
// }
// console.log(countZero(59241,3,4));

// Task 9

// function mulDigit(num){
//     if(num===0){
//         return 1
//     }
//     return (num%10)*mulDigit(~~(num/10))
// }
// console.log(mulDigit(123));

// Task 10

// function countVowels(str,cnt=0,i=str.length-1){
//     let v = "aeuioAEUIO"
//     if(i<0){
//         return cnt
//     }
//     if(v.includes(str[i])){
//         cnt++
//     }
//     return countVowels(str,cnt,i-=1)
// }
// console.log(countVowels("Hello"));

// Task 1

// function reverse(str,cnt="",i=str.length-1){
//     if(i<0) return cnt
//     cnt += str[i]
//     return reverse(str,cnt,i-=1)
// }
// console.log(reverse("JS"));

// Task 2

// function isPolindrome(str,cnt="",i=str.length-1){
//     if(i<0){
//         return str==cnt
//     }
//     cnt+= str[i]
//     return isPolindrome(str,cnt,i-=1)
// }
// console.log(isPolindrome("mom"));

// Task 3

// function countVowels(str,cnt=0,i=str.length-1){
//     let v = "aeuioAEUIO"
//     if(i<0){
//         return cnt
//     }
//     if(v.includes(str[i])){
//         cnt++
//     }
//     return countVowels(str,cnt,i-=1)
// }
// console.log(countVowels("Hello"));

// Task 4

// function removeChar(str,char,i=str.length-1,cnt=""){
//     if(i<0){
//         return cnt.split("").reverse().join("")
//     }
//     if(!str[i].includes(char)){
//         cnt+=str[i]
//     }
//     return removeChar(str,char,i-=1,cnt)
// }
// console.log(removeChar("banana","a"));

// Task 5

// function calcLength(str,cnt=0,i=str.length-1){
//     if(i<0){
//         return cnt
//     }
//     if(i>=0){
//         cnt++
//     }
//     return calcLength(str,cnt,i-=1)
// }
// console.log(calcLength("apple"));

// Task 6

// function replaceAll(str,a,b,cnt="",i=str.length-1){
//     if(i<0){
//         return cnt.split("").reverse().join("")
//     }
//     if(!str[i].includes(a)){
//         cnt += b
//     }countDigit
//     if(!str[i].includes(a)){
//         cnt += str[i]
//     }
//     return replaceAll(str,a,b,cnt,i-=1)
// }
// console.log(replaceAll("banana","a","o"));

// console.log((123455));

// function countDigit(num){
   
//     if(num===0) return 0;
    
    
//     return 1 + countDigit(Math.floor(num/10))
// }


// Task 1

// function factorial(n){
//     if(n==0)return 1
//     return n * factorial(n-1)
// }
// console.log(factorial(5));

// Task 2

// function sumTo(n,sum=0){
//     if(n===0) {
//         return 0
//     }
//     return sum += sumTo(n-1) * 1
// }
// console.log(sumTo(10));

// Task 1

// function fib(num){
// let f0 = 0
// let f1 = 1
// let fn = null
// for(let i = 2;i <= num; i++){
//     fn = f0 + f1
//     f0 = f1
//     f1 = fn
// }
// return fn
// }
// console.log(fib(6));