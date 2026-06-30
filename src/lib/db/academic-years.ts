import { prisma } from "@/lib/prisma";
import type { AcademicYearFormData } from "@/lib/validations/academic-year";

export async function getAcademicYears() {
  return prisma.academicYear.findMany({ orderBy: { startDate: "desc" } });
}

export async function getAcademicYearById(id: string) {
  return prisma.academicYear.findUnique({ where: { id } });
}

export async function createAcademicYear(data: AcademicYearFormData) {
  const { isActive, ...rest } = data;
  if (isActive) {
    await prisma.academicYear.updateMany({
      where: { isActive: true },
      data: { isActive: false },
    });
  }
  return prisma.academicYear.create({
    data: {
      ...rest,
      startDate: new Date(rest.startDate),
      endDate: new Date(rest.endDate),
      isActive,
    },
  });
}

export async function updateAcademicYear(id: string, data: AcademicYearFormData) {
  const { isActive, ...rest } = data;
  if (isActive) {
    await prisma.academicYear.updateMany({
      where: { isActive: true },
      data: { isActive: false },
    });
  }
  return prisma.academicYear.update({
    where: { id },
    data: {
      ...rest,
      startDate: new Date(rest.startDate),
      endDate: new Date(rest.endDate),
      isActive,
    },
  });
}

export async function deleteAcademicYear(id: string) {
  return prisma.academicYear.delete({ where: { id } });
}
