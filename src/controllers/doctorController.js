// src/controllers/doctorController.js
import { prisma } from "../server.js";

export const createDoctor = async (req, res) => {
  try {
    const { name, specialty, experience } = req.body;
    const doctor = await prisma.doctor.create({
      data: { name, specialty, experience }
    });
    res.json({ message: "Doctor created successfully", doctor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDoctors = async (req, res) => {
  try {
    const doctors = await prisma.doctor.findMany();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await prisma.doctor.findUnique({ where: { id }});
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await prisma.doctor.update({ where: { id }, data: req.body });
    res.json({ message: "Doctor updated successfully", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.doctor.delete({ where: { id }});
    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
