class Hayvon {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    ovoz_chiqarish() {
        console.log(`${this.name} ovoz chiqaryapti...`);
    }
}


class Mushuk extends Hayvon {
    ovoz_chiqarish() {
        console.log(`${this.name} ${this.age} Myau!`);
    }
}


class It extends Hayvon {
    ovoz_chiqarish() {
        console.log(`${this.name} ${this.age} Vov-vov!`);
    }
}


class Qush extends Hayvon {
    ovoz_chiqarish() {
        console.log(`${this.name} ${this.age} Chir-chir!`);
    }
}


const m = new Mushuk("Mitti", 2);
const i = new It("Sharik", 3);
const q = new Qush("Lola", 1);

m.ovoz_chiqarish();
i.ovoz_chiqarish();
q.ovoz_chiqarish();
