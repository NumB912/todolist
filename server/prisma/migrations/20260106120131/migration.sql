/*
  Warnings:

  - The primary key for the `repeat` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "task" DROP CONSTRAINT "task_repeat_id_fkey";

-- AlterTable
ALTER TABLE "repeat" DROP CONSTRAINT "repeat_pkey",
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "repeat_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "task" ADD COLUMN     "time_end" TIME(6),
ALTER COLUMN "repeat_id" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_repeat_id_fkey" FOREIGN KEY ("repeat_id") REFERENCES "repeat"("id") ON DELETE CASCADE ON UPDATE CASCADE;
