import express from "express";
import { getReviews, getReviewsForBookIsbn, getReviewsForUser } from '../controllers/review-controller.js';

const router = express.Router();

router.route("/").post(getReviews);
router.route("/i/:isbn").post(getReviewsForBookIsbn);
router.route("/u/:user").post(getReviewsForUser);

export default router;
