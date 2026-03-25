import { query } from '../db.js';
import { randomBytes, subtle } from 'crypto';
import { v4 as uuidv4 } from 'uuid';

// Helpers

/** Generate a unique uuid4 token
 * @returns {string} The unique uuid4 token as a string
*/
export const generateLoginToken = () => {
    return uuidv4();
}

/** Encrypt a users password using SHA256 & salting
 * @param {string} password The password to encrypt
 * @returns {{ hash: string, salt: string }} An object containing both the hashed password & the salt used in the encryption process
*/
export const encryptPassword = async (password) => {
    // https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest

    const salt = randomBytes(25).toString('hex');

    const encoded_password = new TextEncoder().encode(password + salt);
    const hash_buffer = await subtle.digest("SHA-256", encoded_password);
    const hash_hex = Buffer.from(new Uint8Array(hash_buffer)).toString('hex');

    return {
        hash: hash_hex,
        salt: salt
    };
}

// Services

/** Validate whether a user is already signed up to the service
 * @param {string} email The users email
 * @returns {boolean} Whether the user is already signed up
*/
export const isUserAlreadySignedUp = async (email) => {
    const user_signed_up = await query("SELECT * FROM CS317User WHERE email = ?", [email]);

    return user_signed_up.length > 0;
}

/** Validate whether a user already has a given username
 * @param {string} username The username to check
 * @returns {boolean} Whether the username is in use
*/
export const doesUsernameExist = async (username) => {
    const does_user_exist = await query("SELECT * FROM CS317User WHERE username = ?", [username]);

    return does_user_exist.length > 0;
}

/** Sign a user up to the service using their email, username & hash-salt pair
 * @param {string} email The users email
 * @param {string} username The users username
 * @param {{ hash: string, salt: string }} key An object containing a hash (string) & a salt (string)
 * @returns {string} A unique uuid4 token
*/
export const signupUser = async (email, username, key) => {
    const token = generateLoginToken();

    await query("INSERT INTO CS317User (email, username, pword, salt, ltoken) VALUES (?, ?, ?, ?, ?)", [email, username, key.hash, key.salt, token]);

    return token;
}

/** Validate a users authentication token from the db
 * @param {string} user The users username
 * @param {string} token The users uuid4 token
 * @returns {boolean} Whether the token & user pair are valid
*/
export const validateAuthToken = async (user, token) => {
    const valid_token = await query("SELECT * FROM CS317User WHERE username = ? AND ltoken = ?", [user, token]);

    return valid_token.length > 0;
}

/** Validate a users manual login credentials
 * @param {string} email The users email
 * @param {string} password The users password
 * @returns {boolean} Whether the credentials are valid
*/
export const validateManualLoginCredentials = async (email, password) => {
    const user = await query("SELECT * FROM CS317User WHERE email = ?", [email]);

    if(user.length === 0) {
        return false;
    }

    const encoded_password = new TextEncoder().encode(password + user[0].salt);
    const hash_buffer = await subtle.digest("SHA-256", encoded_password);
    const hash_hex = Buffer.from(new Uint8Array(hash_buffer)).toString('hex');

    return hash_hex === user[0].pword;
}

/** Log a user in using their email
 * @param {string} email The users email
 * @returns {string} A new auth token for the user to use
*/
export const manualUserLogin = async (email) => {
    const token = generateLoginToken();

    await query("UPDATE CS317User SET ltoken = ? WHERE email = ?", [token, email]);
    const user = await query("SELECT username FROM CS317User WHERE email = ?", [email]);

    return [user[0], token];
}

/** Get information about a user with a given username
 * @param {string} user The username to get info about
 * @return The information about the user
*/
export const getUserInfo = async (user) => {
    const out = await query("SELECT username, badge_id FROM CS317User WHERE username = ?", [user]);
    return out;
}

/** Get a users current badge ID
 * @param {string} user The username to get the badge for
 * @return The badge ID for this user
*/
export const getUserBadgeID = async (user) => {
    return await query("SELECT badge_id FROM CS317User WHERE username = ?", [user]);
}

/** Set the users badge ID
 * @param {string} user The users username
 * @param {number} id The new badge ID
*/
export const setUserBadgeID = async (user, id) => {
    await query("UPDATE CS317User SET badge_id = ? WHERE username = ?", [id, user]);
}

/** Log a user out and update their login token
 * @param {string} user The user to log out
*/
export const logoutUser = async (user) => {
    const token = generateLoginToken();
    await query("UPDATE CS317User SET ltoken = ? WHERE username = ?", [token, user]);
}