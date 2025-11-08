// Model Class 
class Book {
    constructor(rowid, author, title, genre, price, stock) {
        this.rowid = rowid;
        this.author = author;
        this.title = title;
        this.genre = genre;
        this.price = price;
        this.stock = stock;
    }
}

const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// Model state management methods 
module.exports = {
    // Initialize the database connection
    init: function () {
        const dbPath = path.join(__dirname, 'db', 'books.db');
        this.db = new sqlite3.Database(dbPath, (err) => {
            if (err) {
                console.error('Failed to connect to database:', err.message);
            } else {
                console.log('Connected to database:', dbPath);
            }
            console.log("");
        });
    },

    // Add a new book to the database
    addBook: function (book) {
        return new Promise((resolve, reject) => {
            const query = `INSERT INTO books (author, title, genre, price, stock) VALUES (?, ?, ?, ?, ?)`;

            const now = new Date().toLocaleString();
            console.log(`[${now}] [INSERT] Adding new book: "${book.title}" by ${book.author}`);

            this.db.run(query, [book.author, book.title, book.genre, book.price, book.stock], (err) => {
                if (err) {
                    console.error(`[${now}] [ERROR] Failed to insert book: ${err.message}`);
                    reject(err);
                } else {
                    console.log(`[${now}] [INSERT] Book successfully added.`);
                    resolve("OK");
                }
                console.log("");
            });
        });
    },

    // Search books by keyword (title)
    getSearchBooks: async function (keyword) {
        let q;
        if (keyword === "") {
            q = 'SELECT rowid,* FROM books';
        } else {
            q = `SELECT rowid,* FROM books WHERE title LIKE '%${keyword}%'`;
        }
        const rows = await this.runQuery(q);
        const books = [];
        for (const row of rows) {
            const book = new Book(row.rowid, row.author, row.title, row.genre, row.price, row.stock);
            books.push(book);
        }
        return books;
    },

    // Update stock for a book
    updateStock: function (id, newStock) {
        return new Promise((resolve, reject) => {
            const query = `UPDATE books SET stock = ? WHERE rowid = ?`;

            const now = new Date().toLocaleString();
            console.log(`[${now}] [UPDATE] Updating stock for book ID: ${id} → New stock: ${newStock}`);

            this.db.run(query, [newStock, id], (err) => {
                if (err) {
                    console.error(`[${now}] [ERROR] Failed to update stock: ${err.message}`);
                    reject(err);
                } else {
                    console.log(`[${now}] [UPDATE] Stock successfully updated.`);
                    resolve("Stock updated");
                }
            });
        });
    },

    // Delete a book from the database
    deleteBook: function (id) {
        return new Promise((resolve, reject) => {
            const query = `DELETE FROM books WHERE rowid = ?`;

            const now = new Date().toLocaleString();
            console.log(`[${now}] [DELETE] Attempting to remove book with ID: ${id}`);

            this.db.run(query, [id], (err) => {
                if (err) {
                    console.error(`[${now}] [ERROR] Failed to delete book: ${err.message}`);
                    reject(err);
                } else {
                    console.log(`[${now}] [DELETE] Book successfully deleted.`);
                    resolve("Book deleted");
                }
            });
        });
    },

    // Helper method to run SELECT SQL queries (used for searching)
    runQuery: function (q) {
        return new Promise((resolve, reject) => {
            let logMsg;
            const now = new Date().toLocaleString();

            if (q.includes("WHERE title LIKE")) {
                const keywordMatch = q.match(/LIKE '%(.*)%'/);
                const keyword = keywordMatch ? keywordMatch[1] : "";
                logMsg = `[SEARCH] Searching for books with keyword: "${keyword}"`;
            } else {
                logMsg = `[SEARCH] Showing all books`;
            }

            console.log(`[${now}] ${logMsg}`);
            console.log("");
            this.db.all(q, (err, rows) => {
                if (err) {
                    console.error(`[${now}] [ERROR] Database query failed: ${err.message}`);
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }
};