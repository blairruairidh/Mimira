import express from "express";
import { getReviews, getReviewsForBookIsbn, getReviewsForFeed, getReviewsForUser, makeReviewForUser } from '../controllers/review-controller.js';

const router = express.Router();

router.route("/").post(getReviews);
router.route("/i/:isbn").post(getReviewsForBookIsbn);
router.route("/u/:user").post(getReviewsForUser);
router.route("/add").post(makeReviewForUser);
router.route("/feed").post(getReviewsForFeed)

export default router;