// src/routes/doctorRoutes.js
import express from "express";
import {
  createDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor
} from "../controllers/doctorController.js";

import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/create", auth(["ADMIN"]), createDoctor);
router.get("/all", auth(["ADMIN", "RECEPTIONIST", "DOCTOR"]), getDoctors);
router.get("/:id", auth(["ADMIN", "DOCTOR", "RECEPTIONIST"]), getDoctorById);
router.put("/update/:id", auth(["ADMIN"]), updateDoctor);
router.delete("/delete/:id", auth(["ADMIN"]), deleteDoctor);

export default router;
