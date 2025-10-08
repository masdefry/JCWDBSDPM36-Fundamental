/*
    Challenge. 
    
    Disebuah supermarket terdapat banyak sekali produk dengan berbagai kategori, seperti snack, pakaian, dan elektronik. 
    01 - Tentukan entitas/property apa saja yang terdapat di tiap-tiap kategori produk
    02 - Buatkan class untuk tiap kategori produk
*/

class BaseProducts {
  name;
  price;
  sku;

  constructor(_name, _price, _sku) {
    this.name = _name;
    this.price = _price;
    this.sku = _sku;
  }
}

class Snacks extends BaseProducts {
  entryDate;
  etalase;
  flavour;
  //   expired;
  //   weight;
  //   manufacture;

  constructor(_name, _price, _sku, _entryDate, _etalase, _flavour) {
    super(_name, _price, _sku);
    this.entryDate = _entryDate;
    this.etalase = _etalase;
    this.flavour = _flavour;
  }
}

class Clothes extends BaseProducts {
  size;
  color;
  material;
}

class Electronics extends BaseProducts {
  serialNumber;
  guarantee;
  watt;
  model;
}
