/*
  Warnings:

  - The `created_at` column on the `user` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `updated_at` column on the `user` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "user" DROP COLUMN "created_at",
ADD COLUMN     "created_at" DATE,
DROP COLUMN "updated_at",
ADD COLUMN     "updated_at" DATE;
