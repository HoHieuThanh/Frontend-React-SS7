abstract class Animal{
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    abstract makeNoise(): void;
    printName(): void{
        console.log(`Tên: ${this.name}`);
    }
}
class Cat extends Animal{
    makeNoise(): void {
        console.log("Mèo méo");
    }
}
class Dog extends Animal{
    makeNoise(): void {
        console.log("Gâu gâu");
    }
}

const cat = new Cat("Mèo");
const dog = new Dog("Chó");
cat.printName();
cat.makeNoise();
dog.printName();
dog.makeNoise();