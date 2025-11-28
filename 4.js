class Bank{
    constructor(bankacc,name,balance = 0){
        this.name = name;
        this.bankacc = bankacc;
        this.balance = balance;
    }

    add(sum) {
       this.balance += sum
       return this.balance;
    }
    sub(sum) {
        if(this.balance >= sum){
            this.balance -= sum
            console.log("Yangi hisob:", this.balance);
        }else{
            console.log("Hisobingizda yetarlicha mablag' yo'q"); 
        }
    }

    info() {
        if(this.balance > 0){
            console.log("Hozirgi hisob:", this.balance);
        }else{
            console.log("Hisobizda 1 chaqa ham yo'q");
            
        }
    }
}

const guest = new Bank(1, "Bilol", 100000)

console.log(guest.add(100000));
guest.sub(250000);
console.log(guest.add(1000000));
guest.info();
guest.sub(250000);

