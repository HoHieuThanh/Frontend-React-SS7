"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Tên: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("Mèo méo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("Gâu gâu");
    }
}
const cat = new Cat("Mèo");
const dog = new Dog("Chó");
cat.printName();
cat.makeNoise();
dog.printName();
dog.makeNoise();
//# sourceMappingURL=bai3.js.map