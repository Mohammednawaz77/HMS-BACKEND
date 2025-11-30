import express from "express";
import {
  createBill,
  getBills,
  updateBill,
  deleteBill
} from "../controllers/billingController.js";

import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/create", auth(["ADMIN", "RECEPTIONIST"]), createBill);
router.get("/all", auth(["ADMIN", "RECEPTIONIST"]), getBills);
router.put("/update/:id", auth(["ADMIN"]), updateBill);
router.delete("/delete/:id", auth(["ADMIN"]), deleteBill);

export default router;
