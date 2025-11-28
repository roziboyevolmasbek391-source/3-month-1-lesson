class Talaba{
    constructor(name,lastName,age,group) {
        this.name = name;
        this.lastName = lastName;
        this.age = age;
        this.group = group;
    }


    info() {
        console.log(`
            Talabalar haqida ma'lumot: 
            Name: ${this.name}
            Lastname: ${this.lastName}
            Age: ${this.age}
            Group: ${this.group}
            `);
    }
}


const talaba1 = new Talaba("Bilol","Ablaxatov",20,"N-24");
talaba1.info();