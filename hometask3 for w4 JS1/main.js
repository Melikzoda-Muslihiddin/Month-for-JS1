// Task 1

// function halloween(str){
//     return str.includes("10/31") ? "Bonfire toffee" : "toffee"
// }
// console.log(halloween(("2013/10/31")));

// Task 2

// function centuryFromYear(n){
//     return Math.ceil((n/100))
// }
// console.log(centuryFromYear(1901));

// Task 3

// let  monthN
// "February","March","April","May","June","July","August","September","October","November","December"][n - 1];

// function monthName(n){
//     let arr = ["Junuary","February","March","April","May","June","July","August","September","October","November","December"]
//     return arr.at(n-1)
// }
// console.log(monthName(3));

// Task 4

// function afterNMonths(a,b){
//     return a + (~~(b/12))
// }
// console.log(afterNMonths(2020, 24));

// Task 5

// function formatDate(str){
//     return str.split("/").reverse().join("")
// }
// console.log(formatDate("11/12/2019"));

// Task 6

// function hasFriday13(moh, sol) {
//   return new Date(sol, moh - 1, 13).getDay() === 5;
// }
// console.log(hasFriday13(3, 2020));


// Task 7

// function timeForMilkAndCookies(date) {
//   return date.getMonth() === 11 && date.getDate() === 24;
// }

// Task 8

// function longestTime(h, m, s) {
//   const hS = h * 3600,
//     mS = m * 60;
//   return Math.max(hS, mS, s) === hS ? h : Math.max(hS, mS, s) === mS ? m : s;
// }

// Task 9
// function getDay(dateStr) {
//   return new Date(dateStr).toLocaleDateString("en-US", { weekday: "long" });
// }

// Task 10
// function days(month, year) {
//   return new Date(year, month, 0).getDate();
// }

// Task 11
// function isValidDate(d, m, y) {
//   const dt = new Date(y, m - 1, d);
//   return (
//     dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d
//   );
// }

// Task 12
// function convertDate(str) {
//   const d = new Date(str);
//   return [d.getMonth() + 1, d.getDate(), d.getFullYear()];
// }

// Task 13
// function palindromicDate(str) {
//   const [d, m, y] = str.split("/");
//   const a = d + m + y;
//   const b = m + d + y;
//   return (
//     a === a.split("").reverse().join("") && b === b.split("").reverse().join("")
//   );
// }

// Task 14
// function getDays(d1, d2) {
//   return Math.abs((d2 - d1) / 86400000);
// }

// Task 16
// function daysUntil2021(str) {
//   const d = new Date(str);
//   const end = new Date("01/01/2021");
//   return Math.abs((end - d) / 86400000) + " days";
// }

// Task 17
// function threeDaysAgo(date) {
//   const d = new Date(date);
//   d.setDate(d.getDate() - 3);
//   return d.toISOString().slice(0, 10);
// }

// Task 18
// function howUnlucky(year) {
//   let c = 0;
//   for (let m = 0; m < 12; m++) {
//     if (new Date(year, m, 13).getDay() === 5) c++;
//   }
//   return c;
// }

// Task 19
// function averageDate(arr) {
//   if (!arr.length) return null;
//   const avg = arr.reduce((s, d) => s + d.getTime(), 0) / arr.length;
//   return new Date(avg).toISOString();
// }

// Task 20
// function afterNDays(daysArr, n) {
//   const days = [
//     "Sunday",
//     "Monday",
//     "Tuesday",
//     "Wednesday",
//     "Thursday",
//     "Friday",
//     "Saturday",
//   ];
//   return daysArr.map((d) => days[(days.indexOf(d) + n) % 7]);
// }

// Task 21
// function formatDate(date) {
//   const p = (n) => String(n).padStart(2, "0");
//   return (
//     date.getFullYear() +
//     p(date.getMonth() + 1) +
//     p(date.getDate()) +
//     p(date.getHours()) +
//     p(date.getMinutes()) +
//     p(date.getSeconds())
//   );
// }

// Task 22
// function firstTuesdayOfTheMonth(year, month) {
//   const d = new Date(year, month - 1, 1);
//   while (d.getDay() !== 2) d.setDate(d.getDate() + 1);
//   return d.toISOString().slice(0, 10);
// }

// Task 23
// function longestStreak(arr) {
//   const dates = arr
//     .map((o) => new Date(o.date).getTime())
//     .sort((a, b) => a - b);
//   let max = 1,
//     cur = 1;
//   for (let i = 1; i < dates.length; i++) {
//     if (dates[i] - dates[i - 1] === 86400000) {
//       cur++;
//       max = Math.max(max, cur);
//     } else cur = 1;
//   }
//   return max;
// }

// Task 24
// function weekAfter(str) {
//   const d = new Date(str.split("/").reverse().join("-"));
//   d.setDate(d.getDate() + 7);
//   return d.toLocaleDateString("en-GB");
// }
