"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}`);
    }
}
class Student extends Person {
    id;
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Học sinh: ${this.name} - ID: ${this.id}`);
    }
}
class Teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Giáo viên: ${this.name} - Môn: ${this.subject}`);
    }
}
const student = new Student("Nguyễn Văn A", "B001");
const teacher = new Teacher("Lê Văn B", "Toán");
student.displayInfo;
teacher.displayInfo;
//# sourceMappingURL=bai4.js.map