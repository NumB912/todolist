/*
  Warnings:

  - You are about to drop the column `children_id` on the `task` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "task" DROP COLUMN "children_id",
ALTER COLUMN "date_start" SET DATA TYPE DATE,
ALTER COLUMN "date_end" SET DATA TYPE DATE,
ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMPTZ(6),
ALTER COLUMN "updated_at" SET DATA TYPE TIMESTAMPTZ(6);
