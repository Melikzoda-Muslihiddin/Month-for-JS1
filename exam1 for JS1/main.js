// 1

    // function main(n){
    //     let b = ""
    //     for(let i = n; i > 0; i = ~~(i / 10)){
    //         let k = i % 10
    //         b += k
    //     }
    //     let a = ""
    //     for(let i = b; i > 0; i = ~~(i / 10)){
    //         let k = Math.floor((i % 10) * 2)
    //         a += k
            
    //     }
    //     return +a
    // }
    // console.log(main(425));

// 2

    // function main(a,b){
    //     let max = Math.max(a,b)
    //     let min = Math.min(a,b)
    //     let sum = 0
    //     for(let i = min; i <= max; i++){
    //         if(i % 2 == 0){
    //             sum += i
    //         }
    //     }
    //     return sum
    // }
    // console.log(main(-10,-4));
    
//  3

    // function main(n){
    //     return n == 0 ? 0 : (1+(n*1)%9)
    // }
    // console.log(main(39));
    
// 4

// function main(n){
//     let sum = 0
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k = Math.floor(i % 10)
//         if(k%2==0){
//             sum += k
//         }
//     }
//     return sum
// }
// console.log(main(123454));

// 5

// function main(n){
//     let z = " "
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k =i % 10
//         z += k
//     }
//     let sum1 = 1
//     for(let i = z; i > 0; i = ~~(i / 10)){
//         let k = i % 10
//         sum1 *= k
//     }
//     let sum2 = 0
//     for(let i = z; i > 0; i = ~~(i / 10)){
//         let k =i % 10
//         sum2 += k
//     }
//     return sum1 - sum2
// }
// console.log(main(234));

// 6 

// function main(n){
//     let sev = 0
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k = Math.floor(i % 10)
//         if(k==7){
//             sev++
//         }
//     }
//     return sev
// }
// console.log(main(707771));

// 7

    // function main(a,b){
    //     let min = Math.min(a,b)
    //     let max = Math.max(a,b)
    //     let all = 0
    //     for(let i = min; i <= max; i++){
    //         if(i%2==0 && i%3==0){
    //             all++
    //         }
    //     }
    //     return all
    // }
    // function main(n){
    //     let res = ""
    //     let str = n + ""
    //     for(let i = n; i > str.length; i++){
    //         res += str * 2
    //     }
    //     return +res
    // }
    // console.log(main(1,20))

// 8

    // function main(n){
    //     let cnt = ""
    //     for(let i = n; i > 0; i = ~~(i /10)){
    //         let k = ~~(i % 10)
    //         cnt += k
    //     }
    //     return cnt
    // }
    // console.log(main(5410));
    // console.log(main(8643));
    // console.log(main(920));
    

// 9

    // function main(n){
    //     let cnt = ""
    //     let cnt3 = 0
    //     for(let i = n; i > 0; i = ~~(i /10)){
    //         let k = ~~(i % 10)
    //         cnt += k
    //         cnt3++
    //     }
    //     let cnt1 = ""
    //     let cnt2 = 0
    //     for(let i = cnt; i > 0; i = ~~(i /10)){
    //         let k = ~~(i % 10)
    //         cnt1 += k
    //         cnt2++
    //     }
    // }
    // console.log(main(57362));
    // console.log(main(11123));
    

// 10 

// function main(n){
//     let cnt = 0
//     let sum = 0
//     for(let i = n; i > 0; i = ~~(i / 10)){
//         let k = Math.floor(i % 10)
//         cnt++
//         sum += k
//     }
//     return all = sum / cnt
// }
// console.log(main(42));