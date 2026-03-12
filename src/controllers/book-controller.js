import * as service from '../services/book-service.js';
import { validateUserRequest } from '../util/validation.js';

// Helpers

/** Validate an ISBN
 * @param {string} isbn The isbn to validate
 * @returns Whether the isbn provided is valid
*/
const isValidISBN = (isbn) => {
    isbn = isbn.replace(/[-\s]/g, "");

    // ISBN-10
    if(isbn.length === 10) {
        if(!/^\d{9}$/.test(isbn)) return false;

        let sum = 0;

        for(let i = 0; i < 9; i++) {
            sum += (i + 1) * Number(isbn[i]);
        }

        sum += 10 * (isbn[9] === "X" ? 10 : Number(isbn[9]));

        return sum % 11 === 0;
    }

    // ISBN-13
    if(isbn.length === 13) {
        if(!/^\d{13}$/.test(isbn)) return false;

        let sum = 0;

        for(let i = 0; i < 12; i++) {
            sum += Number(isbn[i]) * (i % 2 === 0 ? 1 : 3);
        }

        const check = (10 - (sum % 10)) % 10;

        return check === Number(isbn[12]);
    }

    return false;
}

// Main functions

/** Get all books in the database
 * @param req The users request containing the users email & auth token
 * @param res The response by the server
 * @example POST /api/books
*/
export const getAllBooks = async (req, res) => {
    try {
        const is_valid = await validateUserRequest(req, res);

        if(is_valid) {
            const payload = await service.getAllBooks();

            res.send({
                status: 200,
                books: payload,
                count: payload.length
            });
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

/** Get all books with a specified isbn
 * @param req The users request containing the isbn, users email & auth token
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
            }

            if(!isValidISBN(req.params.isbn)) {
                res.status(400).send({
                    status: 400,
                    msg: "Invalid ISBN detected"
                });
            }

            const payload = await service.getBookByIsbn(req.params.isbn);

            // Did not find book ISBN
            if(payload.length === 0) {
                const book_info = await service.addBookToDB(req.params.isbn);

                if(!book_info) {
                    res.status(404).send({
                        status: 404,
                        isbn: req.params.isbn,
                        msg: "Unable to find a book with the designated isbn"
                    });

                    return;
                }

                return res.send({
                    status: 200,
                    isbn: req.param.isbn,
                    book: book_info,
                });
            }

            else {
                res.send({
                    status: 200,
                    isbn: req.params.isbn,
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

// NOT IMPLEMENTED

// Can convert from isbn-10 to isbn-13, might be better to & store all isbns as 13
// Might also be better to store isbns without dashes