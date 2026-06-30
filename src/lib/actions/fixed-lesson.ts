"use server";

import { revalidatePath } from "next/cache";
import { fixedLessonSchema } from "@/lib/validations/fixed-lesson";
import * as db from "@/lib/db/fixed-lessons";
import { getSchoolId } from "@/lib/school";

export async function createFixedLesson(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = fixedLessonSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createFixedLesson({ ...parsed.data, schoolId });
  revalidatePath("/fixed-lessons");
}

export async function updateFixedLesson(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = fixedLessonSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateFixedLesson(id, schoolId, parsed.data);
  revalidatePath("/fixed-lessons");
}

export async function deleteFixedLesson(id: string) {
  const schoolId = getSchoolId();
  await db.deleteFixedLesson(id, schoolId);
  revalidatePath("/fixed-lessons");
}
