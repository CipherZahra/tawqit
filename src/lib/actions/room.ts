"use server";

import { revalidatePath } from "next/cache";
import { roomSchema } from "@/lib/validations/room";
import * as db from "@/lib/db/rooms";

export async function createRoom(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = roomSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.createRoom(parsed.data);
  revalidatePath("/rooms");
}

export async function updateRoom(id: string, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = roomSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.updateRoom(id, parsed.data);
  revalidatePath("/rooms");
}

export async function deleteRoom(id: string) {
  await db.deleteRoom(id);
  revalidatePath("/rooms");
}
