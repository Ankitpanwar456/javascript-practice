class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  sayHi() {
    console.log(`hi ${this.name}`);
  }
}

const person1 = new Person("ankit", 25);
console.log(person1.sayHi("Ankit"));

console.log(typeof person1);
