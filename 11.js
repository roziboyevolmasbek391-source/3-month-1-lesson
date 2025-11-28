class Shakl {
    constructor(rang) {
        this.rang = rang;
    }

    malumot() {
        console.log(`Bu shaklning rangi: ${this.rang}`);
    }
}


class Doira extends Shakl {
    constructor(rang, radius) {
        super(rang);
        this.radius = radius;
    }

    yuza_hisoblash() {
        return Math.PI * this.radius * this.radius;
    }

    malumot() {
        console.log(`
Doira:
  Rang: ${this.rang}
  Radius: ${this.radius}
  Yuza: ${this.yuza_hisoblash().toFixed(2)}
        `);
    }
}


class Kvadrat extends Shakl {
    constructor(rang, tomon) {
        super(rang);
        this.tomon = tomon;
    }

    yuza_hisoblash() {
        return this.tomon * this.tomon;
    }

    malumot() {
        console.log(`
Kvadrat:
  Rang: ${this.rang}
  Tomon: ${this.tomon}
  Yuza: ${this.yuza_hisoblash()}
        `);
    }
}


class Uchburchak extends Shakl {
    constructor(rang, asos, balandlik) {
        super(rang);
        this.asos = asos;
        this.balandlik = balandlik;
    }

    yuza_hisoblash() {
        return 0.5 * this.asos * this.balandlik;
    }

    malumot() {
        console.log(`
Uchburchak:
  Rang: ${this.rang}
  Asos: ${this.asos}
  Balandlik: ${this.balandlik}
  Yuza: ${this.yuza_hisoblash()}
        `);
    }
}



const d = new Doira("qizil", 5);
const k = new Kvadrat("yashil", 4);
const u = new Uchburchak("ko'k", 6, 3);

d.malumot();
k.malumot();
u.malumot();
