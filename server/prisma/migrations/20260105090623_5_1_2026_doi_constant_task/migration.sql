/*
  Warnings:

  - Made the column `user_id` on table `task` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "task" ALTER COLUMN "user_id" SET NOT NULL;
