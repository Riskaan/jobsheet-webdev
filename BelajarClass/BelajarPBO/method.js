// Method
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    // Method
    say() {
        return "Hello, my name is " + this.name + "and I am " + "years old.";
    }
}

var person1 = new Person("Alice", 23);
console.log(person1.say()); // Output: Hello, my name is alice and I am 23 years old