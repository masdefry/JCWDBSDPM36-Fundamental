/* 
    CLASS :
    Blueprint yang digunakan untuk membuat sebuah object
*/

/* Declarative Class */
class User {
  greeting() {
    console.log('Hello, User!');
  }
}

/* Expression Class */
const Guest = class {
  greeting() {
    console.log('Hello, Guest!');
  }
};

const user = new User();
console.log(user);
user.greeting();

/* CONSTRUCTOR */
class UserProfile {
  fullName = '';
  address = '';
  age = 0;
  greeting() {
    console.log('Hello, Guest!');
  }
  
  constructor(_fullName, _address, _age) {
    this.fullName = _fullName; // Muhammad Defryan
    this.address = _address; // Bogor Kab.
    this.age = _age; // 20
  }
}

console.log(new UserProfile('Muhammad Defryan', 'Bogor Kab.', 20));
