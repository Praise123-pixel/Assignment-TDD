// borrow_book.test.js
const borrow_book = require('./borrow_book');

describe("borrow_book function", () => {

    // 1. Borrowing a book that is available
    test("Borrowing a book that is available", () => {
        let books = ["Moby Dick", "1984", "Pride and Prejudice"];
        const msg = borrow_book("1984", books);
        expect(msg).toBe("You have borrowed '1984'.");
    });

    // 2. Borrowing a book that is not available
    test("Borrowing a book that is NOT available", () => {
        let books = ["Moby Dick", "1984"];
        const msg = borrow_book("The Hobbit", books);
        expect(msg).toBe("Sorry, 'The Hobbit' is not available.");
    });

    // 3. Checking that the book list updates correctly
    test("Book list updates correctly after borrowing", () => {
        let books = ["Moby Dick", "1984", "Pride and Prejudice"];
        borrow_book("1984", books);
        expect(books).toEqual(["Moby Dick", "Pride and Prejudice"]);
    });

    // 4. Borrowing a book when the list is empty
    test("Borrowing when the book list is empty", () => {
        let books = [];
        const msg = borrow_book("Moby Dick", books);
        expect(msg).toBe("Sorry, 'Moby Dick' is not available.");
        expect(books).toEqual([]); // remains empty
    });

});
