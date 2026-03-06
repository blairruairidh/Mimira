import express from "express";
import { signupUser, loginUser, loginUserWithAuthToken } from '../controllers/user-controller.js';

const router = express.Router();

router.route("/signup").post(signupUser);
router.route("/m/login").post(loginUser);
router.route("/a/login").post(loginUserWithAuthToken);

export default router;