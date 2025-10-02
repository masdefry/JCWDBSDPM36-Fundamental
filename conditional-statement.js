/*
    CONDITIONAL STATEMENT 

    - If Statement
    - Else Statement
    - Else If Statement (Chaining Conditions)
*/

/*  IF 
    if(condition){
        // Block of code
    }
*/
let examScore = 90;
if (examScore > 70) {
  console.log('Student Lulus');
}

/*  ELSE 
    if(condition){
        // Block of code
    }else{
        // Block of code 
    }
*/
let examScoreStudent1 = 70;
if (examScoreStudent1 > 70) {
  // false
  console.log('Passed');
} else {
  // Action default
  console.log('Not Passed');
}

/*  ELSE IF (CHAINING CONDITIONS)
    if(condition){
        // Block of code 
    }else if(condition){
        // Block of code 
    }else if(condition){
        // Block of code 
    } ... {
     
    } else {
        // Block of code     
    }
*/
let examScoreStudentWD = 30;

if (examScoreStudentWD >= 90) {
  console.log('A');
} else if (examScoreStudentWD >= 80) {
  console.log('B');
} else if (examScoreStudentWD >= 75) {
  console.log('C');
} else {
  console.log('D');
}
