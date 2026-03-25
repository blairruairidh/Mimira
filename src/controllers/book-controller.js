import * as service from '../services/book-service.js';
import { validateUserRequest } from '../util/validation.js';

// Helpers

/** Validate an ISBN number
 * @param {string} isbn The ISBN to validate
 * @return {boolean} Whether the ISBN is valid
*/
const isValidISBN = (isbn) => {
    // Filter out dashes
    isbn = isbn.replace(/[-\s]/g, "");

    // Guardrails against completely invalid ISBNs
    if(!/^\d{9}[\dX]$/.test(isbn) && !/^97[89]\d{10}$/.test(isbn)) return false;

    // Check for ISBN-10 validity
    if(isbn.length === 10) {
        let sum = 0;

        for(let i = 0; i < 9; i++) {
            sum += Number(isbn[i]) * (10 - i);
            mul--;
        }

        const check = isbn[9] === 'X' ? 10 : Number(isbn[9]);

        return (sum + check) % 11 === 0;
    }

    // Check for ISBN-13 validity
    else if(isbn.length === 13) {
        let sum = 0;

        for(let i = 0; i < isbn.length-1; i++) {
            sum += Number(isbn[i]) * (i % 2 === 0 ? 1 : 3);
        }

        return ((10 - (sum % 10)) % 10) === Number(isbn.at(-1));
    }

    else {
        return false;
    }
}

/** Convert an ISBN-10 to an ISBN-13 or strip the dashes from an ISBN-13
 * @param {string} isbn The ISBN to convert
 * @return {string | null} The converted ISBN or null if the ISBN is invalid
*/
const convertISBN = (isbn) => {
    isbn = isbn.replace(/[-\s]/g, "");

    // Just strip the dashes from a 13
    if(isbn.length === 13) return isbn;

    // Check for validity first before converting
    if(isValidISBN(isbn)) {

        // Remove check digit & add prefix
        isbn = "978" + isbn.substring(0, isbn.length-1);
        let sum = 0;

        for(let i = 0; i < isbn.length; i++) {
            sum += Number(isbn[i]) * (i % 2 === 0 ? 1 : 3);
        }

        return isbn + ((10 - (sum % 10)) % 10);
    }

    return null;
}

// Main functions

/** Get all books with a specified isbn
 * @param req The users request
 * @param res The response by the server
 * @example POST /api/books/:isbn
*/
export const getBookByIsbn = async (req, res) => {
    try {
		const is_valid = await validateUserRequest(req, res);

		if(is_valid) {
			if(!req?.params?.isbn) {
				res.status(400).send({
					status: 400,
					msg: "Malformed request received, no ISBN"
				})
				return;
			}

            if(!isValidISBN(req.params.isbn)) {
                res.status(400).send({
                    status: 400,
                    msg: "Invalid ISBN detected"
                });

                return;
            }

            // Convert ISBN-10 to ISBN-13 or strip dashes from ISBN-13
            const isbn = convertISBN(req.params.isbn);

            if(isbn === null) {
                res.status(400).send({
                    status: 400,
                    msg: "Could not format ISBN into correct system"
                });

                return;
            }

			const payload = await service.getBookByIsbn(isbn);

			// Did not find book ISBN
			if(payload.length === 0) {
				const book_info = await service.addBookToDB(isbn);

				if(!book_info) {
					res.status(404).send({
						status: 404,
						isbn: isbn,
						msg: "Unable to find a book with the designated isbn"
					});

					return;
				}

				return res.send({
					status: 200,
					isbn: isbn,
					book: book_info,
				});
			}

			else {
				res.send({
					status: 200,
					isbn: isbn,
					book: payload[0],
				});
			}
		}
    }

    catch(err) {
		res.status(500).send({
			status: 500,
			msg: "An internal error occurred whilst querying the database",
			error: `${err.name} => ${err.message}`
        });
    }
}