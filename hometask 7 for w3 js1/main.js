// Task 1

// function at(a){
//     return a.at(1)
// }
// console.log(at([1,2,3]));

// Task 2

// function makePair(a,b){
//     return [a,b]
// }
// console.log(makePair(51,21));

// Task 3

// function reverse(arr){
//     return arr.reverse()
// }
// console.log(reverse([1,2,3,4]));

// Task 4

// function incrementItems(arr){
//     return arr.map(n => n + 1)
// }
// console.log(incrementItems([0,1,2,3]));

// function incrementItems(arr){
//     let arr1=[]
//     for(let i = 0; i < arr.length; i++){
//         arr1 += arr[i]+1
//     }
//     return arr1.split("")
// }
// console.log(incrementItems([0,1,2,3]));

// Task 5

// function getLastItem(arr){
//     return arr.pop()
// }
// console.log(getLastItem(["cat","dog","duck"]));

// Task 6

// function arrayToString(arr){
//     return arr.join("")
// }
// console.log(arrayToString([1,2,3,4,5,6]));

// Task 7

// function check(arr,ch){
//     return arr.includes(ch)
// }
// console.log(check([1,2,3,4,5,6],4));

// Task 8

// function findIndexs(arr,str){
//     return arr.indexOf(str)
// }
// console.log(findIndexs(["Red", "blue", "Blue", "Green"], "blue"))

// Task 9

// function concat(arr1,arr2){
//     return arr1.concat(arr2)
// }
// console.log(concat([1,2,3],[4,5,6]));

// Task 10

// function toNumberArray(arr){
//     return arr.map(Number)
// }
// console.log(toNumberArray(["9.4","4.2"]));

// Task 1

// function sumOfArray(arr){
//     return arr.reduce((a,b)=>a + b, 0 )
// }
// console.log(sumOfArray([2,4,6,8]));

// Task 2

// function maxNum(arr,max=0){
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i]>max){
//             max=arr[i]
//         }
//     }
//     return max
// }
// console.log(maxNum([3,8,1,6,2]));

// Task 3

// function evenCount(arr,cnt=0){
//     for(let i = arr[0]; i < arr.length; i++){
//         if(arr[i]%2==0){
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(evenCount([1,2,3,4,5,6]));

// Task 4

// function isPresent(arr,n){
//     return arr.includes(n)
// }
// console.log(isPresent([10,20,30,40,50],30));

// Task 5

// function arithmetic(arr,avg=0,cnt=0){
//     for(let i = 0; i < arr.length; i++){
//         cnt++
//         avg+=arr[i]
//     }
//     return avg/cnt
// }
// console.log(arithmetic([2,4,6,8]));

// let a = ["Alexander",24]
// let [name,age] = a
// console.log(`name : ${name}`)
// console.log(`age : ${age}`);

// function main(a,b,...c)
// {
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// console.log(main(1,2,3,4,5,6,7,8,9,10));

// Task 3 

// function main(arr,cnt=[]){
//     let cnt1 = []
//     for(let i = 0; i < arr.length; i++){
//         if(!cnt.includes(arr[i])){
//             cnt.push(arr[i])
//         }
//         else{
//             cnt1.push(arr[i])
//         }
//     }
//     return cnt1
// }
// console.log(main([1,2,2,3,4,4]));

// Task 1

// function main(arr,arr1,...arrn){
//     return arr.concat(arr1,...arrn)
// }
// console.log(main([1,2],[3,4],[5,6]))

// Task 2

// function findIndex(arr,n){
//     return arr.indexOf(n)
// }
// console.log(findIndex([1,2,3],2));

// Task 4

// function main(arr,cnt=[]){
//     let cnt1 = []
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i]>0){
//             cnt.push(arr[i])
//         }
//     }
//     return cnt
// }
// console.log(main([1,2,-2,3,4,-4]));

// Task 5

// function calculateAverage(arr,cnt=0,sum=0){
//     for(let i = 0; i < arr.length; i++){
//         cnt++
//         sum += arr[i]
//     }
//     return sum/cnt
// }
// console.log(calculateAverage([2,4,6,8,10]));


// Task 6

// function isPalindromeArray(arr){
//     return arr.join("")==arr.reverse().join("")
// }
// console.log(isPalindromeArray([1,2,1]));

// Task 7

// function arrBetween(a,b,arr,cnt=[]){
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i] > a && arr[i] < b){
//             cnt.push(arr[i])
//         }
//     }
//     return cnt
// }
// console.log(arrBetween(3,8,[1,5,95,0,4,7]));


// Task 8

// function sumArray(arr,sum=0){
//     for(let i = 0 ; i < arr.length; i++){
//         sum += arr[i]
//     }
//     return sum
// }
// console.log(sumArray([1,2,3,4,5]));

// task 9

// function arrayValuesTypes(arr,cnt=[]){
//     for(let i = 0; i < arr.length; i++){
//         cnt.push(typeof arr[i])
//     }
//     return cnt
// }
// console.log(arrayValuesTypes([21.1, "float", "array", ["I’m array"], true, 214]));

// Task 10

// function wordLengths(arr,cnt=[]){
//     for(let i = 0; i < arr.length; i++){
//         cnt.push(arr[i].length)
//     }
//     return cnt
// }
// console.log(wordLengths(["She", "sells", "seashells", "down", "by", "the"]));

// Task 11

// function checkSquareAndCube(arr){
//     let [a,b] = arr
//     return Math.cbrt(b)==Math.sqrt(a)
// }
// console.log(checkSquareAndCube([4,8]));

// Task 12

// function invertArray(arr,cnt=[]){
//     for(let i = 0; i < arr.length; i++){
//         cnt.push(arr[i]*-1)
//     }
//     return cnt
// }
// console.log(invertArray([1,2,-3,4,5]));

// Task 13

// function getMultipliedArr(arr){
//     return arr.map(n => n*2)
// }
// console.log(getMultipliedArr([2, 5, 3]));

// Task 14

// function sumFive(arr,sum=0){
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i]>5){
//             sum += arr[i]
//         }
//     }
//     return sum
// }
// console.log(sumFive([10, 12, 28, 47, 55, 100]));

// Task 15

// function filterArray(arr,sum=[]){
//     for(let i = 0; i < arr.length; i++){
//         Number(arr[i])
//         if(typeof (arr[i]) == 'number'){
//             sum.push(arr[i])
//         }
//     }
//     return sum
// }
// console.log(filterArray(["A", 0, "Edabit", 1729, "Python", "1729"]))