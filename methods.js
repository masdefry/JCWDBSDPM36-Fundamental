/*
    METHODS : Fungsi bawaan dari Javascript untuk membantu manipulasi data
*/

/* STRING */
// .slice   : Memotong suatu karakter tertentu
var fullName = 'Defryan';
console.log(fullName.slice(0, 3)); // .slice(0, 2) -> Def
console.log(fullName.slice(4, 6)); // .slice(4, 5) -> ya

// .split   : Memisahkan sekaligus mengkonversi menjadi bentuk array
var purwadhikaProgram = 'Web Development Fullstack';
var splittedPurwadhikaProgram = purwadhikaProgram.split(' ');
console.log(splittedPurwadhikaProgram);
console.log(purwadhikaProgram.split('e')); // [W, b D, v, lopm, nt Fullstack]

// .toUpperCase & .toLowerCase  : Merubah ke huruf besar / huruf kecil
var description = 'aBBBc';
console.log(description.toLowerCase());
console.log(description.toUpperCase());

// .indexOf & .lastIndexOf : Mencari index suatu karakter dari depan / dari belakang
var randomAlphabets = 'bcadbaxyz';
console.log(randomAlphabets.indexOf('a'));
console.log(randomAlphabets.lastIndexOf('a'));

// .padStart & .padEnd
var myName = 'Ryan';
var newMyName1 = myName.padStart(7, 'x');
var newMyName2 = myName.padEnd(7, 'x');
console.log(newMyName1);
console.log(newMyName2);

// .replace
var schoolName = 'Purwadhika School';
console.log(schoolName.replace('School', 'Sekolah'));

/* NUMBER */
// .toString    : Convert number menjadi string
var phoneNumber = 628123312112;
phoneNumber = phoneNumber.toString(); // phoneNumber = 628123312112.toString();
console.log(phoneNumber);
console.log(typeof phoneNumber);

// Number & parseInt    : Convert string menjadi number
var discount = '15';
console.log(Number(discount));
console.log(parseInt(discount));

var point = '15aBc2000';
console.log(Number(point));
console.log(parseInt(point));
