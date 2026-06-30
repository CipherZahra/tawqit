import { prisma } from "@/lib/prisma";
import type { FixedLessonFormData } from "@/lib/validations/fixed-lesson";

export async function getFixedLessons(schoolId: string) {
  return prisma.fixedLesson.findMany({
    where: { schoolId },
    orderBy: [{ dayOfWeek: "asc" }, { periodId: "asc" }],
    include: {
      class: { include: { level: true } },
      subject: true,
      teacher: true,
      room: true,
    },
  });
}

export async function getFixedLessonById(id: string, schoolId: string) {
  return prisma.fixedLesson.findUnique({
    where: { id, schoolId },
    include: {
      class: { include: { level: true } },
      subject: true,
      teacher: true,
      room: true,
    },
  });
}

export async function createFixedLesson(data: FixedLessonFormData & { schoolId: string }) {
  return prisma.fixedLesson.create({
    data: {
      classId: data.classId,
      subjectId: data.subjectId,
      teacherId: data.teacherId,
      roomId: data.roomId || null,
      dayOfWeek: data.dayOfWeek,
      periodId: data.periodId,
      schoolId: data.schoolId,
    },
  });
}

export async function updateFixedLesson(id: string, schoolId: string, data: FixedLessonFormData) {
  return prisma.fixedLesson.update({
    where: { id },
    data: {
      ...data,
      schoolId,
      roomId: data.roomId || null,
    },
  });
}

export async function deleteFixedLesson(id: string, schoolId: string) {
  return prisma.fixedLesson.delete({ where: { id } });
}
