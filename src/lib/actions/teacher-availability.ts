"use server";

import { revalidatePath } from "next/cache";
import { teacherAvailabilitySchema } from "@/lib/validations/teacher-availability";
import * as db from "@/lib/db/teacher-availabilities";
import { getSchoolId } from "@/lib/school";

export async function createTeacherAvailability(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = teacherAvailabilitySchema.safeParse({ ...raw, isAvailable: raw.isAvailable === "true" });
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createTeacherAvailability({ ...parsed.data, schoolId });
  revalidatePath("/teacher-availability");
}

export async function updateTeacherAvailability(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = teacherAvailabilitySchema.safeParse({ ...raw, isAvailable: raw.isAvailable === "true" });
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateTeacherAvailability(id, schoolId, parsed.data);
  revalidatePath("/teacher-availability");
}

export async function deleteTeacherAvailability(id: string) {
  const schoolId = getSchoolId();
  await db.deleteTeacherAvailability(id, schoolId);
  revalidatePath("/teacher-availability");
}
