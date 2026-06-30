"use server";

import { revalidatePath } from "next/cache";
import { timeSlotSchema } from "@/lib/validations/time-slot";
import * as db from "@/lib/db/time-slots";

export async function createTimeSlot(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = timeSlotSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.createTimeSlot(parsed.data);
  revalidatePath("/time-slots");
}

export async function updateTimeSlot(id: string, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = timeSlotSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.updateTimeSlot(id, parsed.data);
  revalidatePath("/time-slots");
}

export async function deleteTimeSlot(id: string) {
  await db.deleteTimeSlot(id);
  revalidatePath("/time-slots");
}
