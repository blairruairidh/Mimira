import express from "express";
import * as control from '../controllers/review-controller.js';

const router = express.Router();

router.route("/").post(control.getReviews);
router.route("/i/:isbn").post(control.getReviewsForBookIsbn);
router.route("/u/:user").post(control.getReviewsForUser);
router.route("/add").post(control.makeReviewForUser);
router.route("/feed").post(control.getReviewsForFeed)

export default router;