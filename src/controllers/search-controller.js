import * as service from '../services/search-service.js';
import { validateUserRequest } from "../util/validation.js";

/** Search for information in the database
 * @param req The users request
 * @param res The response to send to the user
 * @example POST /api/search?user=Silas
 * @example POST /api/search?book=1-234-567
*/
export const searchForInfo = async (req, res) => {
    try {
        const is_valid = await validateUserRequest(req, res);

        if(is_valid) {
            let payload = null;
            let type = null;

            if(req?.query?.user) {
                payload = await service.searchUsers(req.query.user);
                type = "user";
            }

            else if(req?.query?.book) {
                payload = await service.searchBooks(req.query.book);
                type = "book";
            }

            else {
                res.send({
                    status: 400,
                    msg: "Malformed request received"
                })
            }

            res.send({
                status: 200,
                result: payload,
                type: type,
                count: payload.length
            })
        }
    }

    catch(err) {
        res.status(500).send({
            status: 500,
            msg: "An internal error occurred whilst querying the database for search results",
			error: `${err.name} => ${err.message}`
        });
    }
}