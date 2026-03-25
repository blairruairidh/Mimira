import { query } from '../db.js';

// Services

/** Get all books with a specific isbn
 * @param {string} isbn The books ISBN
 * @returns All books with the given isbn
*/
export const getBookByIsbn = async (isbn) => {
    return await query("SELECT * FROM CS317Book WHERE isbn = ?", [isbn]);
}

/** Query the Books API for book info by ISBN
 * @param {string} isbn The books ISBN
*/
const queryBookAPIByIsbn = async (isbn) => {
    try {
        const book_resp = await fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}&key=${process.env.GOOGLE_API}`);
        return await book_resp.json();
    }

    catch(err) {
        return null;
    }
}

/** Add a book to the database
 * @param {string} isbn The books ISBN to add
*/
export const addBookToDB = async (isbn) => {
    const book = await queryBookAPIByIsbn(isbn);

    console.error(JSON.stringify(book));

    // Failed
    if(!book || book.totalItems == 0) {
        return null;
    }

    const book_info = book.items[0].volumeInfo;

    let description;

    if(book_info.description) {
        description = book_info.description;
    }

    else if(book.searchInfo?.textSnippet) {
        description = book.searchInfo.textSnippet;
    }

    else {
        description = "None";
    }

    const info = {
        "isbn": isbn,
        "title": book_info.title,
        "author": book_info.authors ? book_info.authors.join(", ") : "None",
        "description": description,
        "cover_link": book_info.imageLinks?.thumbnail ? book_info?.imageLinks?.thumbnail : "https://books.google.com/books/content?id=X&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
        "category": book_info.categories ? book_info.categories.join(", ") : "None",
        "date_published": parseInt(book_info.publishedDate),
        "page_count": book_info.pageCount
    };

    await query(
        "INSERT INTO CS317Book (isbn, title, author, description, cover_link, category, date_published, page_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [isbn, info.title, info.author, info.description, info.cover_link, info.category, info.date_published, info.page_count]
    );

    return info;
}