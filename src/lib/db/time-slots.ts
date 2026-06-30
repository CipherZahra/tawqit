import { prisma } from "@/lib/prisma";
import type { TimeSlotFormData } from "@/lib/validations/time-slot";

export async function getTimeSlots() {
  return prisma.timeSlot.findMany({
    orderBy: [{ dayOfWeek: "asc" }, { periodNumber: "asc" }],
  });
}

export async function getTimeSlotById(id: string) {
  return prisma.timeSlot.findUnique({ where: { id } });
}

export async function createTimeSlot(data: TimeSlotFormData) {
  return prisma.timeSlot.create({ data });
}

export async function updateTimeSlot(id: string, data: TimeSlotFormData) {
  return prisma.timeSlot.update({ where: { id }, data });
}

export async function deleteTimeSlot(id: string) {
  return prisma.timeSlot.delete({ where: { id } });
}
