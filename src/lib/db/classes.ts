import { prisma } from "@/lib/prisma";
import type { ClassFormData } from "@/lib/validations/class";

export async function getClasses() {
  return prisma.class.findMany({
    orderBy: { name: "asc" },
    include: { level: true },
  });
}

export async function getClassById(id: string) {
  return prisma.class.findUnique({
    where: { id },
    include: { level: true, classSubjects: { include: { subject: true, teacher: true } } },
  });
}

export async function createClass(data: ClassFormData) {
  return prisma.class.create({ data });
}

export async function updateClass(id: string, data: ClassFormData) {
  return prisma.class.update({ where: { id }, data });
}

export async function deleteClass(id: string) {
  return prisma.class.delete({ where: { id } });
}
