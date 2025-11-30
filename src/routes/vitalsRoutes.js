import express from "express";
import {
  addVitals,
  getVitalsByPatient,
  getAllVitals
} from "../controllers/vitalsController.js";

import { auth } from "../middleware/auth.js";

const router = express.Router();

// only nurses can add vitals
router.post("/add", auth(["NURSE"]), addVitals);

// doctor, admin, nurse can view
router.get("/patient/:patientId", auth(["ADMIN", "DOCTOR", "NURSE"]), getVitalsByPatient);

router.get("/all", auth(["ADMIN", "DOCTOR"]), getAllVitals);

export default router;
