import express from "express";
import { searchForInfo } from '../controllers/search-controller.js';

const router = express.Router();

router.route("/").post(searchForInfo);

export default router;