class Transport {
    constructor(nomi, tezligi) {
        this.nomi = nomi;
        this.tezligi = tezligi;
    }

    harakatlanish() {
        console.log(`${this.nomi} ${this.tezligi} km/soat tezlikda harakatlanmoqda.`);
    }
}


class Avtomobil extends Transport {
    constructor(nomi, tezligi, yoqilgi_turi) {
        super(nomi, tezligi);   
        this.yoqilgi_turi = yoqilgi_turi;
    }

    signal_berish() {
        console.log(`${this.nomi} signal berdi: BEEP! BEEP!`);
    }
}


class Mototsikl extends Transport {
    constructor(nomi, tezligi, rul_turi) {
        super(nomi, tezligi);
        this.rul_turi = rul_turi;   
    }

    wheelie() {
        console.log(`${this.nomi} velosipedcha ko‘tardi (wheelie)!`);
    }
}

const car = new Avtomobil("Nexia 3", 180, "Benzin");
car.harakatlanish();
car.signal_berish();

const moto = new Mototsikl("Yamaha R1", 299, "Sport");
moto.harakatlanish();
moto.wheelie();
