import express from "express";
import * as control from '../controllers/user-controller.js';

const router = express.Router();

router.route("/signup").post(control.signupUser);
router.route("/m/login").post(control.loginUser);
router.route("/a/login").post(control.loginUserWithAuthToken);
router.route("/logout").post(control.logoutUser);
router.route("/info/:user").post(control.getUser);
router.route("/badge").post(control.setBadge);

export default router;