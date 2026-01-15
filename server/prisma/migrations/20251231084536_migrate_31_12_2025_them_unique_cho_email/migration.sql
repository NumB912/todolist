-- CreateTable
CREATE TABLE "image" (
    "id" UUID NOT NULL,
    "url" VARCHAR,
    "alt" VARCHAR,

    CONSTRAINT "image_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "label" (
    "id" UUID NOT NULL,
    "title" VARCHAR,
    "description" VARCHAR,
    "user_id" UUID NOT NULL,

    CONSTRAINT "label_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "label_task" (
    "id" UUID NOT NULL,
    "task_id" UUID,
    "label_id" UUID,

    CONSTRAINT "label_task_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "piority" (
    "id" UUID NOT NULL,
    "name" VARCHAR,

    CONSTRAINT "piority_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project" (
    "id" UUID NOT NULL,
    "name" VARCHAR,
    "user_id" UUID NOT NULL,
    "created_at" TIME(6),
    "updated_at" TIME(6),

    CONSTRAINT "project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "repeat" (
    "id" UUID NOT NULL,
    "name" VARCHAR,

    CONSTRAINT "repeat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "section" (
    "id" UUID NOT NULL,
    "name" VARCHAR,
    "project_id" UUID,
    "created_at" TIME(6),
    "updated_at" TIME(6),

    CONSTRAINT "section_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "task" (
    "id" UUID NOT NULL,
    "title" VARCHAR,
    "description" VARCHAR,
    "user_id" UUID,
    "project_id" UUID,
    "parent_id" UUID,
    "is_completed" BOOLEAN NOT NULL DEFAULT false,
    "date_start" TIMETZ(6),
    "date_end" TIMETZ(6),
    "created_at" TIMETZ(6),
    "updated_at" TIMETZ(6),
    "piority_id" UUID NOT NULL,
    "section_id" UUID,
    "repeat_id" UUID,

    CONSTRAINT "task_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user" (
    "id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "email" VARCHAR(100) NOT NULL,
    "password" VARCHAR(50),
    "image_id" UUID,
    "google_id" VARCHAR,
    "created_at" TIME(6),
    "updated_at" TIME(6),

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- AddForeignKey
ALTER TABLE "label_task" ADD CONSTRAINT "label_task_label_id_fkey" FOREIGN KEY ("label_id") REFERENCES "label"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "label_task" ADD CONSTRAINT "label_task_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "task"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "project" ADD CONSTRAINT "project_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "section" ADD CONSTRAINT "section_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "project"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_piority_id_fkey" FOREIGN KEY ("piority_id") REFERENCES "piority"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "project"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_repeat_id_fkey" FOREIGN KEY ("repeat_id") REFERENCES "repeat"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_section_id_fkey" FOREIGN KEY ("section_id") REFERENCES "section"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user" ADD CONSTRAINT "user_image_id_fkey" FOREIGN KEY ("image_id") REFERENCES "image"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
