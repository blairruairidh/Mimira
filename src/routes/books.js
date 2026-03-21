import express from "express";
import * as control from '../controllers/book-controller.js';

// Register route functions for each type of request (e.g. GET, POST, etc)
const router = express.Router();

router.route("/").post(control.getAllBooks);
router.route("/:isbn").post(control.getBookByIsbn);

export default router;