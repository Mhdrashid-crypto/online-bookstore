var Book = /** @class */ (function () {
    function Book(data) {
        this.title = data.title;
        this.author = data.author;
        this.price = data.price;
        this.quantity = data.quantity;
    }
    Book.prototype.getDetails = function () {
        return "\n        ".concat(this.title, "\n         ").concat(this.author, " \n         ").concat(this.price, " \n         ").concat(this.quantity, "\n        ");
    };
    return Book;
}());
var books = [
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
books.forEach(function (book) {
    console.log(book.getDetails());
});
