"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    userName;
    password;
    isLogin;
    role;
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login() { }
    ;
    logout() {
        if (this.isLogin) {
            console.log(`Đăng xuất thành công`);
            this.isLogin = false;
        }
    }
}
class UserAcc extends Account {
    status;
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status == 'active') {
            this.isLogin = true;
            console.log(`Đăng nhập thành công`);
        }
        else if (this.status == 'banned') {
            console.log(`Tài khoản đã bị khóa`);
        }
    }
    get statusUser() {
        return this.status;
    }
}
class adminAcc extends Account {
    banUser(user) {
        user.status = 'banned';
        console.log(`Tài khoản ${user.userName} đã bị khóa.`);
    }
}
let user1 = new UserAcc("B001", "Ng Văn A", "abcd1234", false, "User", "active");
let admin = new adminAcc("A001", "Admin", "admin1234", false, "Admin");
user1.login();
admin.banUser(user1);
user1.logout();
user1.login();
//# sourceMappingURL=bai6.js.map