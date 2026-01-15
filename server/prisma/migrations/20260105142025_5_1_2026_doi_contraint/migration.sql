-- AlterTable
ALTER TABLE "task" ADD COLUMN     "time_start" TIME(6),
ALTER COLUMN "date_start" DROP DEFAULT;
