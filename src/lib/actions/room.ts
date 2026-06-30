"use server";

import { revalidatePath } from "next/cache";
import { roomSchema } from "@/lib/validations/room";
import * as db from "@/lib/db/rooms";
import { getSchoolId } from "@/lib/school";

export async function createRoom(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = roomSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createRoom({ ...parsed.data, schoolId });
  revalidatePath("/rooms");
}

export async function updateRoom(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = roomSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateRoom(id, schoolId, parsed.data);
  revalidatePath("/rooms");
}

export async function deleteRoom(id: string) {
  const schoolId = getSchoolId();
  await db.deleteRoom(id, schoolId);
  revalidatePath("/rooms");
}
