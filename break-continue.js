/*
    BREAK   : Untuk menghentikan looping
    CONTINUE: Untuk men-skip 1x looping
*/

for (let i = 1; i <= 5; i++) {
  if (i === 3) break;
  console.log(i);
}

for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}
