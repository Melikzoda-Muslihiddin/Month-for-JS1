// Task 1

// function halloween(str){
//     return str.includes("10/31") ? "Bonfire toffee" : "toffee"
// }
// console.log(halloween(("2013/10/31")));

// Task 2

// function centuryFromYear(year){
//     return Math.ceil(year/100)
// }
// console.log(centuryFromYear(2005));

// Task 3

// function monthName(num){
//     let mounth = {
//         1:"Junuary",
//         2:"february",
//         3:"march",
//         4:"april",
//         5:"may",
//         6:"jubn",
//         7:"july",
//         8:"august",
//         9:"september",
//         10:"october",
//         11:"november",
//         12:"december",
//     }
//     return mounth[num]
// }
// console.log(monthName(3));

// Task 4

// function afterNMonths(year,mon){
//     return year + (~~(mon/12))
// }
// console.log(afterNMonths(2020, 24));

// Task 5

// function formatDate(str){
//     return str.split("/").reverse().join("")
// }
// console.log(formatDate("11/12/2019"));

// Task 6

// function hasFriday13(n,num){
//     let date = new Date(num,n-1,13)
//     return date.getDay()===5
// }
// console.log(hasFriday13(3,2020));

// Task 7

// function timeForMilkAndCookies(data){
//     return data.getDate()===24 && data.getMonth()===11
// }
// console.log(timeForMilkAndCookies(new Date(3000, 11, 24)));

// Task 8

// function longestTime(h,m,s){
//     let hr = h * 3600
//     let min = m * 60
//     if(hr>=min && hr>=s){
//         return h
//     }
//     if(hr<=min && min>=s){
//         return m
//     }
//     else return s
// }
// console.log(longestTime(1, 59, 3598));

// Task 9

// function getDay(date){
//     let day = new Date(date).getDay()
//     let week = {
//         1:"Yakshanbe",
//         2:"Dushanbe",
//         3:"Seshanbe",
//         4:"Chorshanbe",
//         5:"Panjshanbe",
//         6:"Juma",
//         7:"Shanbe"
//     }
//     return week[day]
// }
// console.log(getDay("12/08/2011"));

// Task 10

// function days(mounth,year){
//     return new Date(year,mounth,0).getDate()
// }
// console.log(days(2, 2018) );

// Task 11

// function isValidDate(month,day,years){
//     let days = new Date(years,month,day).getDate()
//     return [
//         days.getFullYear() == years &&
//         days.getMonth() == month &&
//         days.getDate() == years
//     ]
// }
// console.log(isValidDate(35, 2, 2020));