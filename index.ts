
type BookData = {
    title: string;
    author: string;
    price: number;
    quantity: number;
    publicationYear?: number;
};

class Book {
    title: string;
    author: string;
    price: number;
    quantity: number;

    constructor(data: BookData) {
        this.title = data.title;
        this.author = data.author;
        this.price = data.price;
        this.quantity = data.quantity;
    }

    getDetails(): string {
        return `
        ${this.title}
         ${this.author} 
         ${this.price} 
         ${this.quantity}
        `;
    }
}

const books: Book[] = [
    new Book({
        title: "Atomic Habits",
        author: "James Clear",
        price: 450,
        quantity: 10,
        publicationYear: 2018
    }),

    new Book({
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 350,
        quantity: 5
    }),

    new Book({
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 300,
        quantity: 7,
        publicationYear: 1988
    })
];
books.forEach(book => {
    console.log(book.getDetails());
});