import { prisma } from "@/lib/prisma";
import type { TimetableEntryFormData } from "@/lib/validations/timetable-entry";

export async function getTimetableEntries(timetableId: string) {
  return prisma.timetableEntry.findMany({
    where: { timetableId },
    orderBy: [{ dayOfWeek: "asc" }, { periodId: "asc" }],
    include: {
      lesson: {
        include: { class: { include: { level: true } }, subject: true, teacher: true },
      },
    },
  });
}

export async function getTimetableEntryById(id: string) {
  return prisma.timetableEntry.findUnique({
    where: { id },
    include: {
      lesson: {
        include: { class: { include: { level: true } }, subject: true, teacher: true },
      },
    },
  });
}

export async function createTimetableEntry(data: TimetableEntryFormData) {
  return prisma.timetableEntry.create({
    data: {
      timetableId: data.timetableId,
      lessonId: data.lessonId,
      classId: data.classId,
      teacherId: data.teacherId,
      subjectId: data.subjectId,
      roomId: data.roomId || null,
      dayOfWeek: data.dayOfWeek,
      periodId: data.periodId,
    },
  });
}

export async function updateTimetableEntry(id: string, data: TimetableEntryFormData) {
  return prisma.timetableEntry.update({
    where: { id },
    data: {
      ...data,
      roomId: data.roomId || null,
    },
  });
}

export async function deleteTimetableEntry(id: string) {
  return prisma.timetableEntry.delete({ where: { id } });
}
