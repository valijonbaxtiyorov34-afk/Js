// 1-masala
function ortachaQiymat(arr) {
    if (arr.length === 0) return 0;
    const yigindi = arr.reduce((sum, num) => sum + num, 0);
    return yigindi / arr.length;
}
console.log("1-masala:", ortachaQiymat([10, 20, 30, 40])); 


// 2-masala
function raqamlarYigindisi(son) {
    return Math.abs(son)
        .toString()
        .split('')
        .reduce((sum, raqam) => sum + parseInt(raqam), 0);
}
console.log("2-masala:", raqamlarYigindisi(1234)); // 10


// 3-masala
function boshHarfKatta(str) {
    return str
        .split(' ')
        .map(soz => soz.charAt(0).toUpperCase() + soz.slice(1))
        .join(' ');
}
console.log("3-masala:", boshHarfKatta("salom hammaga")); // 


// 4-masala
function sozlarUzunligi(str) {
    return str.split(' ').map(soz => soz.length);
}
console.log("4-masala:", sozlarUzunligi("salom hammaga nima gaplar qalay")); // [5, 7, 4, 6, 5]


// 5-masala
function raqamlarniAjratish(str) {
    const natija = str.match(/\d+/g);
    return natija ? natija.map(Number) : [];
}
console.log("5-masala:", raqamlarniAjratish("sa3lom55 nima")); // [3, 55]


// 6-masala
function obyektniOzgartirish(arr, kalit, yangiQiymat) {
    return arr.map(obj => ({ ...obj, [kalit]: yangiQiymat }));
}
const odamlar = [{ ism: "Ali", yosh: 20 }, { ism: "Vali", yosh: 25 }];
console.log("6-masala:", obyektniOzgartirish(odamlar, "yosh", 30)); 


// 7-masala
function obyektSonlarOrtachasi(arr, kalit) {
    if (arr.length === 0) return 0;
    const yigindi = arr.reduce((sum, obj) => sum + (obj[kalit] || 0), 0);
    return yigindi / arr.length;
}
const mahsulotlar = [{ nom: "Olma", narx: 100 }, { nom: "Banan", narx: 200 }];
console.log("7-masala:", obyektSonlarOrtachasi(mahsulotlar, "narx")); // 150


// 8-masala
function raqamBormi(str) {
    const tekshirish = /\d/.test(str);
    return tekshirish ? "raqam bor" : "raqam yo'q";
}
console.log("8-masala:", raqamBormi("salom2026")); // "raqam bor"
console.log("8-masala (aks holda):", raqamBormi("salom")); // "raqam yo'q"


// 9-masala
function toqlarniOchirish(arr) {
    return arr.filter(num => num % 2 === 0);
}
console.log("9-masala:", toqlarniOchirish([1, 2, 3, 4, 5, 6])); // [2, 4, 6]


// 10-masala
function juftlarniOchirish(arr) {
    return arr.filter(num => num % 2 !== 0);
}
console.log("10-masala:", juftlarniOchirish([1, 2, 3, 4, 5, 6])); // [1, 3, 5]
