/*
  Warnings:

  - A unique constraint covering the columns `[user_id,paymentId]` on the table `orders` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `paymentId` to the `orders` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "orders" ADD COLUMN     "paymentId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "orders_user_id_paymentId_key" ON "orders"("user_id", "paymentId");
