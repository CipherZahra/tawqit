import { prisma } from "@/lib/prisma";
import type { LevelFormData } from "@/lib/validations/level";

export async function getLevels(schoolId: string) {
  return prisma.level.findMany({
    where: { schoolId },
    orderBy: { order: "asc" },
  });
}

export async function getLevelById(id: string, schoolId: string) {
  return prisma.level.findUnique({
    where: { id, schoolId },
    include: { classes: true },
  });
}

export async function createLevel(data: LevelFormData & { schoolId: string }) {
  return prisma.level.create({ data });
}

export async function updateLevel(id: string, schoolId: string, data: LevelFormData) {
  return prisma.level.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteLevel(id: string, schoolId: string) {
  return prisma.level.delete({ where: { id } });
}
