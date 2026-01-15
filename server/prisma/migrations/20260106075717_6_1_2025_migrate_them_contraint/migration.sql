/*
  Warnings:

  - The `created_at` column on the `project` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `updated_at` column on the `project` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `created_at` column on the `section` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `updated_at` column on the `section` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "project" DROP COLUMN "created_at",
ADD COLUMN     "created_at" TIMESTAMP(3),
DROP COLUMN "updated_at",
ADD COLUMN     "updated_at" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "section" DROP COLUMN "created_at",
ADD COLUMN     "created_at" TIMESTAMP(3),
DROP COLUMN "updated_at",
ADD COLUMN     "updated_at" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "task_completed" (
    "id" UUID NOT NULL,
    "task_id" UUID NOT NULL,
    "completed_date" TIMESTAMP(3),
    "completed_time" TIME(6),
    "created_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "task_completed_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "task_completed" ADD CONSTRAINT "task_completed_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
