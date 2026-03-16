let str = ` hello `
let m = `Snoop dogg`
let der = str.concat(m," ","hi"," buy") // text yo kalimahora ba yakdigar payvast mekna
console.log(der); // concat faryod meknem output: hello hi by
console.log(str.at(1)); // index mo menavisem elementi indexmona nishon meta va adadi minusa niz qabul mekna va ay oxir hisob mekna
console.log(str.charAt(2)); // iram rangi at() kor mekna indexa megira elementa meta
console.log(str.indexOf("h")); // ira elementa metem indexsha moda meta
console.log(str.toLowerCase()); // hamai harfora mayda mekna 
console.log(str.toUpperCase("l")); // hamai harfora kalon mekna
console.log(str.trim()); // agar dar avval va oxiri text " " probel bosha hamura udalit mekna texti toza meta
console.log(str.includes("hello")); // i mekova agar hami text bosha `true` meta agar nabosha `false` meta 
console.log(str.replace("l","h")); // I YAK ZNACHENIYARA ALISH MENA // 2 parametr kabul mekna 1-um "h" hami znacheniyara meyova 2-um znacheniyara 
// metem "f" yakum yoftagiyora ba hami alish mena
console.log(str.replaceAll("l","f"));  // i rangi `str.replace` kor mena // I HAMAI ZNACHENIYAHOI YOFTAGISHA ALISH MENA
console.log(str.substring(1,4)); // 2 parametr kabul mekna ay parametri 1-um to parametri 2-um obrezat mekna metia 
console.log(str.substring(3)); // vakteki ya parametr menavisem po umolchayu ay avali text to parametri dodagimona mebra mepartiya mondagisha moda meta
console.log(str.slice(2,4)); // I RANGI `str.substring` KOR MEKNA NEKI YA YAKDIGAR 2 FARKIYAT DORAN  "1-um subtring adadi minusa namegira 
// prosto "0" meta slice bosha adadi minusara megiravu ay oxiri text hisob mekna" // "2-um farkiyat agar da slice hato kni misol: (ay 5 to 2) i prosto
//joi holi meta a substring bosha megira adadi "min" "max" muayan mekna "min" ay aval memona to "max" merava yane baaqlay" IYO BDAN FARQIYATOI slice kati substring
console.log(str.slice(-4,-1)); // da bolo hamasha guftm
console.log(str.split("")); // I metod stringa megira rangi array mekna // stringa hamai elementora jido mekna ["h","e","l","l","o"]
console.log(str.split(" ")); // I namudsh probela hamchun aval va oxiri elemnt hisob mekna "hello world" ==> ["hello", "world"]
console.log(str.split("-")); // I namudsh defisa hamchun aval va oxiri element hisob mekna "13-01-2026" ==> ["13","01","2026"]
console.log(str.join("")); // I metod jurai split bday split agar strokara array kna join() arraya stroka mekna ["h","e","l","l","o"] ==> "hello"
console.log(str.join("-")); // I namudsh arraya cherez znacheniyaye ki mo metem payvest mekna ["13","01","2026"] ==> "13-01-2026"
console.log(str.reverse()); // baroi chapa kadani stroka darkor mesha formulai shapa kni    // split("").reverse().join("") //