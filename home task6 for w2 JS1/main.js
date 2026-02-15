// Task 1

// function main(n){
//     let l = n.split("")
//     let m = ""
//     for(let i = 0; i < l.length; i++){
//         m += l[i] + l[i]
//     }
//     return m
// }
// console.log(main("String"));

// function doubleChar(n){
//     let res = ""
//     if(typeof n == "number"){
//         return "Not a string"
//     }
//     for(let i of n){
//         res += i + i
//     }
//     return res
// }
// console.log(doubleChar("String"));
// console.log(doubleChar("ApplLe"));
// console.log(doubleChar(21));


// Task 2

// function main(str){
//     let rev = str.split(",")
//     let rever = rev.join("").split("")
//     for(let i = 0; i < rever.length; i++){
//         if(Number(rever[i]) === 7){
//             return "Boom!"
//         }
//     }
//     return"Not!"
// }
// console.log(main("1,2,3,4,5,6,7,8"));
// console.log(main("3,2,5,6"));
// console.log(main("2,55,60,917,86"));

// function main(str){
//     return str.includes("7") ? "Boom!" : "Not!"
// }
// console.log(main("2,55,60,97,86"));


// Task 3

// function removesNumbers(str) {
//     let rev = str.split("")
//     let cnt = ""   
//     for (let i = 0; i < rev.length; i++) {
//         if (isNaN(rev[i]) || rev[i] === " ") {
//             cnt += rev[i]
//         }
//     }
//     return cnt
// }
// console.log(removesNumbers("mubashir1"));  
// console.log(removesNumbers("12ma23t"));     
// console.log(removesNumbers("el1di4y5a"));   

// Task 4

// function reverse(str){
//     let rev = str.split("")
//     let cnt = ""
//     for(let i = 0; i < rev.length; i++){
//         if(rev[i].toLowerCase() === rev[i]){
//             cnt += rev[i].toUpperCase()
//         }
//         else if(rev[i].toUpperCase() === rev[i]){
//             cnt += rev[i].toLowerCase()
//         }
//     }
//     return cnt.split("").reverse().join("")
// }
// console.log(reverse("Hello World"));
// console.log(reverse("reverse"));
// console.log(reverse("RaDaR"));


// Task 5

    // function unrepeated(str){
    //     let rev = str.split("")
    //     let cnt = ""
    //     for(let i = 0; i < rev.length; i++){
    //         if(!cnt.includes(rev[i])){
    //             cnt += rev[i]
    //         }
    //     }
    //     return cnt
    // }
    // console.log(unrepeated("hello"));
    // console.log(unrepeated("aaaaa"));
    // console.log(unrepeated("WWE!!!"));

// Task 7

// function getSumOfDigit(num){
//     let rev = num.toString().split("")
//     let sum = 0
//     for(let i = 0; i < rev.length; i++){
//         sum += Number(rev[i])
//     }
//     return sum
// }
// console.log(getSumOfDigit(12345));
// console.log(getSumOfDigit (98765));

// Task 8

// function sumCubes(n){
//     let sum = 0
//     for(let i = 1; i <= n; i++){
//         sum += i**3
//     }
//     return sum
// }
// console.log(sumCubes(3));

// Task 9

// function factFact(n){
//     let dig = 1
//     for(let i = 1; i <= n; i++){
//         let res = 1
//         for(let j = 1; j <= i; j++){
//             res *= j
//         }
//         dig *= res
//     }
//     return dig
// }
// console.log(factFact(4));

// Task 10

// function longestWord(str){
//     let l = str.split(" ")
//     let max = l[0]
//     for(let i = 1; i < l.length; i++){
//         if(l[i].length > max.length){
//             max = l[i]
//         }
//     }
//     return max
// }
// console.log(longestWord("Hello darkness my old friend"));

// Task 9 

// function factFact(n){
//     let dig = 1
//     for(let i = 1; i <= n; i++){//i = 3
//         let res = 1
//         for(let  j = 1; j <= i; j++){//3
//             res *= j//=1
//         }
//         dig *= res//24
//     }
//     return dig
// }
// console.log(factFact(4));
// console.log(factFact(5));
// console.log(factFact(6));