class Book {
    constructor(id, name, author, exists = true) {
        this.id = id;
        this.name = name;
        this.author = author;
        this.exists = exists;
    }
}

class Guest {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.takebook = [];
    }
}

class Library {
    constructor() {
        this.books = [];
        this.guests = [];
    }

    book_add(book) {
        this.books.push(book);
        console.log(`Book added: ${book.name}`);
    }

    guest_add(guest) {
        this.guests.push(guest);
        console.log(`Guest added: ${guest.name}`);
    }

    giveBook(guest_id, book_id) {
        const guest = this.guests.find(g => g.id === guest_id);
        const book = this.books.find(b => b.id === book_id);

        if (!guest) return console.log("We can't find guest");
        if (!book) return console.log("We can't find book");
        if (!book.exists) return console.log("Book already taken!");

        book.exists = false;
        guest.takebook.push(book);

        console.log(`${guest.name} ga ${book.name} berildi.`);
    }

    book_return(guest_id, book_id) {
        const guest = this.guests.find(g => g.id === guest_id);
        if (!guest) return console.log("We can't find guest");

        const book = this.books.find(b => b.id === book_id);
        if (!book) return console.log("We can't find book");

        const taken = guest.takebook.find(b => b.id === book_id);
        if (!taken) return console.log("This guest didn't take that book");

        book.exists = true;
        guest.takebook = guest.takebook.filter(b => b.id !== book_id);

        console.log(`'${book.name}' qaytarildi.`);
    }

    exists_books() {
        console.log("\nExists books");
        this.books
            .filter(b => b.exists)
            .forEach(b => console.log(`${b.id}. ${b.name} - ${b.author}`));
    }
}

const lib = new Library();

lib.book_add(new Book(1, "JavaScript", "U.Ali"));
lib.book_add(new Book(2, "Node.js", "O.Abdulla"));
lib.book_add(new Book(3, "Python", "S.Akbar"));

lib.guest_add(new Guest(101, "O'lmasbek"));
lib.guest_add(new Guest(102, "Akmal"));

lib.giveBook(101, 1);
lib.giveBook(102, 1);

lib.exists_books();

lib.book_return(101, 1);

lib.exists_books();

lib.giveBook(102, 1);

lib.exists_books();
