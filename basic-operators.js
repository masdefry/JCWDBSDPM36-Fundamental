/*
    BASIC OPERATORS : +, -, /, *, %
*/
var number1 = 10;
var number2 = 5;

console.log(number1 + number2);
console.log(number1 - number2);
console.log(number1 / number2);
console.log(number1 * number2);
console.log(number1 % number2); // Modulo/sisa pembagi
console.log(number1 ** number2); // Exponential/perpangkatan

console.log(8 % 6); // Sisa bagi = 2

var angka1 = 10;
var angka2 = '5';
console.log(angka1 + angka2); // 10 dan 5 -> '105'
console.log(angka1 - angka2); // 5
console.log(angka1 / angka2); // 2
console.log(angka1 * angka2); // 50

var count = 1000;
count = count + 5; // count = 1000 + 5 = 1005

var count = 100;
count += 5;
console.log(count);

var counter = 1;
counter++; // sama dengan counter += 1;
counter--; // sama dengan counter -= 1;