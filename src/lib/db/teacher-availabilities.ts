import { prisma } from "@/lib/prisma";
import type { TeacherAvailabilityFormData } from "@/lib/validations/teacher-availability";

export async function getTeacherAvailabilities(schoolId: string) {
  return prisma.teacherAvailability.findMany({
    where: { schoolId },
    orderBy: [{ dayOfWeek: "asc" }, { teacherId: "asc" }],
    include: { teacher: true },
  });
}

export async function getTeacherAvailabilityById(id: string, schoolId: string) {
  return prisma.teacherAvailability.findUnique({
    where: { id, schoolId },
    include: { teacher: true },
  });
}

export async function createTeacherAvailability(data: TeacherAvailabilityFormData & { schoolId: string }) {
  return prisma.teacherAvailability.create({ data });
}

export async function updateTeacherAvailability(id: string, schoolId: string, data: TeacherAvailabilityFormData) {
  return prisma.teacherAvailability.update({
    where: { id },
    data: { ...data, schoolId },
  });
}

export async function deleteTeacherAvailability(id: string, schoolId: string) {
  return prisma.teacherAvailability.delete({ where: { id } });
}
