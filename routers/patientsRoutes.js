import express from "express"
import patientsController from "../controllers/patientsController.js"
import upload from "../utils/CloudinaryConfig.js"

const router = express.Router();

router.route("/")
.get(patientsController.getAllPatients)
.post(upload.single("profilePhoto"),patientsController.insertPatients);


router.route("/id")
.put(upload.single("profilePhoto"),patientsController.updatePatients)
.delete(patientsController.deletePatients);

export default router;

