/*
  Warnings:

  - The primary key for the `piority` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "task" DROP CONSTRAINT "task_piority_id_fkey";

-- AlterTable
ALTER TABLE "piority" DROP CONSTRAINT "piority_pkey",
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "piority_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "task" ALTER COLUMN "piority_id" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_piority_id_fkey" FOREIGN KEY ("piority_id") REFERENCES "piority"("id") ON DELETE CASCADE ON UPDATE CASCADE;
