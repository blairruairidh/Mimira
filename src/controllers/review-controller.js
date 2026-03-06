import * as service from '../services/review-service.js';
import { validateAuthToken } from '../services/user-service.js';

/** Validate user request body
 * @param req The user request containing a username & an auth token
 * @param res The response to send to the user
 * @returns Whether the request is valid
*/
const validateUserRequest = async (req, res) => {
	if(!req?.body?.username || !req?.body?.token) {
		res.status(400).send({
			status: 400,
			msg: "Malformed request received"
		});
		
		return false;
	}

	const valid_token = await validateAuthToken(req.body.username, req.body.token);

	if(!valid_token) {
		res.status(403).send({
			status: 403,
			msg: "Unauthorized access to resources without a valid username & token"
		});

		return false;
	}

	return true;
}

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