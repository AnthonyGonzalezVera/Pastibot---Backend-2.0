/*
  Warnings:

  - You are about to drop the column `days` on the `Medicine` table. All the data in the column will be lost.
  - You are about to drop the column `time` on the `Medicine` table. All the data in the column will be lost.
  - Added the required column `time` to the `Reminder` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Medicine" DROP COLUMN "days",
DROP COLUMN "time",
ADD COLUMN     "caregiverId" INTEGER,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "qrData" JSONB,
ADD COLUMN     "stock" INTEGER;

-- AlterTable
ALTER TABLE "Reminder" ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "label" TEXT,
ADD COLUMN     "repeat" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "time" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Medicine" ADD CONSTRAINT "Medicine_caregiverId_fkey" FOREIGN KEY ("caregiverId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
