class Inson {
    constructor(ism, yosh) {
        this.ism = ism;
        this.yosh = yosh;
    }

    tanishuv() {
        console.log(`Salom! Men ${this.ism}, yoshim ${this.yosh}.`);
    }
}


class Talaba extends Inson {
    constructor(ism, yosh, guruh, baholar = []) {
        super(ism, yosh);
        this.guruh = guruh;
        this.baholar = baholar;
    }

    tanishuv() {
        console.log(`Men talaba ${this.ism}, ${this.guruh} guruhida o'qiyman.`);
    }
}


class Oqituvchi extends Inson {
    constructor(ism, yosh, fan, tajriba) {
        super(ism, yosh);
        this.fan = fan;
        this.tajriba = tajriba;
    }

    tanishuv() {
        console.log(`Men o'qituvchi ${this.ism}, ${this.fan} fanidan ${this.tajriba} yil dars beraman.`);
    }
}


class Ishchi extends Inson {
    constructor(ism, yosh, lavozim, maosh) {
        super(ism, yosh);
        this.lavozim = lavozim;
        this.maosh = maosh;
    }

    tanishuv() {
        console.log(`Men ${this.lavozim} bo'lib ishlayman, maoshim ${this.maosh} ming.`);
    }
}



const t = new Talaba("O'lmasbek", 20, "A-21", [5, 4, 5]);
const o = new Oqituvchi("Jasur", 35, "Matematika", 10);
const i = new Ishchi("Dilshod", 28, "Texnik xodim", 3500);

t.tanishuv();
o.tanishuv();
i.tanishuv();
