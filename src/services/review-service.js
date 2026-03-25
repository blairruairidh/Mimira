import { query } from '../db.js';

// Services

/** Get all reviews
 * @param {int} limit The max amount to retrieve
 * @returns An object containing all matching queries
*/
export const getReviews = async (limit) => {
    return await query("SELECT * FROM CS317Review ORDER BY created_at DESC LIMIT ?", [limit]);
}

/** Check if a user has already reviewed this book
 * @param user The users username
 * @param isbn The books isbn
 * @returns Whether a user already has a post for this book
*/
export const checkUserReviewExists = async (user, isbn) => {
    const body = await query("SELECT r.email, r.isbn FROM CS317Review r JOIN CS317Book b ON r.isbn = b.isbn JOIN CS317User u ON r.email = u.email WHERE u.username = ? AND b.isbn = ?",  [user, isbn]);

    return body.length > 0;
}

/** Get all reviews with a specified book isbn
 * @param {string} isbn The books isbn
 * @param {number} limit The number of reviews to return
 * @param {array} seen The IDs of previously seen book IDs
 * @returns An object containing all matching queries
*/
export const getReviewsForBookIsbn = async (isbn, limit, seen) => {

    if(seen.length == 0) {

        return await query("SELECT u.username, b.title, b.isbn, r.content, r.review, r.created_at, r.id, r.is_mention FROM CS317Review r JOIN CS317Book b ON b.isbn = r.isbn JOIN CS317User u ON u.email = r.email WHERE r.isbn = ? ORDER BY created_at DESC LIMIT ?", [isbn, limit]);
    }

    return await query("SELECT u.username, b.title, b.isbn, r.content, r.review, r.created_at, r.id, r.is_mention FROM CS317Review r JOIN CS317Book b ON b.isbn = r.isbn JOIN CS317User u ON u.email = r.email WHERE r.isbn = ? AND r.id NOT IN ? ORDER BY created_at DESC LIMIT ?", [isbn, seen, limit]);
}

/** Get all reviews posted by a user
 * @param {string} user The users name
 * @returns An object containing all matching queries
*/
export const getReviewsForUser = async (user) => {
    return await query("SELECT u.username, b.title, r.isbn, r.content, r.review, r.created_at, r.id FROM CS317Review r JOIN CS317User u ON r.email = u.email JOIN CS317Book b ON b.isbn = r.isbn AND u.username = ? ORDER BY created_at DESC", [user]);
}

/** Get a set of feed reviews
 * @param {string} user The users name
 * @param {number} limit The max number of reviews to get
 * @param {number[]} seen Array of review IDs to avoid retrieving
 * @returns An array of review objects
*/
export const getFeedReviews = async (user, limit, seen) => {
    const mention_pattern = `%@[${user}]%`;

    if(seen.length == 0) {
        return await query("SELECT username, title, isbn, content, review, created_at, id FROM (SELECT u.username, b.title, b.isbn, r.content, r.review, r.created_at, r.id, 1 AS priority FROM CS317Review r JOIN CS317Book b ON r.isbn = b.isbn JOIN CS317User u ON r.email = u.email WHERE r.is_mention = FALSE OR r.content LIKE ? UNION ALL SELECT u.username, b.title, b.isbn, r.content, r.review, r.created_at, r.id, 2 AS priority FROM CS317Review r JOIN CS317Book b ON r.isbn = b.isbn JOIN CS317User u ON r.email = u.email WHERE NOT (r.is_mention = FALSE OR r.content LIKE ?)) t ORDER BY priority, created_at DESC LIMIT ?", [mention_pattern, mention_pattern, limit]);
    }

    return await query("SELECT username, title, isbn, content, review, created_at, id FROM (SELECT u.username, b.title, b.isbn, r.content, r.review, r.created_at, r.id, 1 AS priority FROM CS317Review r JOIN CS317Book b ON r.isbn = b.isbn JOIN CS317User u ON r.email = u.email WHERE (r.is_mention = FALSE OR r.content LIKE ?) AND r.id NOT IN (?) UNION ALL SELECT u.username, b.title, b.isbn, r.content, r.review, r.created_at, r.id, 2 AS priority FROM CS317Review r JOIN CS317Book b ON r.isbn = b.isbn JOIN CS317User u ON r.email = u.email WHERE NOT (r.is_mention = FALSE OR r.content LIKE ?) AND r.id NOT IN (?)) t ORDER BY priority, created_at DESC LIMIT ?", [mention_pattern, seen, mention_pattern, seen, limit]);
}

/** Add a review by a user
 * @param {string} user The users name
 * @param {string} isbn The books isbn
 * @param {string} content The content of the review
 * @param {number} review The review score
 * @param {boolean} is_mention Does the review mention users
*/
export const addReview = async (user, isbn, content, review, is_mention) => {
    const email = await query("SELECT email FROM CS317User WHERE username = ?", [user]);

    await query("INSERT INTO CS317Review (email, isbn, content, review, is_mention) VALUES (?, ?, ?, ?, ?)", [email[0].email, isbn, content, review, is_mention]);
}