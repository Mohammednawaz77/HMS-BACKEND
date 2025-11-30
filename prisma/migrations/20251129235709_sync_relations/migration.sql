/*
  Warnings:

  - You are about to drop the column `pulse` on the `Vitals` table. All the data in the column will be lost.
  - You are about to drop the column `recordedAt` on the `Vitals` table. All the data in the column will be lost.
  - Added the required column `heartRate` to the `Vitals` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nurseId` to the `Vitals` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Vitals" DROP COLUMN "pulse",
DROP COLUMN "recordedAt",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "heartRate" INTEGER NOT NULL,
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "nurseId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "Doctor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Billing" ADD CONSTRAINT "Billing_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Vitals" ADD CONSTRAINT "Vitals_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Vitals" ADD CONSTRAINT "Vitals_nurseId_fkey" FOREIGN KEY ("nurseId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
