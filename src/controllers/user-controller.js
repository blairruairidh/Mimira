import * as service from '../services/user-service.js';
import { validateUserRequest } from '../util/validation.js';
import { getReviewsForUser } from '../services/review-service.js';

/** Sign a user up to the service
 * @param req The users request info
 * @param res The response to send to the user
 * @example POST /api/users/signup
*/
export const signupUser = async (req, res) => {
    try {
        // Make sure user sends correct information
        if(!req?.body?.email || !req?.body?.username || !req?.body?.password) {
            res.status(400).send({
                status: 400,
                msg: "Malformed request received"
            });

            return;
        }

        const does_user_exist = await service.isUserAlreadySignedUp(req.body.email);

        if(does_user_exist) {
            res.status(409).send({
                status: 409,
                msg: "User already exists under that email"
            });

            return;
        }

        const does_username_exist = await service.doesUsernameExist(req.body.username);

        if(does_username_exist) {
            res.status(406).send({
                status: 406,
                msg: "Username is already taken"
            });

            return;
        }

        // Encrypt password with salt
        const encryption = await service.encryptPassword(req.body.password);

        // Insert into DB valid values
        const payload = await service.signupUser(req.body.email, req.body.username, encryption);

        // Return to user with 201 created code & their 'auth' token
        res.send({
            status: 201,
            token: payload
        });
    }

    catch(err) {
        res.status(500).send({
            status: 500,
			msg: "An internal error occurred whilst querying the database for user signup",
			error: `${err.name} => ${err.message}`
        });
    }
}

/** Log a user into the service
 * @param req The users request info
 * @param res The response to send to the user
 * @example POST /api/users/m/login
*/
export const loginUser = async (req, res) => {
    try {
        // Make sure user sends correct information
        if(!req?.body?.email || !req?.body?.password) {
            res.status(400).send({
                status: 400,
                msg: "Malformed request received"
            });

            return;
        }

        const is_valid_creds = await service.validateManualLoginCredentials(req.body.email, req.body.password);

        if(!is_valid_creds) {
            res.status(403).send({
                status: 403,
                msg: "Invalid email or password provided"
            });

            return;
        }

        // Regenerate an auth code for this user as they logged in manually
        const payload = await service.manualUserLogin(req.body.email);

        // Return to user with 200 OK code & their new 'auth' token
        res.send({
            status: 200,
            user: payload[0].username,
            token: payload[1]
        });
    }

    catch(err) {
        res.status(500).send({
            status: 500,
			msg: "An internal error occurred whilst querying the database for user manual login",
			error: `${err.name} => ${err.message}`
        });
    }
}

/** Log a user out of the service
 * @param req The users request
 * @param res The response to send to the user
 * @example POST /api/users/logout
*/
export const logoutUser = async (req, res) => {
    try {
        const is_valid = await validateUserRequest(req, res);

        if(is_valid) {
            await service.logoutUser(req.get("User"));

            res.send({
                status: 200
            });
        }
    }

    catch(err) {
        res.status(500).send({
            status: 500,
			msg: "An internal error occurred whilst querying the database for user logout",
			error: `${err.name} => ${err.message}`
        });
    }
}

/** Log a user into the service using the auth token & username
 * @param req The users request
 * @param res The response to the user
 * @example POST /api/users/a/login
*/
export const loginUserWithAuthToken = async (req, res) => {
    try {
        // Make sure user sends correct information
        if(!req?.body?.username || !req?.body?.token) {
            res.status(400).send({
                status: 400,
                msg: "Malformed request received"
            });
        }

        const is_valid_token = await service.validateAuthToken(req.body.username, req.body.token);

        if(!is_valid_token) {
            res.status(403).send({
                status: 403,
                msg: "Invalid user or token provided"
            });
        }

        return res.send({
            status: 200,
            token: req.body.token
        });
    }

    catch(err) {
        res.status(500).send({
            status: 500,
			msg: "An internal error occurred whilst querying the database for user token login",
			error: `${err.name} => ${err.message}`
        });
    }
}

/** Get information about a user
 * @param req The user request
 * @param res The response to send to the user
 * @example POST /api/users/info/:user
*/
export const getUser = async (req, res) => {
    try {
        const is_valid = await validateUserRequest(req, res);

        if(is_valid) {
            if(!req?.params?.user) {
                res.status(400).send({
                    status: 400,
                    msg: "Malformed request received"
                });
                return;
            }

            const user_info = await service.getUserInfo(req.params.user);
            const payload = await getReviewsForUser(req.params.user);

            return res.send({
                status: 200,
                user: user_info[0],
                info: payload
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

/** Set the users current badge
 * @param req The user request
 * @param res The response to the user
 * @example POST /api/users/badge
*/
export const setBadge = async (req, res) => {
    try {
        const is_valid = await validateUserRequest(req, res);

        if(is_valid) {
            if(!req?.body) {
                res.status(400).send({
                    status: 400,
                    msg: "Malformed request received"
                });
            }

            await service.setUserBadgeID(req.get("User"),  req.body.id);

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