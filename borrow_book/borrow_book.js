// borrow_book.js

function borrow_book(book_title, available_books) {
    // Check if the list is empty
    if (available_books.length === 0) {
        return `Sorry, '${book_title}' is not available.`;
    }

    // Check if the book exists in the available books
    const index = available_books.indexOf(book_title);

    if (index !== -1) {
        // Book found → remove it from the list
        available_books.splice(index, 1);
        return `You have borrowed '${book_title}'.`;
    } else {
        // Book not found
        return `Sorry, '${book_title}' is not available.`;
    }
}

module.exports = borrow_book;
