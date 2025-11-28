class Mahsulot {
    constructor(nomi, narxi, soni) {
        this.nomi = nomi;
        this.narxi = narxi;
        this.soni = soni;
    }

    umumiy_qiymat() {
        return this.narxi * this.soni;
    }
}


const mahsulot1 = new Mahsulot("Olma", 5000, 10);
const mahsulot2 = new Mahsulot("Non", 4000, 5);
const mahsulot3 = new Mahsulot("Sut", 9000, 2);

console.log(mahsulot1.nomi, mahsulot1.umumiy_qiymat()); 
console.log(mahsulot2.nomi, mahsulot2.umumiy_qiymat()); 
console.log(mahsulot3.nomi, mahsulot3.umumiy_qiymat()); 
