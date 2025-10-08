const user = {
  username: 'mdefryan',
  password: 'abc12345',
  email: 'mdefryan@email.com',
};

let profile = new Object(); // let profile = {};
profile.address = 'Bogor';
profile.hobby = 'Ngoding';
profile.image = 'image';

/* READ VALUE OBJECT */
const products = {
  name: 'Apel',
  price: 15000,
  stock: 10,
};

products.name; // Apel
products.price; // 15000
products['stock']; // 10

/* UPDATE VALUE OBJECT */
products.name = 'Semangka';
products['price'] = 30000;
console.log(products);

/* DELETE VALUE OBJECT */
delete products.name;
delete products['price'];
console.log(products);

/* OPTIONAL CHAINING */
const student = {};

student.fullName; // Undefined
// student.fullName.firstName; // Error
student?.fullName?.firstName; // Using optional chaining is more secure

/* OBJECT KEYS */
const productData = {
  name: 'Laptop',
  price: 15000000,
  stock: 100,
};

console.log(Object.keys(productData));

/* DESTRUCTURING ASSIGNMENT */
const person = {
  name: 'Budi',
  age: 30,
};

const { name, age } = person;
console.log(name);
console.log(age);

/* SPREAD OPERATOR */
const productMinimarket = {
  name: 'Astor',
  price: 5500,
  stock: 100,
};

const newProductMinimarket = { ...productMinimarket }; // Copy by Reference
newProductMinimarket.name = 'Wafer';
console.log('productMinimarket', productMinimarket);
console.log('newProductMinimarket', newProductMinimarket);

/* THIS KEYWORD */
const people = {
  firstName: 'Frengky',
  lastName: 'Sihombing',
  greet() {
    // Method
    console.log(`Hello, ${this.firstName} ${this.lastName}`);
    this.myFunc();
  },
  myFunc() {
    console.log('Hello>>>');
  },
};

people.greet();
