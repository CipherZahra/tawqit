"use server";

import { revalidatePath } from "next/cache";
import { timeSlotSchema } from "@/lib/validations/time-slot";
import * as db from "@/lib/db/time-slots";
import { getSchoolId } from "@/lib/school";

export async function createTimeSlot(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = timeSlotSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createTimeSlot({ ...parsed.data, schoolId });
  revalidatePath("/time-slots");
}

export async function updateTimeSlot(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = timeSlotSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateTimeSlot(id, schoolId, parsed.data);
  revalidatePath("/time-slots");
}

export async function deleteTimeSlot(id: string) {
  const schoolId = getSchoolId();
  await db.deleteTimeSlot(id, schoolId);
  revalidatePath("/time-slots");
}
