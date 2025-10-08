class User {
  name;
  #email;

  constructor(_name, _email) {
    this.name = _name;
    this.#email = _email;
  }
}

const user1 = new User('Defryan', 'defryan@gmail.com');
console.log(user1);

class Bank {
  #saldo;

  constructor() {
    Object.preventExtensions(this);
  }

  set setSaldo(newSaldo) {
    if (newSaldo <= 0) {
      console.log('Saldo harus lebih dari 0');
    } else if (newSaldo > 0) {
      this.#saldo = newSaldo;
    }
  }

  get saldoCustomer() {
    console.log(this.#saldo);
  }
}

const saldoCustomer1 = new Bank();
saldoCustomer1.setSaldo = 10000;
console.log(saldoCustomer1);
saldoCustomer1.saldoCustomer;
