"use server";

import { revalidatePath } from "next/cache";
import { lessonSchema } from "@/lib/validations/lesson";
import * as db from "@/lib/db/lessons";
import { getSchoolId } from "@/lib/school";

export async function createLesson(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = lessonSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createLesson({ ...parsed.data, schoolId });
  revalidatePath("/lessons");
}

export async function updateLesson(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = lessonSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateLesson(id, schoolId, parsed.data);
  revalidatePath("/lessons");
}

export async function deleteLesson(id: string) {
  const schoolId = getSchoolId();
  await db.deleteLesson(id, schoolId);
  revalidatePath("/lessons");
}
