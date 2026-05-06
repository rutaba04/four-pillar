class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  login(inputEmail) {
    if (inputEmail === this.email) {
      console.log(this.name + " login successful");
    } else {
      console.log("Invalid email");
    }
  }

  logout() {
    console.log(this.name + " logout complete");
  }
}
let user1 = new User("rutaba", "rutaba@gmail.com");

user1.login("rutaba@gmail.com"); 
user1.login("wrong@gmail.com"); 
user1.logout();




class BankAccount {
  #balance = 0;

  deposit(amount) {
    this.#balance += amount;
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      console.log("Insufficient balance");
    } else {
      this.#balance -= amount;
      console.log("Withdraw:", amount);
    }
  }

  transfer(amount, anotherAccount) {
    if (amount > this.#balance) {
      console.log("Transfer failed");
    } else {
      this.#balance -= amount;
      anotherAccount.deposit(amount);
      console.log("Transfer successful");
    }
  }

  getBalance() {
    return this.#balance;
  }
}


class Product {
  constructor(id, name, price, stock) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
  }
}


class Order {
  constructor(products, user) {
    this.products = products;
    this.user = user;
    this.totalAmount = this.calculateTotal();
  }

  calculateTotal() {
    return this.products.reduce((sum, p) => sum + p.price, 0);
  }

  
  pay(method, bankAccount) {
    if (method === "bank") {
      if (bankAccount.getBalance() >= this.totalAmount) {
        bankAccount.withdraw(this.totalAmount);
        console.log("Paid via Bank");
      } else {
        console.log("Not enough balance");
      }
    } 
    else if (method === "cash") {
      console.log("Cash on Delivery selected");
    }
  }
}


class Customer extends User {
  constructor(name, email, bankAccount) {
    super(name, email);
    this.cart = [];
    this.bankAccount = bankAccount;
  }

  addToCart(product) {
    this.cart.push(product);
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(p => p.id !== productId);
  }

  checkout(inputEmail, paymentMethod) {
    
    if (inputEmail !== this.email) {
      console.log("Email mismatch! Cannot checkout");
      return;
    }

    let order = new Order(this.cart, this);
    order.pay(paymentMethod, this.bankAccount);

    console.log("Total:", order.totalAmount);
  }
}

class Admin extends User {
  constructor(name, email) {
    super(name, email);
    this.products = [];
  }

  addProduct(product) {
    this.products.push(product);
    console.log("Product added");
  }

  deleteProduct(productId) {
    this.products = this.products.filter(p => p.id !== productId);
    console.log("Product deleted");
  }

  viewAllUsers(users) {
    users.forEach(u => console.log(u.name));
  }
}

let acc = new BankAccount();
acc.deposit(1000);

let customer = new Customer("Rutaba", "rutaba@gmail.com", acc);

let p1 = new Product(1, "Shoes", 500, 10);
let p2 = new Product(2, "Shirt", 300, 5);

customer.addToCart(p1);
customer.addToCart(p2);


customer.checkout("rutaba@gmail.com", "bank");


customer.checkout("wrong@gmail.com", "bank");