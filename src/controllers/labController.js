import { prisma } from "../server.js";

// Add a new lab test
export const createLabTest = async (req, res) => {
  try {
    const { patientId, doctorId, testName, result, date } = req.body;

    const labTest = await prisma.labTest.create({
      data: {
        patientId,
        doctorId,
        testName,
        result,
        date: date ? new Date(date) : new Date()
      }
    });

    res.json({ message: "Lab test created", labTest });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all lab tests
export const getAllLabTests = async (req, res) => {
  try {
    const tests = await prisma.labTest.findMany({
      include: {
        patient: true,
        doctor: true
      }
    });
    res.json(tests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get specific lab test
export const getLabTestById = async (req, res) => {
  try {
    const { id } = req.params;

    const test = await prisma.labTest.findUnique({
      where: { id },
      include: { patient: true, doctor: true }
    });

    res.json(test);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update lab test
export const updateLabTest = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await prisma.labTest.update({
      where: { id },
      data: req.body
    });

    res.json({ message: "Lab test updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete lab test
export const deleteLabTest = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.labTest.delete({
      where: { id }
    });

    res.json({ message: "Lab test deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
