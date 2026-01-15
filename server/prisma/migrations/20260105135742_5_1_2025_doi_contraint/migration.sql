/*
  Warnings:

  - The `date_start` column on the `task` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `date_end` column on the `task` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `created_at` column on the `task` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `updated_at` column on the `task` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "task" DROP COLUMN "date_start",
ADD COLUMN     "date_start" DATE DEFAULT CURRENT_TIMESTAMP,
DROP COLUMN "date_end",
ADD COLUMN     "date_end" DATE,
DROP COLUMN "created_at",
ADD COLUMN     "created_at" DATE DEFAULT CURRENT_TIMESTAMP,
DROP COLUMN "updated_at",
ADD COLUMN     "updated_at" DATE;
