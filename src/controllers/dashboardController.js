import { prisma } from "../server.js";

export const getDashboardStats = async (req, res) => {
  try {
    const patients = await prisma.patient.count();
    const doctors = await prisma.doctor.count();
    const appointments = await prisma.appointment.count();
    const bills = await prisma.billing.count();
    const medicines = await prisma.medicine.count();

    res.json({
      patients,
      doctors,
      appointments,
      bills,
      medicines
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
