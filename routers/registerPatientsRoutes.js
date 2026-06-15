import express from "express"
import registerPatientsController from "../controllers/registerPatientsController.js"
import upload from "../utils/CloudinaryConfig.js"

const router = express.Router();

router.route("/").post(upload.single("profilePhoto"),registerPatientsController.register)
router.route("/verifyCodeEmail").post(upload.single("profilePhoto"),registerPatientsController.verifyCode)

export default router;

