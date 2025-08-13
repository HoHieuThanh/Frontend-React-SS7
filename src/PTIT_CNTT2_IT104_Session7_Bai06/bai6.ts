class Account{
    id: string;
    userName: string;
    private password: string;
    isLogin: boolean;
    role: string;
    constructor(id: string, userName: string, password: string, isLogin: boolean, role: string){
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login():void{};
    logout():void{
        if (this.isLogin) {
            console.log(`Đăng xuất thành công`);
            this.isLogin = false;
        }
    }
}
class UserAcc extends Account{
    status:string;
    constructor(id: string, userName: string, password: string, isLogin: boolean, role: string, status: string){
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login(): void {
        if (this.status == 'active') {
            this.isLogin = true;
            console.log(`Đăng nhập thành công`);
            
        } else if(this.status == 'banned'){
            console.log(`Tài khoản đã bị khóa`);
            
        }
    }
    get statusUser (){
        return this.status
    }
}
class adminAcc extends Account{
    banUser(user: UserAcc): void{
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
