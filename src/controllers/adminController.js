import { prisma } from "../server.js";
import { hashPassword } from "../utils/hash.js";

// Create any user (doctor, pharmacist, lab-tech, nurse, receptionist)
export const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await prisma.user.findUnique({ where: { email }});
    if (exists) return res.json({ message: "User already exists" });

    const hashed = await hashPassword(password);

    const user = await prisma.user.create({
      data: { name, email, password: hashed, role }
    });

    res.json({ message: "User created successfully", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// All users list
export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.user.delete({ where: { id }});
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update user details
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const updated = await prisma.user.update({
      where: { id },
      data
    });

    res.json({ message: "User updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Force password reset for user
export const forcePasswordReset = async (req, res) => {
  try {
    const { id } = req.body;

    const updated = await prisma.user.update({
      where: { id },
      data: { forcePasswordReset: true }
    });

    res.json({
      message: "Password reset forced for this user",
      updated
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
