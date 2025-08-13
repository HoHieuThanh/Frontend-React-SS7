"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    speed;
    id;
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown() {
        this.speed -= 10;
        console.log(`Giảm tốc độ`);
    }
    speedUp() {
        this.speed += 10;
        console.log(`Tăng tốc độ`);
    }
    showSpeed() {
        console.log(`Tốc độ hiện tại của là ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    gear;
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Tên: ${this.name}, Tốc độ: ${this.speed} km/h, ID: ${this.id}, Số bánh răng: ${this.gear}`);
    }
}
const bicycle = new Bicycle("Xe đạp", 20, "001", 2);
bicycle.showInfo();
//# sourceMappingURL=bai2.js.map