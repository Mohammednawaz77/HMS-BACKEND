// src/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import { PrismaClient } from "@prisma/client";

import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js"; // ensure file exists
import appointmentRoutes from "./routes/appointmentRoutes.js";
import pharmacyRoutes from "./routes/pharmacyRoutes.js";
import labRoutes from "./routes/labRoutes.js";
import vitalsRoutes from "./routes/vitalsRoutes.js";
import billingRoutes from "./routes/billingRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";





dotenv.config();

const app = express();
export const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// health
app.get("/", (req, res) => res.send("HMS Backend is running..."));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/pharmacy", pharmacyRoutes);
app.use("/api/labs", labRoutes);
app.use("/api/vitals", vitalsRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/dashboard", dashboardRoutes)



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
