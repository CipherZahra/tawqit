import { prisma } from "@/lib/prisma";
import type { RoomFormData } from "@/lib/validations/room";

export async function getRooms() {
  return prisma.room.findMany({ orderBy: { name: "asc" } });
}

export async function getRoomById(id: string) {
  return prisma.room.findUnique({ where: { id } });
}

export async function createRoom(data: RoomFormData) {
  return prisma.room.create({ data });
}

export async function updateRoom(id: string, data: RoomFormData) {
  return prisma.room.update({ where: { id }, data });
}

export async function deleteRoom(id: string) {
  return prisma.room.delete({ where: { id } });
}
