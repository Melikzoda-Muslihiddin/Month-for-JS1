// function main(str,n){
//     return str+str.at(-1).repeat(n-1)
// }
// console.log(main("Hello",3));

// Task 2

// function main(str){
//     return str.at(0)+str.at(-1)
// }
// console.log(main("ganesh"));

// Task 3

// function main(n){
//     if(typeof n == "number"){
//     return String(n)
//     }
//     return Number(n)
// }
// console.log(main("77"));

// task 4

// function main(n){
//     return n.at(-1)=="s"
// }
// console.log(main("change"));

// task 5

// function main(n){
//     return n.split("").reverse().join("").toUpperCase()
// }
// console.log(main("abc"));

// task 6

// function main(n){
//     let cnt = 1
//     let lt = n.split(",")
//     for(let i = 1; i < n.length; i++){
//         cnt *= i
//     }
//     return cnt
// }
// console.log(main("2,4,3"));

// task 7

// function main(n){
//     return n.split("-").length()
// }
// console.log(main("but-fet"));

// Task 8

// function main(a,b){
//     return a.includes(b)
// }
// console.log(main("abc", "bc"));

// task 9

// function main(a){
//     return a.includes(" ")
// }
// console.log(main("Hello World"));

// Task 10

// function main(n){
//     return "Hello " + n
// }
// console.log(main("General"));

// Task 11

// function main(str){
//     let l = str.length
//     let m = ~~(l/2)
//     return l % 2 == 0?str.at(m-1)+str.at(m):str.at(l/2)
// }
// console.log(main("test"));

// Task 12

// function main(n){
//     let m = n.split("")
//     for(let i = 0; i < m.length; i++){
//         if(m[i]==m[i+1]) return true
//     }
//     return false
// }
// console.log(main("loop"));

// Task 13

// function main(n){
//     return n.includes("Nemo")
// }
// console.log(main("Memo"));

// Task 14 

// function main(str){
//     let n = str.split(" ")
//     for(let i = 0; i < n.length; i++){
//         if(n[i].length >= 5){
//             n[i] = n[i].split("").reverse().join("")
//         }
//     }
//     return n.join(" ")
// }
// console.log(main("This is a lacipyt sentence."));

// Task 15

// function main(str){
//     let rev = ["a","e","u","i","o","A","U","O","I","E"]
//     let cnt = ""
//     for(let i = 0; i < str.length; i++){
//         if(rev.includes(str[i])){
//             cnt += "-" + str[i] + "-"
//         }
//         else {
//             cnt += str[i]
//         }
//     }
//     return cnt
// }
// console.log(main("Edabit"));


// Task 16

// function main(n){
//     let cnt = ""
//     for(let i = 1; i <= n; i++){
//         if(cnt<10){
//             cnt += "-" + i
//         }
//         else{
//             cnt += "-" + i.toString().split("").join("-")
//         }
//     }
//     return cnt.replace("-","")
// }
// console.log(main(12));

// Task 17

// function main(str){
//     return str == str.split("").reverse().join("")
// }
// console.log(main("mom"));

// Task 19

// function main(str){
//     let up = ""
//     let lw = ""
//     for(let i = 0; i < str.length; i++){
//         if(str[i] == str[i].toUpperCase()) {
//             up += str[i]
//         }
//         else if(str[i] == str[i].toLowerCase()){
//             lw += str[i]
//         }
//     }
//     return up + lw
// }
// console.log(main("hApPy"));

// Task 20

// function main(str){
//     return str.toString().split("").reverse().join("") + str
// }
// console.log(main(123));