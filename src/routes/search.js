import express from "express";
import * as control from '../controllers/search-controller.js';

const router = express.Router();

router.route("/").post(control.searchForInfo);

export default router;