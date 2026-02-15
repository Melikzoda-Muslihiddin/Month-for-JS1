// Task 1

// function longestTime(h,m,s){
//     let hour = h*3600;
//     let minutes = m*60;

//     if(hour>minutes && hour>s){
//         return h;
//     }
//     else if(minutes>hour && minutes>s){
//         return m;
//     }
//     else {
//         return s;
//     }
// }
// console.log(longestTime(1,59,3598));

// Task 2 

// function same(num){
//     let a = Math.floor(num%10)
//     let b = Math.floor(num/10%10)
//     let c = Math.floor(num/100%10)
//     if(a==b || b==c || c==a){
//         return true  
//     }
//         return false
  
// }
// console.log(same(22))

// Task 3

// function largestSwap(num){
//     let num1 = Math.floor(num%10)
//     let num2 = Math.floor(num/10%10)
//     let allNum = num1*10+num2
//     return num>allNum 
// }
// console.log(largestSwap(12));


// Task 4

    // function addUp(num){
    //     let sum=0
    //     for(let i=num; i>=0; i--){
    //         sum+=i
    //     }
    //     return sum
    // }
    // console.log(addUp(4))

    // Task 5

    // function different(num1,num2,num3){
    //     if(num1==num2){
    //         return 3
    //     }
    //     if(num1==num3){
    //         return 2
    //     }
    //     if(num2==num3){
    //         return 1
    //     }
    // }
    // console.log(different(811,100,811));

    // Task 6

    // function evenNum(num1,num2){
    //     let sum=0
    //     if(num1>num2){
    //         for(let i = num2; i<=num1; i++){
    //             if(i%2==0){
    //                 sum+=i
    //             }
    //         }

    //     }
    //     if(num2>num1){
    //         for(let i = num1; i<=num2; i++){
    //             if(i%2==0){
    //                 sum+=i
    //             }
    //         }

    //     }
    //     return sum
    // }
    // console.log(evenNum(-14,-18));
    

    // Task 7

    // function manNum(num){
    //     for(let i = num; i > 0; i =  ~~(i/10)){
    //         let k = i % 10
    //         let max = -9
    //         let min = 9
    //         if(k>max){
    //             max = k
    //         }
    //         else if(k<min){
    //             min = k
    //         }
    //         return max + " " + min
    //     }
    // }
    // console.log(manNum(7896));
    

// Task 8

// function manNum(num){
    //     for(let i = num; i > 0; i =  ~~(i/10)){
    //         let k = i % 10
    //         let max = -9
    //         let min = 9
    //         if(k>max){
    //             max = k
    //         }
    //         else if(k<min){
    //             min = k
    //         }
    //         return max + " " + min
    //     }
    // }
    // console.log(manNum(7896));

// Task 9

    // function sumOfDigit(num){
    //     let sum = 0
    //     for (let i = 1; i<=num; i++)
    //     {
    //         sum += i
    //     }
    //     return sum
    // }
    // console.log(sumOfDigit(5));
    
    // Task 10

    // function prodDigits(num){
         
    //     let a1 = Math.floor(num%10)
    //     let a2 = Math.floor(num/10%10)
    //     let a3 = Math.floor(num/100%10)
    //     return a1*a2*a3
    // }
    // console.log(prodDigits(713))
    
    // Task 11

    // function isSymmetrical(n){
    //     let reverse = ""
    //     let original = n
    //     for(let i = n; i > 0; i = ~~(i/10)){
    //         let k = i % 10
    //         reverse += k
    //     }
    //     return original === +reverse
    // }
    // console.log(isSymmetrical(141))
    
    
    // Task 12

    // function addDigits(num){
    //     if(num>9 && num<100){
    //         let num1 = num % 10
    //         let num2 = num / 10 % 10
    //         let sumNum = num1 + num2
    //         if(sumNum<10){
    //             return Math.floor(sumNum)
    //         }
    //         else if(sumNum>9 && sumNum<100){
    //             let num1 = sumNum % 10
    //             let num2 = sumNum / 10 % 10
    //             let sumNum1 = num1 + num2
    //             return Math.floor(sumNum1)
    //         }
    //     }
    // }
    // console.log(addDigits(38));


    // Task 13 

    // function prime(num){
    //     let cnt = 0
    //     for(let i = num; i > 0; i--){
    //         if(Math.floor(i%2==0) || Math.floor(i%3==0) || Math.floor(i%num==0)){
    //             cnt++
    //         }
    //     }
    //     if(cnt<=2){
    //             return true
    //         }
    //     else if(cnt>2){
    //             return false
    //         }
    // }
    // console.log(prime(2));

    // Task 14
    
    // function factorial(num){
    //     let oneStep = 1
    //     for(let i = 1; i <= num; i++){ 
    //         oneStep *= i
    //     }
    //     return oneStep
    // }
    // console.log(factorial(4))
    

    // Task 15

    // function reverseDigits(num){
    //     let rev = ""
    //     for(let i = num; i > 0; i = ~~(i / 10)){
    //         let k = (i % 10)
    //         rev += k
    //     }
    //     return rev
        
    // }
    // console.log(reverseDigits(1234))

    // let n = 1234
    // let rev = ""
    // for(let i = n; i > 0; i = ~~(i / 10)){
    //     let k = i%10
    //     rev += String(k)
        
    // }
    // console.log((rev))
        