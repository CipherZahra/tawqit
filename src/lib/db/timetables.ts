import { prisma } from "@/lib/prisma";
import type { TimetableFormData } from "@/lib/validations/timetable";

export async function getTimetables(schoolId: string) {
  return prisma.timetable.findMany({
    where: { schoolId },
    orderBy: [{ version: "desc" }],
    include: { academicYear: true, _count: { select: { entries: true } } },
  });
}

export async function getTimetableById(id: string, schoolId: string) {
  return prisma.timetable.findUnique({
    where: { id, schoolId },
    include: {
      academicYear: true,
      entries: {
        include: {
          lesson: {
            include: { class: { include: { level: true } }, subject: true, teacher: true },
          },
        },
      },
    },
  });
}

export async function createTimetable(data: TimetableFormData & { schoolId: string }) {
  return prisma.timetable.create({
    data: {
      academicYearId: data.academicYearId,
      version: data.version,
      status: data.status,
      schoolId: data.schoolId,
    },
  });
}

export async function updateTimetable(id: string, schoolId: string, data: TimetableFormData) {
  return prisma.timetable.update({
    where: { id },
    data: { ...data, schoolId },
  });
}

export async function deleteTimetable(id: string, schoolId: string) {
  return prisma.timetable.delete({ where: { id } });
}
