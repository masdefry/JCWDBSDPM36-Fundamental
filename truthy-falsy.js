/*
    TRUTHY FALSY
*/
console.log(Boolean(''));
console.log(Boolean(0));
console.log(Boolean(NaN));
console.log(Boolean(undefined));
console.log(Boolean(null));
console.log(Boolean(' '));
console.log(Boolean(1));
console.log(Boolean(-1));

// CHALLENGE.
// Lakukan validasi untuk variable input. Apabila variable tsb bernilai 0 atau '' atau NaN atau undefined atau null, tampilkan output 'Input tidak valid'

let input = 0;
if (input) {
  // Kondisi ketika input bernilai truthy
  console.log('Input Valid');
} else {
  // Kondisi default (ketika input bernilai falsy)
  console.log('Input Tidak Valid');
}

if (!input) {
  // Falsy
  console.log('Input Tidak Valid ');
} else {
  console.log('Input Valid');
}

let fullName = 'Aboy';
let age = 17;

if (fullName && age > 17) { // true && false -> false
  console.log('Generate KTP');
} else {
  console.log('Not Generate KTP'); // V
}
