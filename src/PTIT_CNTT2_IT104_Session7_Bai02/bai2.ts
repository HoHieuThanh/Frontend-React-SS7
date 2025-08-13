class Vehicle{
    protected name: string;
    protected speed: number;
    protected id: string;
    constructor(name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(): void {
        this.speed -= 10;
        console.log(`Giảm tốc độ`);
    }
    speedUp(): void {
        this.speed += 10;
        console.log(`Tăng tốc độ`);
    }
    showSpeed(): void {
        console.log(`Tốc độ hiện tại của là ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    private gear: number;
    constructor(name: string, speed: number, id: string, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo(): void {
        console.log(`Tên: ${this.name}, Tốc độ: ${this.speed} km/h, ID: ${this.id}, Số bánh răng: ${this.gear}`);
    }
}

const bicycle = new Bicycle("Xe đạp", 20, "001", 2);
bicycle.showInfo();