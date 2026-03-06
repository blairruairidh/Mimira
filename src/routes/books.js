import express from "express";
import { getAllBooks, getBookByIsbn } from '../controllers/book-controller.js';

// Register route functions for each type of request (e.g. GET, POST, etc)
const router = express.Router();

router.route("/").post(getAllBooks);
router.route("/:isbn").post(getBookByIsbn);

export default router;