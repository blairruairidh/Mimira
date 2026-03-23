import { query } from '../db.js';

/** Search for users by username
 * @param {string} user_part The text to match to a username
*/
export const searchUsers = async (user_part) => {
    return await query("SELECT username FROM CS317User WHERE username LIKE ?", ['%'+user_part+'%']);
}

/** Search for books by book title
 * @param {string} book_part The text to match to a book title
*/
export const searchBooks = async (book_part) => {
    return await query("SELECT title, isbn FROM CS317Book WHERE title LIKE ?", ['%'+book_part+'%']);
}