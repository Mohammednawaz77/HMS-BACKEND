import { prisma } from "../server.js";

// Create appointment
export const createAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, date, reason, status } = req.body;

    const appointment = await prisma.appointment.create({
      data: {
        patientId,
        doctorId,
        date: new Date(date),
        reason,
        status: status || "Pending"
      }
    });

    res.json({ message: "Appointment created successfully", appointment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all appointments
export const getAppointments = async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({
      include: {
        patient: true,
        doctor: true
      }
    });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get appointment by ID
export const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: { patient: true, doctor: true }
    });

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update appointment
export const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await prisma.appointment.update({
      where: { id },
      data: req.body
    });

    res.json({ message: "Appointment updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete appointment
export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.appointment.delete({ where: { id }});

    res.json({ message: "Appointment deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
