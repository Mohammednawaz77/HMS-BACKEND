import express from "express";
import {
  createLabTest,
  getAllLabTests,
  getLabTestById,
  updateLabTest,
  deleteLabTest
} from "../controllers/labController.js";

import { auth } from "../middleware/auth.js";

const router = express.Router();

// Allowed roles
const labRoles = ["ADMIN", "LAB_TECHNICIAN", "DOCTOR"];

router.post("/create", auth(labRoles), createLabTest);
router.get("/all", auth(labRoles), getAllLabTests);
router.get("/:id", auth(labRoles), getLabTestById);
router.put("/update/:id", auth(labRoles), updateLabTest);
router.delete("/delete/:id", auth(["ADMIN"]), deleteLabTest);

export default router;
