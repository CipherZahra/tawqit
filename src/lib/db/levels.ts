import { prisma } from "@/lib/prisma";
import type { LevelFormData } from "@/lib/validations/level";

export async function getLevels() {
  return prisma.level.findMany({ orderBy: { order: "asc" } });
}

export async function getLevelById(id: string) {
  return prisma.level.findUnique({
    where: { id },
    include: { classes: true },
  });
}

export async function createLevel(data: LevelFormData) {
  return prisma.level.create({ data });
}

export async function updateLevel(id: string, data: LevelFormData) {
  return prisma.level.update({ where: { id }, data });
}

export async function deleteLevel(id: string) {
  return prisma.level.delete({ where: { id } });
}
