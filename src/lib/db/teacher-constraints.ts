import { prisma } from "@/lib/prisma";
import type { TeacherConstraintFormData } from "@/lib/validations/teacher-constraint";

export async function getTeacherConstraints(schoolId: string) {
  return prisma.teacherConstraint.findMany({
    where: { schoolId },
    orderBy: { createdAt: "desc" },
    include: { teacher: true },
  });
}

export async function getTeacherConstraintById(id: string, schoolId: string) {
  return prisma.teacherConstraint.findUnique({
    where: { id, schoolId },
    include: { teacher: true },
  });
}

export async function createTeacherConstraint(data: TeacherConstraintFormData & { schoolId: string }) {
  return prisma.teacherConstraint.create({ data });
}

export async function updateTeacherConstraint(id: string, schoolId: string, data: TeacherConstraintFormData) {
  return prisma.teacherConstraint.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteTeacherConstraint(id: string, schoolId: string) {
  return prisma.teacherConstraint.delete({ where: { id } });
}
