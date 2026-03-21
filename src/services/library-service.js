import { query } from '../db.js';

// Services

/** Get library information for a given user
 * @param {string} user The users username to get library info for
 * @return An array of objects containing library information for this given user
*/
export const getLibraryInfo = async (user) => {
    return await query("SELECT b.isbn, b.title, b.author, b.description, b.cover_link, b.category, b.date_published, b.page_count, l.stat FROM CS317Book b JOIN CS317Library l ON l.isbn = b.isbn JOIN CS317User u ON l.email = u.email WHERE u.username = ?", [user]);
}

/** Update library info with a changes object
 * @param {string} user The user to update library information for
 * @param {array} changes The changes array containing objects in the form {isbn, status}
*/
export const updateLibraryInfo = async (user, changes) => {
    let email = await query("SELECT email FROM CS317User WHERE username = ?", [user]);
    email = email[0].email;

    changes.map(async change => {
        await query("INSERT INTO CS317Library (email, isbn, stat) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE stat = VALUES(stat)", [email, change.isbn, change.status]);
    });
}