// All task for Week 2 in JavaScript 1

// Task 1

// function modifyLast(str,n){
//     return str + str.at(-1).repeat(n-1)
// }
// console.log(modifyLast("Hello",3));

// Task 2

// function firstLast(str){
//     return str.at(0)+str.at(-1)
// }
// console.log(firstLast("ganesh"));
// console.log(firstLast("shiva"));
// console.log(firstLast("vishnu"));

// Task 3

// function toInt(str){
//     return Number(str)
// }
// function toStr(num){
//     if(typeof num === 'number'){
//         return String(num)
//     }
//     return toInt(str)
// }
// console.log(toInt("77"));
// console.log(toStr(77) );
// console.log(toStr(532));

// Task 4

// function isPlural(str){
//     return str.at(-1) == "s"
// }
// console.log(isPlural("changes"));
// console.log(isPlural("change"));
// console.log(isPlural("dudes"));

// Task 5

// function reverseCapitalize(str){
//     return str.split("").reverse().join("").toUpperCase()
// }
// console.log(reverseCapitalize("abc"));
// console.log(reverseCapitalize("hellothere"));
// console.log(reverseCapitalize("input"));

/////////////////////////////////////////////////////////////////////////////////////

// Task 1

// function multiplyNums(str){
//     let l = str.split(",")
//     let dig = 1
//     for(let i = 0; i < l.length; i++){
//         dig *= l[i]
//     }
//     return dig
// }
// console.log(multiplyNums("1,2,3,4"));

// Task 2

// function numberSyllables(str){
//     return str.split("-").length
// }
// console.log(numberSyllables("beau-ti-ful"));

// Task 3

// function checkEnding(str,str1){
//     return str.includes(str1)
// }
// console.log(checkEnding("abc","bc"));

// Task 4

// function hasSpace(str){
//     return str.includes(" ")
// }
// console.log(hasSpace("hello world"));

// Task 5

// function helloName(name){
//     return "Hello " + name 
// }
// console.log(helloName("General"));

// Task 6

// function getMiddle(str){
//     let l = str.split("")
//     let len = l.length
//     if(len % 2 == 0) return l.at(len/2 - 1) + l.at(len/2)
//     return l.at(len/2)
// }
// console.log(getMiddle("testing"));

// Task 7

// function doubleLetter(str){
//     let res = ""
//     for(let i of str){
//         if(!res.includes()){
//             res += i
//         }
//     }
//     return res == str
// }
// console.log(doubleLetter("orange"));

// Task 8

// function findNemo(str){
//     let l = str.split(" ")
//     return l.includes("Nemo")?"I found Nemo at " + (l.indexOf("Nemo") + 1) + "!":"Not found Nemo"
// }
// console.log(findNemo("I am finding Nemo !"));

// Task 9 

// function reverse(str){
//     let l = str.split(" ")
//     let max = ""
//     for(let i = 0; i < l.length; i++){
//         if(l[i].length >= 5){
//             max += l[i].split(" ").reverse().join("") + " "
//         }
//         else {
//             max += l[i] + " "
//         }
//     }
//     return max
// }
// console.log(reverse("This is a typical .ecnetnes"));

// Task 10

// function dashed(str){
//     let m = "aeouiAEOUI"
//     let sum = ""
//     let l = str.split("")
//     for(let i = 0; i < l.length; i++){
//         if(m.includes(l[i])){
//             sum += "-" + l[i] + "-"
//         }
//         else sum += l[i]
//     }
//     return sum
// }
// console.log(dashed("Edabit"));

// Task 11

// function joinDigit(n){
//     let sum = ""
//     for(let i = 1; i <= n; i++){
//         if(i < 10){
//             sum += String(i).split("").join("-")
//         }
//         else if(i > 9){
//             sum += i
//         }
//     }
//     return sum.split("").join("-")
// }
// console.log(joinDigit(15));

// Task 12

// function checkPalindrome(str){
//     return str == str.split("").reverse().join("")
// }
// console.log(checkPalindrome("mom"));

// Task 13

// function charCount(n,str){
//     let l = str.replaceAll(n,",")
//     let m = l.split(",")
//     return m.length-1
// }
// console.log(charCount("b","big fat bubble"));

// Task 14

// function capToFront(str){
//     let l = str.split("")
//     let k = ""
//     let m = ""
//     for(let i = 0; i < l.length; i++){
//         if(l[i] == l[i].toUpperCase()){
//             k += l[i]
//         }
//         else m += l[i]
//     }
//     return k+m
// }
// console.log(capToFront("moveMENT"));

// Task 15

// function reverseAndNot(num){
//     let str = String(num)
//     let ch = str.split("").reverse().join("")
//     return ch+str
// }
// console.log(reverseAndNot(123456789));

//////////////////////////////////////////////////////////////////////////////////////////

// Task 1

// function isEmpty(n){
//     return n.length == 0
// }
// console.log(isEmpty(""));

// Task 2

// function concatName(name,sourname){
//     return sourname.concat(", " + name)
// }
// console.log(concatName("First","Last"));

// Task 3

// function oddOrEven(str){
//     return str.length % 2 == 0
// }
// console.log(oddOrEven("apples"));

// Task 4

// function isLastCharacterN(str){
//     return str.at(-1)=="n"
// }
// console.log(isLastCharacterN("Aiedn"));

// Task 5

// function repeatString(str,n){
//     if(typeof str == 'number') return "Not a string!!!"
//     else return str.repeat(n)
// }
// console.log(repeatString("Mubashir",2));

// Task 6

// function capitalLetters(str){
//     let l = str.split("")
//     let cnt = 0
//     for(let i = 0; i < l.length; i++){
//         if(l[i] == l[i].toUpperCase()){
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(capitalLetters("JMZWCneOTFLWYwBWxyFw"));

// Task 7

// function calculate(a,b,c){
//     if(c == "+"){
//         return a + b
//     }
//     if(c == "-"){
//         return a - b
//     }
//     if(c == "*"){
//         return a * b
//     }
//     if(c == "/"){
//         return a / b
//     }
//     if(c == "%"){
//         return a % b
//     }
// }
// console.log(calculate(5,5,"+"));

// Task 8

// function numberSyllables(str){
//     let l = str.split("-")
//     return l.length
// }
// console.log(numberSyllables("buf-fet"));

// Task 9

// function evenOddString(str){
//     let l = str.split("")
//     let j = ""
//     let t = ""
//     for(let i = 0; i< l.length; i++){
//         if(i % 2 == 0){
//             j+=l[i]
//         }
//         else t += l[i]
//     }
//     return j + " " + t
// }
// console.log(evenOddString("mubashir"));

// Task 10

// function potatoes(str){
//     let l = str.split("potato")
//     return l.length - 1
// }
// console.log(potatoes("potatopotato"));

// Task 11

// function detectWord(str){
//     let l = str.split("")
//     let m = ""
//     for(let i = 0; i < l.length; i++){
//         if(l[i] == l[i].toLowerCase()){
//             m += l[i]
//         }
//     }
//     return m
// }
// console.log(detectWord("UcUNFYGaFYFYGtNUH"));

///////////////////////////////////////////////////////////////////////////////////////////

// Task 1

// function doubleChar(str){
//     if(typeof str == 'number') return "Not a string"
//     let l = str.split("")
//     let cnt = ""
//     for(let i = 0; i < l.length; i++){
//         cnt += l[i].repeat(2)
//     }
//     return cnt
// }
// console.log(doubleChar("123"));

// Task 2

// function sevenBoom(str){
//     return str.includes("7")?"Boom!":"Not!"
// }
// console.log(sevenBoom("1,2,3,4,5,6,7,8"));

// task 3

// function removesNumbers(str){
//     let l = str.split("")
//     let t = ""
//     let k = ""
//     for(let i = 0; i < l.length; i++){
//         if(l[i] <= 9 || l[i] >= 0){
//             k += l[i]
//         }
//         else t += l[i]
//     }
//     return t
// }
// console.log(removesNumbers("mubashir1"));


// Task 4

// function reverse(str){
//     let l = str.split("")
//     let cnt = ""
//     for(let i = 0; i < l.length; i++){
//         if(l[i] == l[i].toUpperCase()){
//             cnt += l[i].toLowerCase()
//         }
//         else cnt += l[i].toUpperCase()
//     }
//     return cnt.split("").reverse().join("")
// }
// console.log(reverse("Hello World"));

// Task 5

// function unrepeated(str){
//     let l = str.split("")
//     let cnt = ""
//     for(let  i = 0; i < l.length; i++){
//         if(!cnt.includes(l[i])){
//             cnt += l[i]
//         }
//     }
//     return cnt
// }
// console.log(unrepeated("Hello"));

// Task 7

// function getSumOfDigit(num){
//     let str = String(num)
//     let l = str.split("")
//     let sum = 0
//     for(let i = 0; i < l.length; i++){
//         sum += Number(l[i])
//     }
//     return sum
// }
// console.log(getSumOfDigit(12345));

// Task 10 for Exam w2Js1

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
// console.log(main("hel45lo2 is hh24h"))