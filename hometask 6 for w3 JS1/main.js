// Task 1

// function makeCounter(n,cnt=0){
//     return () =>{
//         cnt+=n
//         return cnt
//     }
// }
// let counter = makeCounter(3)
// console.log(counter());
// console.log(counter());
// console.log(counter());

// Task 2

// function multiplier(n){
//     return m => {
//         return n * m
//     }
// }
// let multBy5 = multiplier(5)
// console.log(multBy5(2));
// console.log(multBy5(1));
// console.log(multBy5(10));

// Task 3

// function createSum(sum=0){
//     return m => {
//         sum+=m
//         return sum
//     }
// }
// let sum = createSum()
// console.log(sum(5));
// console.log(sum(10));
// console.log(sum(-3));

// Task 4

// function limitCalls(n,cnt=0){
//     return () => {
//         cnt++
//         if(cnt>n){
//             return "Blocked"
//         }
//         return "Called"
//     }
// }
// let limited = limitCalls(2)
// console.log(limited());
// console.log(limited());
// console.log(limited());

// Task 5

// function stringBuilder(str){
//     return str1 => {
//         str += str1
//         return str
//     }
// }
// const text = stringBuilder("Hello")
// console.log(text("World"));
// console.log(text("!"));

// Task 6

// function createPassword(pas){
//     return check => {
//         return check == pas
//     }
// }
// let check = createPassword("1234")
// console.log(check("1111"));
// console.log(check("1234"));

// Task 7

// function switcher(cnt=0){
//     return () => {
//         cnt++
//         if(cnt%2==0){
//             return "OFF"
//         }
//         return "ON"
//     }
// }
// let toggle = switcher()
// console.log(toggle());
// console.log(toggle());
// console.log(toggle());

// Task 8

// function createLabel(str,cnt=0){
//     return () =>{
//         cnt++
//         return str + cnt
//     }
// }
// let label = createLabel("Item")
// console.log(label());
// console.log(label());
// console.log(label());
// console.log(label());

// Task 9

// function range(a,b){
//     return (n) => {
//         while(a<=b){
//             a++
//             if(a==n){
//                 return true
//             }
//         }
//         return false
//     }
// }
// let isValid = range(10,20)
// console.log(isValid(15));
// console.log(isValid(25));

// Task 10

// function secretCode(pass){
//     return checkPass => {
//         if(checkPass===pass){
//             return "correct"
//         }
//         return "wrong"
//     }
// }
// let secret = secretCode("abc")
// console.log(secret("ab"));
// console.log(secret("abc"));
// console.log(secret("abs"));

// DP Task 1

// function createStepAuth(a,b,c){
//     return n => {
//         if(n===a){
//             return true
//         }
//         if(n===b){
//             return true
//         }
//         if(n===c){
//             return true
//         }
//         return false
//     }
// }
// let auth = createStepAuth("111","222","333")
// console.log(auth("111"));
// console.log(auth("222"));
// console.log(auth("333"));
// console.log(auth("000"));

// Task 2

// function createDigitWatcher(str,cnt=""){
//     return text => {
//         cnt+=text
//         if(cnt===str){
//             return true
//         }
//         if(cnt.length>=3){
//             cnt=""
//         }
//         return false
//     }
// }
// let w = createDigitWatcher("404")
// console.log(w("4"));
// console.log(w("0"));
// console.log(w("0"));
// console.log(w("4"));
// console.log(w("0"));
// console.log(w("4"));

// Task 3

// function createRollingAverage(avg=0,cnt=0){
//     return n => {
//         cnt++
//         avg += n
//         return avg/cnt
//     }
// }
// let avg = createRollingAverage()
// console.log(avg(10));
// console.log(avg(20));

// Task 4

// function createPasswordChecker(str,n,cnt=0){
//     return pass => {
//         cnt++
//         if(pass===str && cnt<n){
//             return true
//         }
//         return false
//     }
// }
// let check = createPasswordChecker("9999",3)
// console.log(check("0000"));
// console.log(check("9999"));

// Task 5

// function createLevelSystem(xp,cnt=1){
//     return (xp1=0)=> {
//         xp += xp1
//         if(xp>=100){
//             xp=xp-100
//             cnt++
//             return `level ${cnt} , xp${xp}`
//         }
//         return `level ${cnt} , xp${xp}`
//     }
// }
// let xp = createLevelSystem(0)
// console.log(xp(30));
// console.log(xp(40));
// console.log(xp(50));