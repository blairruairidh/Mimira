import { query } from '../db.js';

// Services

export const getReviews = async (limit) => {
    return await query("SELECT * FROM CS317Review ORDER BY created_at ASC LIMIT ?", [limit]);
}

export const getReviewsForBookIsbn = async (isbn) => {
    return await query("SELECT * FROM CS317Review WHERE isbn = ? ORDER BY created_at ASC", [isbn]);
}

export const getReviewsForUser = async (user) => {
    return await query("SELECT r.email, r.isbn, r.content, r.review, r.created_at FROM CS317Review r JOIN CS317User u ON r.email = u.email AND u.username = ? ORDER BY created_at ASC", [user]);
}
