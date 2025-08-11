"use strict";
(() => {
    class Book {
        constructor(id, title, author, stock, status) {
            this.id = id;
            this.title = title;
            this.author = author;
            this.stock = stock;
            this.status = status;
        }
    }
    class Member {
        constructor(id, name, contact, status) {
            this.books = [];
            this.id = id;
            this.name = name;
            this.contact = contact;
            this.status = status;
        }
    }
    class LendedBook {
        constructor(memberId, bookId, dueDate) {
            this.memberId = memberId;
            this.bookId = bookId;
            this.dueDate = dueDate;
        }
    }
    class Library {
        constructor() {
            this.books = [];
            this.members = [];
        }
        addBook(book) {
            this.books.push(book);
        }
        showBooks() {
            this.books.forEach(b => {
                console.log(`Id: ${b.id}, Title: ${b.title}, Author: ${b.author}, Stock: ${b.stock}, Status${b.status}`);
            });
        }
    }
})();
