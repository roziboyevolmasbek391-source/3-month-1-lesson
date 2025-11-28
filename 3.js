class Book{
    constructor(name,author,page) {
        this.name = name;
        this.author = author;
        this.page = page;
    }


    info() {
        console.log(`
            Kitob haqida ma'lumot: 
            Name: ${this.name}
            Author: ${this.author}
            Page: ${this.page} sahifa
            `);
    }
}


const book1 = new Book("Harry","Potter",19878);
book1.info();