import express from "express";
import {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient
} from "../controllers/patientController.js";

import { auth } from "../middleware/auth.js";

const router = express.Router();

// Allow ADMIN, DOCTOR, NURSE, RECEPTIONIST to access patient data
const allowedRoles = ["ADMIN", "DOCTOR", "NURSE", "RECEPTIONIST"];

router.post("/create", auth(allowedRoles), createPatient);
router.get("/all", auth(allowedRoles), getPatients);
router.get("/:id", auth(allowedRoles), getPatientById);
router.put("/update/:id", auth(allowedRoles), updatePatient);
router.delete("/delete/:id", auth(["ADMIN"]), deletePatient); // only admin can delete

export default router;
