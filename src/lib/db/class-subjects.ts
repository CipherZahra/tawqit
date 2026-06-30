import { prisma } from "@/lib/prisma";
import type { ClassSubjectFormData } from "@/lib/validations/class-subject";

export async function getClassSubjects(schoolId: string) {
  return prisma.classSubject.findMany({
    where: { schoolId },
    orderBy: { createdAt: "desc" },
    include: {
      class: { include: { level: true } },
      subject: true,
      teacher: true,
    },
  });
}

export async function getClassSubjectById(id: string, schoolId: string) {
  return prisma.classSubject.findUnique({
    where: { id, schoolId },
    include: {
      class: { include: { level: true } },
      subject: true,
      teacher: true,
    },
  });
}

export async function createClassSubject(data: ClassSubjectFormData & { schoolId: string }) {
  return prisma.classSubject.create({ data });
}

export async function updateClassSubject(id: string, schoolId: string, data: Partial<ClassSubjectFormData>) {
  return prisma.classSubject.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteClassSubject(id: string, schoolId: string) {
  return prisma.classSubject.delete({ where: { id } });
}
