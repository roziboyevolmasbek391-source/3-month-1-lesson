class Mahsulot {
    constructor(name,price) {
        this.name = name;
        this.price = price;
    }

    product_discount(){
        return this.price 
    }
}

class Elektronika extends Mahsulot {

    product_discount(){
        return this.price * 0.90; 
    }
}

class Kiyim extends Mahsulot {

    product_discount(){
        return this.price * 0.85; 
    }
}

class Oziq_ovqat extends Mahsulot {

    product_discount(){
        return this.price * 0.95; 
    }
}


class Savatcha {
    constructor() {
        this.products = []
    }

    add(product) {
        this.products.push(product);
    }

    totalPrice(){
        return this.products.reduce((total,m) => {
            return total + m.product_discount()
        }, 0)
    }
}


const tel = new Elektronika("iPhone 15", 1200);
const futbolka = new Kiyim("Nike T-shirt", 40);
const non = new Oziq_ovqat("Non", 3);

const savat = new Savatcha();
savat.add(tel);
savat.add(futbolka);
savat.add(non);

console.log("Chegirmali umumiy narx:", savat.totalPrice());