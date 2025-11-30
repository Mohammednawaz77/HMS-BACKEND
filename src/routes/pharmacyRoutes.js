import express from "express";
import {
  addMedicine,
  getMedicines,
  getMedicineById,
  updateMedicine,
  deleteMedicine,
  reduceStock
} from "../controllers/pharmacyController.js";

import { auth } from "../middleware/auth.js";

const router = express.Router();

// pharmacy staff + admin allowed
const pharmacyRoles = ["ADMIN", "PHARMACIST"];

router.post("/add", auth(pharmacyRoles), addMedicine);
router.get("/all", auth(pharmacyRoles), getMedicines);
router.get("/:id", auth(pharmacyRoles), getMedicineById);
router.put("/update/:id", auth(pharmacyRoles), updateMedicine);
router.delete("/delete/:id", auth(["ADMIN"]), deleteMedicine);

// stock deduction
router.post("/reduce-stock", auth(pharmacyRoles), reduceStock);

export default router;
