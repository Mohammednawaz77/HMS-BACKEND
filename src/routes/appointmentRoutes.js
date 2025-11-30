import express from "express";
import {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment
} from "../controllers/appointmentController.js";

import { auth } from "../middleware/auth.js";

const router = express.Router();

// Roles allowed to manage appointments
const allowedRoles = ["ADMIN", "RECEPTIONIST", "DOCTOR"];

router.post("/create", auth(allowedRoles), createAppointment);
router.get("/all", auth(allowedRoles), getAppointments);
router.get("/:id", auth(allowedRoles), getAppointmentById);
router.put("/update/:id", auth(allowedRoles), updateAppointment);
router.delete("/delete/:id", auth(["ADMIN"]), deleteAppointment);

export default router;
