import { prisma } from "@/lib/prisma";
import type { ClassSubjectFormData } from "@/lib/validations/class-subject";

export async function getClassSubjects() {
  return prisma.classSubject.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      class: { include: { level: true } },
      subject: true,
      teacher: true,
    },
  });
}

export async function getClassSubjectById(id: string) {
  return prisma.classSubject.findUnique({
    where: { id },
    include: {
      class: { include: { level: true } },
      subject: true,
      teacher: true,
    },
  });
}

export async function createClassSubject(data: ClassSubjectFormData) {
  return prisma.classSubject.create({ data });
}

export async function updateClassSubject(id: string, data: Partial<ClassSubjectFormData>) {
  return prisma.classSubject.update({ where: { id }, data });
}

export async function deleteClassSubject(id: string) {
  return prisma.classSubject.delete({ where: { id } });
}
