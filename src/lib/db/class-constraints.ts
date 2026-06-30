import { prisma } from "@/lib/prisma";
import type { ClassConstraintFormData } from "@/lib/validations/class-constraint";

export async function getClassConstraints(schoolId: string) {
  return prisma.classConstraint.findMany({
    where: { schoolId },
    orderBy: { createdAt: "desc" },
    include: { class: { include: { level: true } } },
  });
}

export async function getClassConstraintById(id: string, schoolId: string) {
  return prisma.classConstraint.findUnique({
    where: { id, schoolId },
    include: { class: { include: { level: true } } },
  });
}

export async function createClassConstraint(data: ClassConstraintFormData & { schoolId: string }) {
  return prisma.classConstraint.create({ data });
}

export async function updateClassConstraint(id: string, schoolId: string, data: ClassConstraintFormData) {
  return prisma.classConstraint.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteClassConstraint(id: string, schoolId: string) {
  return prisma.classConstraint.delete({ where: { id } });
}
