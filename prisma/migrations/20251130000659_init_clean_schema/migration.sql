/*
  Warnings:

  - You are about to drop the `Pharmacy` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropIndex
DROP INDEX "Appointment_doctorId_idx";

-- DropIndex
DROP INDEX "Appointment_patientId_idx";

-- DropTable
DROP TABLE "Pharmacy";
