import { prisma } from "@/lib/prisma";
import type { SubjectFormData } from "@/lib/validations/subject";

export async function getSubjects() {
  return prisma.subject.findMany({ orderBy: { name: "asc" } });
}

export async function getSubjectById(id: string) {
  return prisma.subject.findUnique({
    where: { id },
    include: {
      teacherSubjects: { include: { teacher: true } },
      classSubjects: { include: { class: true, teacher: true } },
    },
  });
}

export async function createSubject(data: SubjectFormData) {
  return prisma.subject.create({ data });
}

export async function updateSubject(id: string, data: SubjectFormData) {
  return prisma.subject.update({ where: { id }, data });
}

export async function deleteSubject(id: string) {
  return prisma.subject.delete({ where: { id } });
}
