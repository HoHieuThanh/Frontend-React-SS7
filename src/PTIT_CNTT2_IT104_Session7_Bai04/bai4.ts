abstract class Person{
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    displayInfo(): void{
        console.log(`Tên: ${this.name}`);
    }
}
class Student extends Person{
    id: string;
    constructor(name: string, id: string){
        super(name);
        this.id = id;
    }
    displayInfo(): void {
        console.log(`Học sinh: ${this.name} - ID: ${this.id}`);
        
    }
}

class Teacher extends Person{
    subject : string;
    constructor(name: string, subject: string){
        super(name);
        this.subject = subject;
    }
    displayInfo(): void {
        console.log(`Giáo viên: ${this.name} - Môn: ${this.subject}`);
        
    }
}

const student = new Student("Nguyễn Văn A", "B001");
const teacher = new Teacher("Lê Văn B", "Toán");
student.displayInfo;
teacher.displayInfo;