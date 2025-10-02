/*
    LOGICAL OPERATOR : Digunakan untuk membandingkan 2 kondisi atau lebih yang menghasilkan nilai boolean (true/false)

    AND (&&)
    - Salah 1 kondisi bernilai false, nilai akhir akan false 
    - Nilai akhir akan true ketika semua kondisi bernilai true
    
    OR (||)
    - Salah 1 kondisi bernilai true, nilai akhir akan true
    - Nilai akhir akan false ketika semua kondisi bernilai false

    NOT (!)
    - Negasi (kebalikan)


    

*/

// &&
console.log(5 > 5 && 5 < 5); // false && false -> false
console.log('abc' === 'abc' && 3 < 3); // true && false -> false 
console.log(10 == 10 && 1 == 1 && 3 != 4); // true && true && true -> true 

// ||
console.log(3 != 5 || '3' == 3); // true || true -> true
console.log(1 !== '1' || 1 === '1' || 1 != '1'); // true || false || false -> true

// !
console.log(!(1 != '1')) // !false -> true