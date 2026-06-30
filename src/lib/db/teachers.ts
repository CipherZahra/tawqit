import { prisma } from "@/lib/prisma";
import type { TeacherFormData } from "@/lib/validations/teacher";

export async function getTeachers(schoolId: string) {
  return prisma.teacher.findMany({
    where: { schoolId },
    orderBy: { lastName: "asc" },
  });
}

export async function getTeacherById(id: string, schoolId: string) {
  return prisma.teacher.findUnique({
    where: { id, schoolId },
    include: {
      teacherSubjects: { include: { subject: true } },
      classSubjects: { include: { class: true, subject: true } },
    },
  });
}

export async function createTeacher(data: TeacherFormData & { schoolId: string }) {
  return prisma.teacher.create({
    data: {
      ...data,
      phone: data.phone || null,
      speciality: data.speciality || null,
    },
  });
}

export async function updateTeacher(id: string, schoolId: string, data: TeacherFormData) {
  return prisma.teacher.update({
    where: { id },
    data: {
      ...data,
      schoolId,
      phone: data.phone || null,
      speciality: data.speciality || null,
    },
  });
}

export async function deleteTeacher(id: string, schoolId: string) {
  return prisma.teacher.delete({ where: { id } });
}
