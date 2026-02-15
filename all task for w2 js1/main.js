// Task 1

// function main(str){
//     return str.length==1?false:true
// }
// console.log(main(""));

// Task 2

// function main(a,b){
//     return b.concat(" " + a)
// }
// console.log(main("First", "Last"));

// Task 3

// function main(str){
//     return str.length % 2==0
// }
// console.log(main("applens"));

// Task 4

// function main(str){
//     return str.at(-1)=="n"
// }
// console.log(main("Bertn"));

// Task 5

// function main(str,n){
//     return str.repeat(n)
// }
// console.log(main("Mubashir",2));

// Task 6

// function main(str){
//     let cnt = 0
//     let l = str.split("")
//     for(let i = 0; i < l.length; i++){
//         if(l[i] == l[i].toUpperCase()){
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(main("fvLzpxmgXSDrobbgMVrc"));

// Task 7

// function main(a,b,c){
//     if(c == "+"){
//     return a + b
//     }
//     if(c == "%"){
//     return a % b
//     }
//     if(c == "-"){
//     return a - b
//     }
//     if(c == "*"){
//     return a * b
//     }
// }
// console.log(main(4, 9, "+"));

// Taks 8

// function main(str){
//     return str.split("-").length
// }
// console.log(main("buf-fet"));

// Task 9

// function main(str){
//     let l = str.split("")
//     let toq = ""
//     let juf = ""
//     for(let i = 0; i < l.length; i++){
//         if(i % 2 == 0){
//             juf += l[i]
//         }
//         else {
//             toq += l[i]
//         }
//     }
//     return juf + " " + toq
// }
// console.log(main("mubashir"));

// Task 10

// function main(str){
//     let cnt = 0
//     if(str.includes("potato")){
//         cnt++
//     }
//     if(str.includes("potato")){
//         cnt++
//     }
//     return cnt
// }
// console.log(main("potatopotato"));

// Task 11

// function main(str){
//     let cnt = ""
//     let l = str.split("")
//     for(let i = 0; i < l.length; i++){
//         if(l[i] == l[i].toLowerCase()){
//             cnt += l[i]
//         }
//     }
//     return cnt
// }
// console.log(main("UcUNFYGaFYFYGtNUH"));

// Task 12

// function main(str){
//     let a = str.replaceAll("a","1")
//     let e = a.replaceAll("e","2")
//     let i = e.replaceAll("i","3")
//     let o = i.replaceAll("o","4")
//     let u = o.replaceAll("u","5")
//     return u
// }
// console.log(main("chembur"));

// Task 13

// function main(str){
//     let l = str.split("")
//     let cnt = ""
//     for(let i = 0; i < l.length; i++){
//         if(l[i]!="a" && l[i]!="b" && l[i]!="c"){
//             cnt += l[i]
//         }
//     }
//     if(cnt == str) return "null"
//     return cnt
// }
// console.log(main("helco warls"));

// Task 14

// function main(str,n){
//     return str.at(n)==str.at(n).toUpperCase()
// }
// console.log(main("taSK",2));

// Task 15

// function main(str){
//     let l = str.split("/")
//     return l.at(-1)
// }
// console.log(main("C:/Project/pil_tests/ascii/edabit.txt"));

// Task 16

// function main(str){
//     let l = str.split("")
//     let m = ""
//     let n = []
//     for(let i = 0; i < l.length; i++){
//         if(i%2==0){
//             m += l[i]
//         }
//         else if(i % 2 != 0) m += l[i] + '/'
//     }
//     if(m.length % 2 != 0){
//         m += "*"
//     }
//     return m.split("/")
// }
// console.log(main("mubashiro"));

// Task 16

// function main(str){
//     let cnt = 0
//     while(str[cnt] !== undefined){
//         cnt++
//     }
//     return cnt
// }
// console.log(main("Hello world"));

// Task 17

// function main(str){
//     let l = str.split("")
//     let cnt = ""
//     for(let i = l.length-1; i >= 0; i--){
//         let sum = ""
//         let d = ""
//         for(j = 0; j <= i; j++){
//             sum += l[i]
//             d += sum
//             sum = ""
//         }
//         cnt += d + "/"
//     }
//     return cnt.split("/").reverse()
// }
// console.log(main("happy"));

// Task 18

// function main(str){
//     let l = str.split("")
//     let cnt = ""
//     for(let i = 0; i < l.length; i++){
//         if(l.includes(l[i]) != cnt){
//             cnt += l[i]
//         }
//     }
//     return cnt
// }
// console.log(main("banana"));

// Task 19

// function toCamel(s) {
//   let r = "", u = false, i = 0;
//   while (s[i] !== undefined)
//     s[i] == " " || s[i] == "_" ? u = true : (r += u ? s[i].toUpperCase() : s[i].toLowerCase(), u = false),
//     i++;
//   return r;
// }
// console.log(toCamel("hello world"));

// Task 20

// function main(str){
//     let l = str.split("")
//     let cnt = ""
//     for(let i = 0; i < l.length; i++){
//         if(i % 2 == 0){
//             cnt += l[i]
//         }
//         else if(i % 2 != 0){
//             l[i] = "*"
//             cnt += l[i]
//         }
//     }
//     return cnt
// }
// console.log(main("karachi"));

// Task 21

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

// Task 22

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

// Task 23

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

// Task 24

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


// Task 25

// function main(str) {
//   return str.split("").map((a,b) => a.toUpperCase() + a.toLowerCase().repeat(b)).join("-")
// }
// console.log(main("mom"));
// console.log(main("absd"));

// Task 26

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

// Task 27 

// function main(str){
//     let l = str.split(" ")
//     let cnt = ""
//     for(let  i = 0; i < l.length; i++){
//         cnt += l[i].split("").reverse().join("") + " "
//     }
//     return cnt
// }
// console.log(main("javaScript is fun"));

// Task 28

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

// Task 29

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

// Task 30 

// function main(str){
//     let n = str.split(" ").join("")
//     let l = n.split("")
//     let cnt = 0
//     for(let i = 0; i < l.length; i++){
//         if(Number(l[i]) >= 0 || Number(l[i]) <= 9){
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(main("js2 is fun3 and cool"));

// Task 31

// function modifyLast(str,n){
//     return endLine = str + str.at(-1).repeat(n-1)
// }
// console.log(modifyLast("Hello", 3) );

// Task 32

// function firstLast(str){
//     return str = str.at(0)+str.at(-1)
// }
// console.log(firstLast("sanesa"))

// Task 33

// function toInt(n){
//     if(typeof(n)==='number'){
//         return String(n)
//     }
//     return Number(n)
// }
// console.log(toInt("77"));

// Task 34

// function isPlural(n){
//     return n.at(-1)==="s"
// }
// console.log(isPlural("changes"));

// Task 35

// function reverseCapitalize(n){
//     return n.split("").reverse().join("").toUpperCase()
// }
// console.log(reverseCapitalize("abc"));

// Task 36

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

// Task 37

// function numberSyllables(str){
//     return str.split("-").length
// }
// console.log(numberSyllables("but-fet"));

// Task 38

// function checkEnding(str,n){
//     return str.includes(n)
// }
// console.log(checkEnding("abc", "bc"));

// Task 39

// function hasSpace(str){
//     return str.includes(" ")
// }
// console.log(hasSpace("hello"));

// Task 40

// function helloName(str){
//     return "Hello" + " " + str
// }
// console.log(helloName("Gerald"));

// Task 42

// function getMiddle(str){
//     let l = str.length
//     let m = ~~(l/2)
//     return l % 2 == 0?str.at(m-1)+str.at(m):str.at(l/2)
// }
// console.log(getMiddle("test"));

// Task 43

// function doubleLetter(str){
//     for(let i = 0; i < str.length; i++){
//         if(str[i]===str[i+1]) return true
//     }
//     return false
// }
// console.log(doubleLetter("loop"));

// Task 44

// function findNemo(str){
//     let m = str.split(" ")
//     for(let i = 0; i < m.length; i++){
//         if(m[i]==="Nemo") return "I found Nemo at " + (i + 1) + "!"
//     }
//     return "Not found Nemo"
// }
// console.log(findNemo("I am finding Nemo !"));

// Task 45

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

// Task 46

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


// Task 47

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


// Task 48

// function checkPalindrome(str){
//     return str == str.split("").reverse().join("")
// }
// console.log(checkPalindrome("mom"));

// Task 49

// function charCount(n,str){
//     for(let i = 0)
// }

// Task 50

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

// Task 51

// function reverseAndNot(str){
//     return str.toString().split("").reverse().join("") + str
// }
// console.log(reverseAndNot(123));

// Task 52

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