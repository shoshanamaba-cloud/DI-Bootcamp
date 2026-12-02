interface Book {
    title: string;
    author: string;
    isbn: string;
    publishedYear: number;
    genre?: string;
}

class Library {
    protected books: Book[]
    constructor(books: Book[]) {
        this.books = books;
    }   
    public addBook(book: Book): void {
        this.books.push(book);
    }
    public getBookDetails(isbn: string): Book | undefined {
        return this.books.find(book => book.isbn === isbn);
    }
}

class DigitalLibrary extends Library {
    readonly website : string;
    constructor (website: string, books: Book[]){
        super(books)
        this.website = website;
    }
    public listBooks():string[]{
        return this.books.map(book=> book.title)
    }
}

let digitalLibrary = new DigitalLibrary("www.mylibrary.com", []);

digitalLibrary.addBook({
    title: "100 years of solititude",
    author: "Gabriel Garcia Marquez",
    isbn: "123",
    publishedYear: 1967
});

digitalLibrary.addBook({
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    isbn: "456",
    publishedYear: 1937
});

console.log(digitalLibrary.getBookDetails("123"));
console.log(digitalLibrary.listBooks());
