/*
    LOOP STATEMENT  : Perulangan 
*/

/* WHILE 

    inisialValue;
    while(condition){
        // Block of code
        exitWay
    }
*/
let start = 1;
while (start <= 10) {
  // 11 <= 10? false
  console.log('Hello Purwadhika'); // 10x
  start++;
}

let num = 5;
while (num < 11) {
  console.log(num);
  num += 3;
}

/* DO-WHILE 

    inisialValue
    do{
        // Block of code
        exitWay
    }while(condition)
*/
{
  let start = 1;
  do {
    console.log('Hello Purwadhika'); // 3x
    start++;
  } while (start <= 3); // 4 <= 3? false
}

/* FOR (Mirip seperti looping while)

    for(inisialValue; condition; exitWay){
        // Block of code
    }
*/
for (let i = 1; i <= 10; i++) {
  console.log('Hello >>>');
}
