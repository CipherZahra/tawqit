import { prisma } from "@/lib/prisma";
import type { RoomFormData } from "@/lib/validations/room";

export async function getRooms(schoolId: string) {
  return prisma.room.findMany({
    where: { schoolId },
    orderBy: { name: "asc" },
  });
}

export async function getRoomById(id: string, schoolId: string) {
  return prisma.room.findUnique({ where: { id, schoolId } });
}

export async function createRoom(data: RoomFormData & { schoolId: string }) {
  return prisma.room.create({ data });
}

export async function updateRoom(id: string, schoolId: string, data: RoomFormData) {
  return prisma.room.update({ where: { id }, data: { ...data, schoolId } });
}

export async function deleteRoom(id: string, schoolId: string) {
  return prisma.room.delete({ where: { id } });
}
