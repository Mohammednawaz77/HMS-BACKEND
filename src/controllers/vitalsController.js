import { prisma } from "../server.js";

// Add vitals (NURSE only)
export const addVitals = async (req, res) => {
  try {
    const { patientId, bloodPressure, heartRate, temperature, notes } = req.body;

    const vitals = await prisma.vitals.create({
      data: {
        patientId,
        nurseId: req.user.id, // logged in nurse
        bloodPressure,
        heartRate,
        temperature,
        notes
      }
    });

    res.json({ message: "Vitals added successfully", vitals });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get vitals for a patient
export const getVitalsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    const vitals = await prisma.vitals.findMany({
      where: { patientId },
      include: { nurse: true }
    });

    res.json(vitals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all vitals (ADMIN + DOCTOR)
export const getAllVitals = async (req, res) => {
  try {
    const vitals = await prisma.vitals.findMany({
      include: {
        patient: true,
        nurse: true
      }
    });

    res.json(vitals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
