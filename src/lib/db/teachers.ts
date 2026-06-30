import { prisma } from "@/lib/prisma";
import type { TeacherFormData } from "@/lib/validations/teacher";

export async function getTeachers() {
  return prisma.teacher.findMany({ orderBy: { lastName: "asc" } });
}

export async function getTeacherById(id: string) {
  return prisma.teacher.findUnique({
    where: { id },
    include: {
      teacherSubjects: { include: { subject: true } },
      classSubjects: { include: { class: true, subject: true } },
    },
  });
}

export async function createTeacher(data: TeacherFormData) {
  return prisma.teacher.create({
    data: {
      ...data,
      phone: data.phone || null,
      speciality: data.speciality || null,
    },
  });
}

export async function updateTeacher(id: string, data: TeacherFormData) {
  return prisma.teacher.update({
    where: { id },
    data: {
      ...data,
      phone: data.phone || null,
      speciality: data.speciality || null,
    },
  });
}

export async function deleteTeacher(id: string) {
  return prisma.teacher.delete({ where: { id } });
}
