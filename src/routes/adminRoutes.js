import express from "express";
import {
  createUser,
  getUsers,
  deleteUser,
  updateUser,
  forcePasswordReset
} from "../controllers/adminController.js";

import { auth } from "../middleware/auth.js";

const router = express.Router();

// Only ADMIN can access these routes
router.post("/create", auth(["ADMIN"]), createUser);
router.get("/all", auth(["ADMIN"]), getUsers);
router.delete("/delete/:id", auth(["ADMIN"]), deleteUser);
router.put("/update/:id", auth(["ADMIN"]), updateUser);
router.post("/force-reset", auth(["ADMIN"]), forcePasswordReset);

export default router;
