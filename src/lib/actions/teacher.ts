"use server";

import { revalidatePath } from "next/cache";
import { teacherSchema } from "@/lib/validations/teacher";
import * as db from "@/lib/db/teachers";
import { getSchoolId } from "@/lib/school";

export async function createTeacher(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = teacherSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createTeacher({ ...parsed.data, schoolId });
  revalidatePath("/teachers");
}

export async function updateTeacher(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = teacherSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateTeacher(id, schoolId, parsed.data);
  revalidatePath("/teachers");
}

export async function deleteTeacher(id: string) {
  const schoolId = getSchoolId();
  await db.deleteTeacher(id, schoolId);
  revalidatePath("/teachers");
}
