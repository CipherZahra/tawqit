import { prisma } from "@/lib/prisma";
import type { LessonFormData } from "@/lib/validations/lesson";

export async function getLessons(schoolId: string) {
  return prisma.lesson.findMany({
    where: { schoolId },
    orderBy: { createdAt: "desc" },
    include: {
      academicYear: true,
      class: { include: { level: true } },
      subject: true,
      teacher: true,
      room: true,
      preferredRoom: true,
    },
  });
}

export async function getLessonById(id: string, schoolId: string) {
  return prisma.lesson.findUnique({
    where: { id, schoolId },
    include: {
      academicYear: true,
      class: { include: { level: true } },
      subject: true,
      teacher: true,
      room: true,
      preferredRoom: true,
    },
  });
}

export async function createLesson(data: LessonFormData & { schoolId: string }) {
  return prisma.lesson.create({
    data: {
      academicYearId: data.academicYearId,
      classId: data.classId,
      subjectId: data.subjectId,
      teacherId: data.teacherId,
      roomId: data.roomId || null,
      periodsPerWeek: data.periodsPerWeek,
      requiresConsecutivePeriods: data.requiresConsecutivePeriods,
      preferredRoomId: data.preferredRoomId || null,
      schoolId: data.schoolId,
    },
  });
}

export async function updateLesson(id: string, schoolId: string, data: LessonFormData) {
  return prisma.lesson.update({
    where: { id },
    data: {
      ...data,
      schoolId,
      roomId: data.roomId || null,
      preferredRoomId: data.preferredRoomId || null,
    },
  });
}

export async function deleteLesson(id: string, schoolId: string) {
  return prisma.lesson.delete({ where: { id } });
}
