import * as service from '../services/library-service.js';
import { validateUserRequest } from '../util/validation.js';
import { getUserBadgeID } from '../services/user-service.js';

/** Get a users stored library
 * @param req The users request
 * @param res The response to send to the user
 * @example POST /api/library/get
*/
export const getLibrary = async (req, res) => {
    try {
        const is_valid = await validateUserRequest(req, res);

        if(is_valid) {
            const payload = await service.getLibraryInfo(req.get("User"));
            const badge = await getUserBadgeID(req.get("User"));

            res.send({
                status: 200,
                user: req.get("User"),
                badge_id: badge[0].badge_id,
                library: payload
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

/** Update a users stored library
 * @param req The users request
 * @param res The response to send to the user
 * @example POST /api/library/update
*/
export const updateLibrary = async (req, res) => {
    try {
        const is_valid = await validateUserRequest(req, res);

        if(is_valid) {
            if(!req?.body?.changes) {
                res.status(400).send({
                    status: 400,
                    msg: "Malformed request received"
                });
                return;
            }

            await service.updateLibraryInfo(req.get("User"), req.body.changes);

            res.send({
                status: 200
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