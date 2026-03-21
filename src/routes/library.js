import express from "express";
import * as control from "../controllers/library-controller.js";

const router = express.Router();

router.route("/get").post(control.getLibrary);
router.route("/update").post(control.updateLibrary);

export default router;