class Employee{
    public name : string;
    protected company : string;
    private phone : string;
    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo(): void {
        console.log(`Name: ${this.name}, Company: ${this.company}, Phone: ${this.phone}`);
    }
}
class Manager extends Employee{
    teamSize: number;
    constructor(name: string, company: string, phone: string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo(): void {
        super.printInfo();
        console.log(`Team Size: ${this.teamSize}`);
    }
}
const employee = new Employee("Employee", "Developer", "0987654321");
const manager = new Manager("Manager", "Team Lead", "0123456789", 5);
employee.printInfo();
manager.printInfo();