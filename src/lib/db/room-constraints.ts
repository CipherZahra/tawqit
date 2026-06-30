import { prisma } from "@/lib/prisma";
import type { RoomConstraintFormData } from "@/lib/validations/room-constraint";

export async function getRoomConstraints(schoolId: string) {
  return prisma.roomConstraint.findMany({
    where: { schoolId },
    orderBy: { createdAt: "desc" },
    include: { room: true },
  });
}

export async function getRoomConstraintById(id: string, schoolId: string) {
  return prisma.roomConstraint.findUnique({
    where: { id, schoolId },
    include: { room: true },
  });
}

export async function createRoomConstraint(data: RoomConstraintFormData & { schoolId: string }) {
  return prisma.roomConstraint.create({ data });
}

export async function updateRoomConstraint(id: string, schoolId: string, data: RoomConstraintFormData) {
  return prisma.roomConstraint.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteRoomConstraint(id: string, schoolId: string) {
  return prisma.roomConstraint.delete({ where: { id } });
}
