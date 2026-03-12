import { validateAuthToken } from "../services/user-service.js";

/** Validate user request
 * @param req The user request containing a username & an auth token
 * @param res The response to send to the user
 * @returns Whether the request is valid
*/
export const validateUserRequest = async (req, res) => {
    if(!req?.get("User") || !req?.get("AuthToken")) {
        res.status(400).send({
            status: 400,
            msg: "Malformed request received"
        });

        return false;
    }

    const valid_token = await validateAuthToken(req.get("User"), req.get("AuthToken"));

    if(!valid_token) {
        res.status(403).send({
            status: 403,
            msg: "Unauthorized access to resources without a valid username & token"
        });

        return false;
    }

    return true;
}