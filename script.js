const displayBooks = document.querySelector('.display-books');
const addBookBtn = document.querySelector('.add-book-btn');
const addBookDialog = document.querySelector('.add-book-form-dialog');
const addBookForm = document.querySelector('.add-book-form');
const cancelBtn = document.querySelector('.cancel-btn');

const library = [];

addBookBtn.addEventListener('click', () => {
    addBookDialog.showModal();
});

addBookForm.addEventListener('submit', addBookToLibrary);
cancelBtn.addEventListener('click', () => {
    addBookForm.reset();
    addBookDialog.close();
});

addBookDialog.addEventListener('close', () => {
    addBookForm.reset();
});

addBookDialog.addEventListener('click', (e) => {
    if (!e.target.closest('.dialog-surface')) {
        addBookDialog.close();
    }
});

displayBooks.addEventListener('click', (e) => {
    if (!e.target.matches('.delete-btn') && !e.target.matches('.edit-btn')) return;

    const card = e.target.closest('.card');
    const uuid = card.dataset.uuid;

    if (e.target.matches('.delete-btn')) {
        deleteBook(uuid);
    }

    if (e.target.matches('.edit-btn')) {
        toggleStatus(uuid);
    }
});

function Book(uuid, title, author, pages, status) {
    this.uuid = uuid;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
}

Book.prototype.info = function () {
    return `<h2 class="title">${this.title}</h2>
            <h3 class="author">by ${this.author}</h3>
            <h4 class="pages">${this.pages} pages</h4>
            <h4 class="status">Status: ${this.status}</h4>`;
}

function render() {

    if (library.length === 0) {
        displayBooks.innerHTML = `<div class="card">No books to display...</div>`;
        return;
    }

    displayBooks.innerHTML = '';

    library.forEach((book) => {
        const divCard = document.createElement('div');
        divCard.className = 'card';
        divCard.dataset.uuid = book.uuid;

        const divBtns = document.createElement('div');
        divBtns.className = 'btn-container';

        const p = document.createElement('p');
        p.innerHTML = book.info();

        const editBtn = document.createElement('button');
        editBtn.className = 'btn edit-btn';
        editBtn.textContent = 'Edit Status';

        const delBtn = document.createElement('button');
        delBtn.className = 'btn delete-btn';
        delBtn.textContent = 'Remove';

        divBtns.append(editBtn, delBtn);

        divCard.append(p, divBtns);

        displayBooks.appendChild(divCard);
    });
}

function showError(message) {
    const error = document.querySelector('.form-error-message');
    error.textContent = message;
}

function addBookToLibrary(e) {
    e.preventDefault();

    const formData = new FormData(addBookForm);
    const uuid = crypto.randomUUID();
    const title = formData.get('title').trim();
    const author = formData.get('author').trim();
    const pages = Number(formData.get('pages'));
    const status = formData.get('status');

    if (!title || !author) {
        showError('Title and Author cannot be empty!');
        return;
    }

    const book = new Book(uuid, title, author, pages, status);

    library.push(book);
    addBookDialog.close();

    render();
}

function deleteBook(uuid) {
    const index = library.findIndex(book => book.uuid === uuid);

    if (index != -1) {
        library.splice(index, 1);

        render();
    }
}

function toggleStatus(uuid) {
    const book = library.find(book => book.uuid === uuid);

    if (!book) return;

    book.status = book.status === 'Read' ? 'Unread' : 'Read';

    render();
}

// Just to have a couple of book on page
library.push(new Book(crypto.randomUUID(), 'To Kill A Mockingbird', 'Harper Lee', 281, 'Unread'));
library.push(new Book(crypto.randomUUID(), '1984', 'George Orwell', 328, 'Read'));
library.push(new Book(crypto.randomUUID(), 'The Great Gatsby', 'F. Scott Fitzgerald', 208, 'Read'));
library.push(new Book(crypto.randomUUID(), 'Pride And Prejudice', 'Jane Austen', 368, 'Unread'));

library.push(new Book(crypto.randomUUID(), 'The Hobbit', 'J.R.R. Tolkien', 310, 'Read'));
library.push(new Book(crypto.randomUUID(), 'Moby Dick', 'Herman Melville', 635, 'Read'));
library.push(new Book(crypto.randomUUID(), 'The Partner', 'John Grisham', 412, 'Read'));
library.push(new Book(crypto.randomUUID(), 'Blues All Around Me', 'B.B. King', 365, 'Read'));

library.push(new Book(crypto.randomUUID(), 'A Tale Of Two Cities', 'Charles Dickens', 448, 'Unread'));
library.push(new Book(crypto.randomUUID(), 'The Outsiders', 'S.E. Hinton', 224, 'Read'));


render();