// Task 1

// function halloween(str){
//     if(str.getDate()===31 && str.getMonth()+1===10) return "Bonfire toffee"
//     else return false
// }
// console.log(halloween(new Date("2013/10/31")));

// Task 2

// function centuryFromYear(year){
//     return Math.ceil(year/100)
// }
// console.log(centuryFromYear(1900));

// Task 3

// function monthForYear(num){
//     let month = ["Junuary","February","Mart","April","May","June","July","August","September","October","November","December"]
//     return month[num-1]
// }
// console.log(monthForYear(3));

// Task 4

// function afterNMonths(year,month){
//     return year+(~~(month/12))
// }
// console.log(afterNMonths(2020, 24));

// Task 5

// function formatDate(str){
//     return str.split("/").reverse().join("")
// }
// console.log(formatDate("11/12/2019"));

// Task 6

// function hasFriday13(month,year){
//     let date = new Date(year,month-1,13)
//     return date.getDay()===5
// }
// console.log(hasFriday13(3, 2020));


// Task 7

// function timeForMilkAndCookies(data){
//     return data.getDate()===24 && data.getMonth()===11
// }
// console.log(timeForMilkAndCookies(new Date(2013, 11, 24)));

// Task 8

// function longestTime(h,min,sec){
//     if(h*3600>sec && h*3600>min*60) return h
//     else if(h*3600<min*60 && sec<min*60) return min
//     return sec
// }
// console.log(longestTime(1, 59, 3698));

// Task 9

// function getDay(str){
//     let week = ["Якшанбе", "Душанбе", "Сешанбе", "Чоршанбе", "Панҷшанбе", 'Ҷумъа' , "Шанбе"]
//     return week[str.getDay()]
// }
// console.log(getDay(new Date("12/07/2016")));

// Task 10

// function days(month,year){
//     let date = new Date(year,month,0)
//     return date.getDate()
// }
// console.log(days(2, 2020));

// Task 11

// function isValidDate(date,month,year){
//     return date<=31 && year>0 && month<=12
// }
// console.log(isValidDate(35, 2, 2020));

// Task 12

function convertDate(str){
    
}