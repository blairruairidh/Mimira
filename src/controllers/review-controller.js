import * as service from '../services/review-service.js';
import { doesUsernameExist } from '../services/user-service.js';
import { validateUserRequest } from '../util/validation.js';

/** Get a number of reviews (default: 20)
 * @param req The users request
 * @param res The response to send to the user
 * @example POST /api/reviews => 20 entries
 * @example POST /api/reviews?size=100 => 100 entries
*/
export const getReviews = async (req, res) => {
    // Can be called with a limit, otherwise default 20
    try {
        const is_valid = await validateUserRequest(req, res);

        if(is_valid) {
            let payload;
            let size = 20;

            if(req?.query?.size) {
                size = parseInt(req.query.size);
                payload = await service.getReviews(parseInt(req.query.size));
            }

            else {
                payload = await service.getReviews(20);
            }

            res.send({
                status: 200,
                limit: size,
                reviews: payload,
                count: payload.length
            });
        }
    }

    catch(err) {
        res.status(500).send({
            status: 500,
            msg: "An internal error occurred whilst querying the database for reviews",
            error: `${err.name} => ${err.message}`
        });
    }
}

/** Get all reviews for a given book ISBN
 * @param req The users request containing the isbn
 * @param res The response to send to the user
 * @example POST /api/reviews/i/:isbn
*/
export const getReviewsForBookIsbn = async (req, res) => {
    try {
        const is_valid = await validateUserRequest(req, res);

        if(is_valid) {
            const payload = await service.getReviewsForBookIsbn(req.params.isbn);

            res.send({
                status: 200,
                isbn: req.params.isbn,
                reviews: payload,
                count: payload.length
            });
        }
    }

    catch(err) {
        res.status(500).send({
            status: 500,
            msg: "An internal error occurred whilst querying the database for book reviews",
            error: `${err.name} => ${err.message}`
        });
    }
}

/** Get all reviews for a given user
 * @param req The users request containing the username
 * @param res The response to send to the user
 * @example POST /api/reviews/u/:user
*/
export const getReviewsForUser = async (req, res) => {
    try {
        const is_valid = validateUserRequest(req, res);

        if(is_valid) {
            const payload = await service.getReviewsForUser(req.params.user);

            res.send({
                status: 200,
                user: req.params.user,
                reviews: payload,
                count: payload.length
            });
        }
    }

    catch(err) {
        res.status(500).send({
            status: 500,
            msg: "An internal error occurred whilst querying the database for user reviews",
            error: `${err.name} => ${err.message}`
        });
    }
}

/** Get reviews for a users home feed
 * @param req The users request
 * @param res The response to send to the user
*/
export const getReviewsForFeed = async (req, res) => {
    try {
        const is_valid = validateUserRequest(req, res);

        if(is_valid) {
            let payload;
            let size = 20;

            if(req?.query?.size) {
                size = parseInt(req.query.size);
            }

            payload = await service.getFeedReviews(req.get("User"), size, req.body.seen);

            res.send({
                status: 200,
                reviews: payload,
                count: payload.length
            });
        }
    }

    catch(err) {
        res.status(500).send({
            status: 500,
            msg: "An internal error occurred whilst querying the database for user @ reviews",
            error: `${err.name} => ${err.message}`
        });
    }
}

/** Parse content and replace any mentions with canonical version
 * @param {string} content The content to parse
 * @returns The content parsed with canonical mentions
*/
const parseMentions = async (content) => {

    // Strip content of all fake canonical @'s
    content = content.replace(/@\[(\w+)]/g, '@$1');

    // Example match: @user (only if exists already in db)
    const mentioned = /(?:^|\s)@([a-zA-Z0-9_]+)/g;

    const matches = [...content.matchAll(mentioned)];

    if(!matches.length) return { content: content, mention: false }

    const users = [...new Set(matches.map(m => m[1]))];

    const existence = {};

    await Promise.all(
        users.map(async (u) => {
            if(!u.length > 18) {
                existence[u] = await doesUsernameExist(u);
            }
        })
    );

    const parsed = content.replace(mentioned, (match, user) => {
        if(existence[user]) {
            return `@[${user}]`;
        }

        return match;
    });

    return {
        content: parsed,
        mention: Object.values(existence).some(Boolean)
    }
}

/** Post a review by a user
 * @param req The users request containing post information
 * @param res The response to send to the user
*/
export const makeReviewForUser = async (req, res) => {
    try {
        const is_valid = validateUserRequest(req, res);

        if(is_valid) {

            if(!req?.body?.content || !req?.body?.review || !req?.body?.isbn) {
                res.status(400).send({
                    status: 400,
                    msg: "Malformed request received"
                });
            }

            else {
                const already_reviewed = await service.checkUserReviewExists(req.get("User"), req.body.isbn);

                if(already_reviewed) {
                    res.status(403).send({
                        status: 403,
                        msg: "This user has already reviewed a book with this isbn"
                    });
                    return;
                }

                const parsed = await parseMentions(req.body.content);

                const post = {
                    user: req.get("User"),
                    isbn: req.body.isbn,
                    content: parsed.content,
                    review: req.body.review,
                    is_mention: parsed.mention
                }

                await service.addReview(req.get("User"), req.body.isbn, parsed.content, req.body.review, parsed.mention);

                res.send({
                    status: 201,
                    post: post
                })
            }
        }
    }

    catch(err) {
        res.status(500).send({
            status: 500,
            msg: "An internal error occurred whilst adding a review",
            error: `${err.name} => ${err.message}`
        });
    }
}