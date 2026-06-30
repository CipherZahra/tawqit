import { prisma } from "@/lib/prisma";
import type { ConstraintFormData } from "@/lib/validations/constraint";

export async function getConstraints(schoolId: string) {
  return prisma.constraint.findMany({
    where: { schoolId },
    orderBy: { createdAt: "desc" },
  });
}

export async function getConstraintById(id: string, schoolId: string) {
  return prisma.constraint.findUnique({ where: { id, schoolId } });
}

export async function createConstraint(data: ConstraintFormData & { schoolId: string }) {
  return prisma.constraint.create({ data: data as any });
}

export async function updateConstraint(id: string, schoolId: string, data: ConstraintFormData) {
  return prisma.constraint.update({
    where: { id },
    data: { ...data, schoolId } as any,
  });
}

export async function deleteConstraint(id: string, schoolId: string) {
  return prisma.constraint.delete({ where: { id } });
}
