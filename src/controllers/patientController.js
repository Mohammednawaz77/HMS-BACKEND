import { prisma } from "../server.js";

// Create patient
export const createPatient = async (req, res) => {
  try {
    const { name, age, gender, phone, address, medicalHistory } = req.body;

    const patient = await prisma.patient.create({
      data: {
        name,
        age,
        gender,
        phone,
        address,
        medicalHistory
      }
    });

    res.json({ message: "Patient created successfully", patient });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all patients
export const getPatients = async (req, res) => {
  try {
    const patients = await prisma.patient.findMany();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get specific patient
export const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;

    const patient = await prisma.patient.findUnique({
      where: { id }
    });

    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update patient
export const updatePatient = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await prisma.patient.update({
      where: { id },
      data: req.body
    });

    res.json({ message: "Patient updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete patient
export const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.patient.delete({
      where: { id }
    });

    res.json({ message: "Patient deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
