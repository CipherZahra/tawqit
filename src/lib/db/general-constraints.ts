import { prisma } from "@/lib/prisma";
import type { GeneralConstraintFormData } from "@/lib/validations/general-constraint";

export async function getGeneralConstraints(schoolId: string) {
  return prisma.generalSchoolConstraint.findMany({
    where: { schoolId },
    orderBy: { createdAt: "desc" },
  });
}

export async function getGeneralConstraintById(id: string, schoolId: string) {
  return prisma.generalSchoolConstraint.findUnique({ where: { id, schoolId } });
}

export async function createGeneralConstraint(data: GeneralConstraintFormData & { schoolId: string }) {
  return prisma.generalSchoolConstraint.create({ data });
}

export async function updateGeneralConstraint(id: string, schoolId: string, data: GeneralConstraintFormData) {
  return prisma.generalSchoolConstraint.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteGeneralConstraint(id: string, schoolId: string) {
  return prisma.generalSchoolConstraint.delete({ where: { id } });
}
