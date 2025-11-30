import { prisma } from "../server.js";

// Create a bill
export const createBill = async (req, res) => {
  try {
    const { patientId, amount, status } = req.body;

    const bill = await prisma.billing.create({
      data: { patientId, amount, status }
    });

    res.json({ message: "Bill created successfully", bill });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all bills
export const getBills = async (req, res) => {
  try {
    const bills = await prisma.billing.findMany({
      include: { } // can link patient later
    });

    res.json(bills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update bill status
export const updateBill = async (req, res) => {
  try {
    const { id } = req.params;

    const update = await prisma.billing.update({
      where: { id },
      data: req.body
    });

    res.json({ message: "Bill updated", update });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete bill
export const deleteBill = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.billing.delete({ where: { id }});
    res.json({ message: "Bill deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
