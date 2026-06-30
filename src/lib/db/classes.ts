import { prisma } from "@/lib/prisma";
import type { ClassFormData } from "@/lib/validations/class";

export async function getClasses(schoolId: string) {
  return prisma.class.findMany({
    where: { schoolId },
    orderBy: { name: "asc" },
    include: { level: true },
  });
}

export async function getClassById(id: string, schoolId: string) {
  return prisma.class.findUnique({
    where: { id, schoolId },
    include: { level: true, classSubjects: { include: { subject: true, teacher: true } } },
  });
}

export async function createClass(data: ClassFormData & { schoolId: string }) {
  return prisma.class.create({ data });
}

export async function updateClass(id: string, schoolId: string, data: ClassFormData) {
  return prisma.class.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteClass(id: string, schoolId: string) {
  return prisma.class.delete({ where: { id } });
}
