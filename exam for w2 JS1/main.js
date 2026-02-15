// Task 1

// function main(str){
//     if(typeof (str) == 'number'){
//         return "Not a string"
//     }
//     let l = str.split("")
//     let cnt = ""
    
//     for(let i = 0; i < l.length; i++){
//         cnt += l[i] + l[i]
//     }
//     return cnt
// }
// console.log(main("String"));
// console.log(main(12));

// Task 2

// function main(str){
//     let l = str.split("")
//     let j = ""
//     let t = ""
//     for(let i = 0; i <l.length; i++){
//         if(i%2==0){
//             j+=l[i]
//         }
//         else{
//             t+=l[i]
//         }
//     }
//     return j + " " + t
// }
// console.log(main("abcdef"));

// Task 3

// function main(str){
//     let l = str.split("")
//     let cnt = ""
//     for(let i = 0; i < l.length; i++){
//         if(i%2==0){
//             cnt+=l[i]
//         }
//         else{
//             cnt+=l[i].toUpperCase()
//         }
//     }
//     return cnt
// }
// console.log(main("javascript"));

// Task 4

// function main(str) {
//   let res = ""
//   for (let l of str) {
//     if (!res.includes(l)) {
//         res += l
//     }
//   }
//   return res
// }
// console.log(main("programming"));


// Task 5

// function main(str) {
//   return str.split("").map((a,b) => a.toUpperCase() + a.toLowerCase().repeat(b)).join("-")
// }
// console.log(main("mom"));
// console.log(main("absd"));

// Task 6

// function main(str){
//     let l = str.split("")
//     let cnt = ""
//     let n = ""
//     for(let i = 0; i < l.length; i++){
//         if(Number(l[i]) >= 0 || Number(l[i]) <= 9){
//             n+=l[i]
//         }
//         else if(typeof l[i] == 'string'){
//             cnt+=l[i]
//         }
//     }
//     return cnt
// }
// console.log(main("12ma23t"));

// Task 7 

// function main(str){
//     let l = str.split(" ")
//     let cnt = ""
//     for(let  i = 0; i < l.length; i++){
//         cnt += l[i].split("").reverse().join("") + " "
//     }
//     return cnt
// }
// console.log(main("javaScript is fun"));

// Task 8

// function main(str){
//     let n = str.split(" ").join("")
//     let l = n.split("")
//     let vow = "aeoui"
//     let v = 0
//     let c = 0
//     for(let i = 0; i < l.length; i++){
//         if(vow.includes(l[i])){
//             v++
//         }
//         else {
//             c++
//         }
//     }
    
//     return "vowels: " + v +", "+"consonants: " + c
// }
// console.log(main("hello world"));

// Task 9

// function main(a,b){
//     let l = ""
//     for(let i = 1; i <= b; i++){
//         l += i
//     }
//     let cnt = 0
//     for(let i = 0; i < l.length; i++){
//         if(l[i] == a) {
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(main(3,30));
// console.log(main(5,25));

// Task 10 

// function main(str) {
//     let cnt = 0
//     let arr = str.split(" ")
//     for(let i = 0; i < arr.length; i++) {
//         for(let j = 0; j < arr[i].length; j++) {
//             if(arr[i][j] >= 0 && arr[i][j] <= 9){
//                 cnt++
//                 break
//             }
//         }
//     }
//     return cnt
// }
// console.log(main("hel45lo2 is hh24h"));