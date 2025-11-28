class Calculyator{

    add(a,b) {
    return a + b; 
    }
    sub(a,b) {
    return a - b; 
    }

    mul(a,b) {
        return a * b;
    }

    div(a,b) {
        return a / b;
    }
}

const result = new Calculyator()

console.log(result.add(6,4));
console.log(result.sub(6,4));
console.log(result.mul(6,4));
console.log(result.div(6,4));

