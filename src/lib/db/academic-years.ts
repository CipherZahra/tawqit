import { prisma } from "@/lib/prisma";
import type { AcademicYearFormData } from "@/lib/validations/academic-year";

export async function getAcademicYears(schoolId: string) {
  return prisma.academicYear.findMany({
    where: { schoolId },
    orderBy: { startDate: "desc" },
  });
}

export async function getAcademicYearById(id: string, schoolId: string) {
  return prisma.academicYear.findUnique({ where: { id, schoolId } });
}

export async function createAcademicYear(data: AcademicYearFormData & { schoolId: string }) {
  const { isActive, schoolId, ...rest } = data;
  if (isActive) {
    await prisma.academicYear.updateMany({
      where: { isActive: true, schoolId },
      data: { isActive: false },
    });
  }
  return prisma.academicYear.create({
    data: {
      ...rest,
      schoolId,
      startDate: new Date(rest.startDate),
      endDate: new Date(rest.endDate),
      isActive,
    },
  });
}

export async function updateAcademicYear(id: string, schoolId: string, data: AcademicYearFormData) {
  const { isActive, ...rest } = data;
  if (isActive) {
    await prisma.academicYear.updateMany({
      where: { isActive: true, schoolId },
      data: { isActive: false },
    });
  }
  return prisma.academicYear.update({
    where: { id },
    data: {
      ...rest,
      schoolId,
      startDate: new Date(rest.startDate),
      endDate: new Date(rest.endDate),
      isActive,
    },
  });
}

export async function deleteAcademicYear(id: string, schoolId: string) {
  return prisma.academicYear.delete({ where: { id } });
}
