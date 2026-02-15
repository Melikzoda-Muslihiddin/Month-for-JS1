// Task 1

// function mergeArrays(...arr) {
//     let res = []
//     arr.forEach(arr => {
//         arr.forEach(i => res.push(i))
//     })
//     return res
// }
// console.log(mergeArrays([15, 4], [2, 3],[5,7]));

// Task 2

// function findIndex(arr,num){
//     let n = -1
//     arr.forEach((el,i)=> {
//         if(el===num){
//             n = i
//         }
//     });
//     return n
// }
// console.log(findIndex([3,4,5,7,6], 5));

// Task 3

// function removeDuplicates(arr){
//     let res = []
//     arr.forEach(el => {
//         if(!res.includes(el)){
//             res.push(el)
//         }
//     });
//     return res
// }
// console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

// Task 4

// function removeNegatives(arr){
//     let res = []
//     arr.forEach(el => {
//         if(el>0){
//             res.push(el)
//         }
//     });
//     return res
// }
// console.log(removeNegatives([-1, -2, -3, -4, -5]));

// Task 5

// function calculateAverage(arr){
//     let res = 0
//     let cnt = 0
//     arr.forEach(el => {
//         res+=el
//         cnt++
//     });
//     return res/cnt
// }
// console.log(calculateAverage([2, 4, 6, 8, 10]));
