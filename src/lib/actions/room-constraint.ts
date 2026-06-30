"use server";

import { revalidatePath } from "next/cache";
import { roomConstraintSchema } from "@/lib/validations/room-constraint";
import * as db from "@/lib/db/room-constraints";
import { getSchoolId } from "@/lib/school";

export async function createRoomConstraint(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = roomConstraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createRoomConstraint({ ...parsed.data, schoolId });
  revalidatePath("/room-constraints");
}

export async function updateRoomConstraint(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = roomConstraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateRoomConstraint(id, schoolId, parsed.data);
  revalidatePath("/room-constraints");
}

export async function deleteRoomConstraint(id: string) {
  const schoolId = getSchoolId();
  await db.deleteRoomConstraint(id, schoolId);
  revalidatePath("/room-constraints");
}
