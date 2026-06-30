import { prisma } from "@/lib/prisma";
import type { SubjectFormData } from "@/lib/validations/subject";

export async function getSubjects(schoolId: string) {
  return prisma.subject.findMany({
    where: { schoolId },
    orderBy: { name: "asc" },
  });
}

export async function getSubjectById(id: string, schoolId: string) {
  return prisma.subject.findUnique({
    where: { id, schoolId },
    include: {
      teacherSubjects: { include: { teacher: true } },
      classSubjects: { include: { class: true, teacher: true } },
    },
  });
}

export async function createSubject(data: SubjectFormData & { schoolId: string }) {
  return prisma.subject.create({ data });
}

export async function updateSubject(id: string, schoolId: string, data: SubjectFormData) {
  return prisma.subject.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteSubject(id: string, schoolId: string) {
  return prisma.subject.delete({ where: { id } });
}
