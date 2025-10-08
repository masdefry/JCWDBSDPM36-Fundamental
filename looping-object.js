const productData = {
  name: 'Laptop',
  price: 15000000,
  stock: 100,
};

for (let key in productData) {
  console.log(key); // Bergantian memuat key productData: name, price, stock
  console.log(productData[key]); // productData[name] -> productData[price] -> productData[stock]
}
