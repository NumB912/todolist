/*
  Warnings:

  - You are about to drop the column `google_id` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `image_id` on the `user` table. All the data in the column will be lost.
  - You are about to drop the `image` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "user" DROP CONSTRAINT "user_image_id_fkey";

-- AlterTable
ALTER TABLE "user" DROP COLUMN "google_id",
DROP COLUMN "image_id";

-- DropTable
DROP TABLE "image";
