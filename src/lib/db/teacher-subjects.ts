import { prisma } from "@/lib/prisma";
import type { TeacherSubjectFormData } from "@/lib/validations/teacher-subject";

export async function getTeacherSubjects() {
  return prisma.teacherSubject.findMany({
    orderBy: { createdAt: "desc" },
    include: { teacher: true, subject: true },
  });
}

export async function getTeacherSubjectById(id: string) {
  return prisma.teacherSubject.findUnique({
    where: { id },
    include: { teacher: true, subject: true },
  });
}

export async function createTeacherSubject(data: TeacherSubjectFormData) {
  return prisma.teacherSubject.create({ data });
}

export async function deleteTeacherSubject(id: string) {
  return prisma.teacherSubject.delete({ where: { id } });
}
