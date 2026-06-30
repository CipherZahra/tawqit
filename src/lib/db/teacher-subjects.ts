import { prisma } from "@/lib/prisma";
import type { TeacherSubjectFormData } from "@/lib/validations/teacher-subject";

export async function getTeacherSubjects(schoolId: string) {
  return prisma.teacherSubject.findMany({
    where: { schoolId },
    orderBy: { createdAt: "desc" },
    include: { teacher: true, subject: true },
  });
}

export async function getTeacherSubjectById(id: string, schoolId: string) {
  return prisma.teacherSubject.findUnique({
    where: { id, schoolId },
    include: { teacher: true, subject: true },
  });
}

export async function createTeacherSubject(data: TeacherSubjectFormData & { schoolId: string }) {
  return prisma.teacherSubject.create({ data });
}

export async function deleteTeacherSubject(id: string, schoolId: string) {
  return prisma.teacherSubject.delete({ where: { id } });
}
