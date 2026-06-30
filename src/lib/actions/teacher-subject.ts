"use server";

import { revalidatePath } from "next/cache";
import { teacherSubjectSchema } from "@/lib/validations/teacher-subject";
import * as db from "@/lib/db/teacher-subjects";

export async function createTeacherSubject(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = teacherSubjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.createTeacherSubject(parsed.data);
  revalidatePath("/teacher-subjects");
}

export async function deleteTeacherSubject(id: string) {
  await db.deleteTeacherSubject(id);
  revalidatePath("/teacher-subjects");
}
