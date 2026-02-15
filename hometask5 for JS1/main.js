// Task 1

// function modifyLast(str,n){
//     return endLine = str + str.at(-1).repeat(n-1)
// }
// console.log(modifyLast("Hello", 3) );
// console.log(modifyLast("hey", 6));
// console.log(modifyLast("excuse me what?", 5));

// Task 2

// function firstLast(str){
//     return str = str.at(0)+str.at(-1)
// }
// console.log(firstLast("sanesa"))
// console.log(firstLast("lhivo"))
// console.log(firstLast("mishnm"))

// Task 3

// function toInt(n){
//     if(typeof(n)==='number'){
//         return String(n)
//     }
//     return Number(n)
// }
// console.log(toInt("77"));
// console.log(toInt(77));
// console.log(toInt(532));

// Task 4

// function isPlural(n){
//     return n.at(-1)==="s"
// }
// console.log(isPlural("changes"));
// console.log(isPlural("change"));
// console.log(isPlural("dudes"));

// Task 5

// function reverseCapitalize(n){
//     return n.split("").reverse().join("").toUpperCase()
// }
// console.log(reverseCapitalize("abc"));
// console.log(reverseCapitalize("hellothere"));
// console.log(reverseCapitalize("input"));

// Task 1 for file 2

// function multiplyNums(arr){
//     let num1 = arr.replaceAll(",","")
//     let num = num1.split("").join("")
//     let dig = 1
//     for(let i = num; i > 0; i = ~~(i/10)){
//         let k = Number(i%10)
//         dig *= k
//     }
//     return dig
// }
// console.log(multiplyNums("2,3"));
// console.log(multiplyNums("1,2,3,4"));
// console.log(multiplyNums("54,75,453,0"));

// Task 2 for file 2

// function numberSyllables(str){
//     return str.split("-").length
// }
// console.log(numberSyllables("but-fet"));
// console.log(numberSyllables("beau-ti-ful"));
// console.log(numberSyllables("on-o-mat-o-poe-ai"));

// Task 3 for file 2

// function checkEnding(str,n){
//     return str.includes(n)
// }
// console.log(checkEnding("abc", "bc"));
// console.log(checkEnding("abc", "d"));
// console.log(checkEnding("feminine", "nine"));

// Task 4 for file 2

// function hasSpace(str){
//     return str.includes(" ")
// }
// console.log(hasSpace("hello"));
// console.log(hasSpace("hello, word"));
// console.log(hasSpace(" "));

// Task 5 for file 2

// function helloName(str){
//     return "Hello" + " " + str
// }
// console.log(helloName("Gerald"));
// console.log(helloName("Said"));
// console.log(helloName("Falony"));

// Task 6 for file 2

// function getMiddle(str){
//     let l = str.length
//     let m = ~~(l/2)
//     return l % 2 == 0?str.at(m-1)+str.at(m):str.at(l/2)
// }
// console.log(getMiddle("test"));
// console.log(getMiddle("testing"));
// console.log(getMiddle("A"));

// Task 7 for file 2

// function doubleLetter(str){
//     for(let i = 0; i < str.length; i++){
//         if(str[i]===str[i+1]) return true
//     }
//     return false
// }
// console.log(doubleLetter("loop"));
// console.log(doubleLetter("yummy"));
// console.log(doubleLetter("orange"));

// Task 8 for file 2

// function findNemo(str){
//     let m = str.split(" ")
//     for(let i = 0; i < m.length; i++){
//         if(m[i]==="Nemo") return "I found Nemo at " + (i + 1) + "!"
//     }
//     return "Not found Nemo"
// }
// console.log(findNemo("I am finding Nemo !"));
// console.log(findNemo("Nemo is me"));
// console.log(findNemo("I am Nemo"));
// console.log(findNemo("I am Memo"));

// Task 9 for file 2

// function reverse(str){
//     let n = str.split(" ")
//     let res = ""
//     for(let i = 0; i < n.length; i++){
//         if(n[i].length >= 5){
//             n[i] = n[i].split("").reverse().join("")
//         }
//     }
//     return n.join(" ")
    
// }
// console.log(reverse("Reverse"));
// console.log(reverse("This is a lacipyt sentence."));
// console.log(reverse("The dog is big"));

// Task 10 for file 2

// function dashed(str){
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
// console.log(dashed("Edabit"));
// console.log(dashed("Carpe Diem"));
// console.log(dashed("Fight for your right to party!"));


// Task 11 for file 2

// function joinDigit(n){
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
// console.log(joinDigit(4));
// console.log(joinDigit(11));
// console.log(joinDigit(15));


// Task 12 for file 2

// function checkPalindrome(str){
//     return str == str.split("").reverse().join("")
// }
// console.log(checkPalindrome("mom"));
// console.log(checkPalindrome("scary"));
// console.log(checkPalindrome("reviver"));

// Task 13 for file 2

// function charCount(n,str){
//     for(let i = 0)
// }

// Task 14 for file 2

// function capToFront(str){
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
// console.log(capToFront("hApPy"));
// console.log(capToFront("moveMENT"));
// console.log(capToFront("shOrtCAKE"));

// Task 15 for file 2

// function reverseAndNot(str){
//     return str.toString().split("").reverse().join("") + str
// }
// console.log(reverseAndNot(123));
// console.log(reverseAndNot(152));
// console.log(reverseAndNot(123456789));

// function reverse(str){
//     let stl = str.split(" ")
//     for(let i = 0; i < stl.length; i++){
//         if(stl[i].length >= 5){
//             stl[i] = stl[i].split("").reverse().join("")
//         }
//     }
//     return stl.join(" ")
    
// }
// console.log(reverse("Reverse"));
// console.log(reverse("This is a lacipyt sentence."));
// console.log(reverse("The dog is big"));