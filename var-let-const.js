/*
                SCOPE|DUPLICATE NAME|RE-ASSIGN VALUE
        var       x         v             v
        let       v         x             v
        const     v         x             x
*/

// SCOPE
// var: tidak mengenal scope
// let & const: mengenal scope. ketika di declare di outer scope, dapat diakses di inner scope.
//              ketika di declare di inner scope, tidak dapat diakses di outer scope
{
  let number = 1000;
  {
    console.log(number);
  }
}
// console.log(number);

// DUPLICATE NAME
var fruit = 'Semangka';
var fruit = 'Melon';

// let food = 'Mie';
// let food = 'Ayam';

// const drink = 'Es Teh';
// const drink = 'Jus';


// RE-ASSIGN VALUE
var x = 1;
x = 1000;

let y = 3; 
y = 5;

// const z = 1000;
// z = 2000;



// HOISTING 
employee; // Undefined
const employee = 'Yuke';