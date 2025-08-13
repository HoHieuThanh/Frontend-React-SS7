"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    accountNumber;
    balance;
    history;
    status;
    constructor(accountNumber, balance, status) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.status = status;
        this.history = [];
    }
    deposit(amount) {
        if (this.status === 'active') {
            this.balance += amount;
            this.history.push(`Deposited: ${amount}`);
            console.log(`+${amount}, Số dư: ${this.balance}`);
        }
        else {
            console.log(`Tài khỏan không hoạt động`);
        }
    }
    withdraw(amount) { }
    showHistory() {
        console.log(`Lịch sử giao dịch:`);
        this.history.forEach((transaction, index) => {
            console.log(`${index + 1}. ${transaction}`);
        });
    }
}
class SavingsAccount extends Account {
    interestRate;
    constructor(accountNumber, balance, status, interestRate) {
        super(accountNumber, balance, status);
        this.interestRate = interestRate;
    }
    withdraw(amount) {
        if (this.status === 'active') {
            if (amount <= this.balance) {
                this.balance -= amount;
                this.history.push(`Withdrawn: ${amount}`);
                console.log(`-${amount}, Số dư: ${this.balance}`);
            }
            else {
                console.log(`Số dư không đủ`);
            }
        }
        else {
            console.log(`Tài khỏan không hoạt động`);
        }
    }
}
let acc1 = new SavingsAccount("1234578", 100000, "active", 0.05);
acc1.deposit(50000);
acc1.withdraw(20000);
acc1.withdraw(2000000);
acc1.showHistory();
//# sourceMappingURL=bai7.js.map