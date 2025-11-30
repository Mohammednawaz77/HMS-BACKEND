import { prisma } from "../server.js";

// Add medicine
export const addMedicine = async (req, res) => {
  try {
    const { name, quantity, price, manufacturer, expiryDate } = req.body;

    const exists = await prisma.medicine.findUnique({
      where: { name }
    });

    if (exists) {
      return res.status(400).json({ error: "Medicine already exists" });
    }

    const medicine = await prisma.medicine.create({
      data: {
        name,
        quantity,
        price,
        manufacturer,
        expiryDate: new Date(expiryDate)
      }
    });

    res.json({ message: "Medicine added", medicine });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all medicines
export const getMedicines = async (req, res) => {
  try {
    const meds = await prisma.medicine.findMany();
    res.json(meds);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single medicine
export const getMedicineById = async (req, res) => {
  try {
    const { id } = req.params;

    const med = await prisma.medicine.findUnique({
      where: { id }
    });

    res.json(med);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update medicine
export const updateMedicine = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await prisma.medicine.update({
      where: { id },
      data: req.body
    });

    res.json({ message: "Medicine updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete medicine
export const deleteMedicine = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.medicine.delete({
      where: { id }
    });

    res.json({ message: "Medicine deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Reduce stock when medicine is sold
export const reduceStock = async (req, res) => {
  try {
    const { id, quantity } = req.body;

    const med = await prisma.medicine.findUnique({
      where: { id }
    });

    if (!med) return res.status(404).json({ error: "Medicine not found" });

    if (med.quantity < quantity) {
      return res.status(400).json({ error: "Not enough stock" });
    }

    const updated = await prisma.medicine.update({
      where: { id },
      data: { quantity: med.quantity - quantity }
    });

    res.json({ message: "Stock updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
