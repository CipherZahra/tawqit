import { prisma } from "@/lib/prisma";
import type { TimeSlotFormData } from "@/lib/validations/time-slot";

export async function getTimeSlots(schoolId: string) {
  return prisma.timeSlot.findMany({
    where: { schoolId },
    orderBy: [{ dayOfWeek: "asc" }, { periodNumber: "asc" }],
  });
}

export async function getTimeSlotById(id: string, schoolId: string) {
  return prisma.timeSlot.findUnique({ where: { id, schoolId } });
}

export async function createTimeSlot(data: TimeSlotFormData & { schoolId: string }) {
  return prisma.timeSlot.create({ data });
}

export async function updateTimeSlot(id: string, schoolId: string, data: TimeSlotFormData) {
  return prisma.timeSlot.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteTimeSlot(id: string, schoolId: string) {
  return prisma.timeSlot.delete({ where: { id } });
}
