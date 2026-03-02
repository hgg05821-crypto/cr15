// Задание 1
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  introduce() {
    console.log(`Привет, я ${this.name}, мне ${this.age} лет`);
  }
}
new Person('Иван', 30).introduce();
new Person('Мария', 25).introduce();

// Задание 2
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }

  getPerimeter() {
    return 2 * (this.width + this.height);
  }
}
const rect = new Rectangle(10, 5);
console.log(rect.getArea(), rect.getPerimeter());

// Задание 3
class Counter {
  constructor() {
    this.count = 0;
  }
  increment() {
    this.count += 1;
  }
  decrement() {
    this.count -= 1;
  }
  getValue() {
    return this.count;
  }
}
const c = new Counter();
c.increment(); c.increment(); c.increment();
c.decrement();
console.log(c.getValue());

// Задание 4
class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }
  getInfo() {
    return `${this.title} (${this.year}) — ${this.author}`;
  }
}
console.log(new Book('Книга 1', 'Автор 1', 2000).getInfo());
console.log(new Book('Книга 2', 'Автор 2', 2010).getInfo());

// Задание 5
class CountdownTimer {
  constructor(seconds) {
    this.seconds = seconds;
  }
  start() {
    const interval = setInterval(() => {
      if (this.seconds > 0) {
        console.log(this.seconds);
        this.seconds--;
      } else {
        console.log('Время вышло!');
        clearInterval(interval);
      }
    }, 1000);
  }
}
const timer = new CountdownTimer(5);
timer.start();

// Задание 6
class ShoppingCart {
  constructor() {
    this.items = [];
  }
  addItem(item) {
    this.items.push(item);
  }
  removeItem(item) {
    const index = this.items.indexOf(item);
    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }
  getTotalItems() {
    return this.items.length;
  }
  showItems() {
    console.log('Товары в корзине:', this.items);
  }
}
const cart = new ShoppingCart();
cart.addItem('Яблоко');
cart.addItem('Банан');
cart.addItem('Груша');
cart.removeItem('Банан');
console.log(cart.getTotalItems());
cart.showItems();

// Задание 7
class Password {
  constructor(value) {
    this.value = value;
  }
  isValid() {
    return this.value.length >= 8;
  }
  mask() {
    return this.value.slice(0, 3) + '*'.repeat(this.value.length - 3);
  }
}
const pw1 = new Password('pass1234');
console.log(pw1.isValid(), pw1.mask());
const pw2 = new Password('abc');
console.log(pw2.isValid(), pw2.mask());

// Задание 8
class SimpleCalendar {
  constructor(day, month, year) {
    this.day = day;
    this.month = month;
    this.year = year;
  }
  getDateString() {
    const d = String(this.day).padStart(2, '0');
    const m = String(this.month).padStart(2, '0');
    const y = this.year;
    return `${d}.${m}.${y}`;
  }
}
console.log(new SimpleCalendar(5, 4, 2024).getDateString());
console.log(new SimpleCalendar(15, 11, 2023).getDateString());

// Задание 9
class Calculator {
  calculate(a, b, operation) {
    switch (operation) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return b !== 0 ? a / b : null;
      default:
        return null;
    }
  }
}

const calc = new Calculator();
console.log(calc.calculate(10, 5, '+'));
console.log(calc.calculate(10, 5, '-'));
console.log(calc.calculate(10, 5, '*'));
console.log(calc.calculate(10, 5, '/'));
console.log(calc.calculate(10, 0, '/'));

// Задание 10
class Player {
  constructor(name) {
    this.name = name;
    this.health = 100;
    this.level = 1;
  }
  takeDamage(amount) {
    this.health -= amount;
    if (this.health < 0) this.health = 0;
  }
  heal(amount) {
    this.health += amount;
    if (this.health > 100) this.health = 100;
  }
  levelUp() {
    this.level++;
  }
}
const player = new Player('Игрок');
player.takeDamage(30);
player.heal(20);
player.levelUp();
console.log(`Имя: ${player.name}, Здоровье: ${player.health}, Уровень: ${player.level}`);