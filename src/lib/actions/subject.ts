"use server";

import { revalidatePath } from "next/cache";
import { subjectSchema } from "@/lib/validations/subject";
import * as db from "@/lib/db/subjects";
import { getSchoolId } from "@/lib/school";

export async function createSubject(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = subjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createSubject({ ...parsed.data, schoolId });
  revalidatePath("/subjects");
}

export async function updateSubject(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = subjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateSubject(id, schoolId, parsed.data);
  revalidatePath("/subjects");
}

export async function deleteSubject(id: string) {
  const schoolId = getSchoolId();
  await db.deleteSubject(id, schoolId);
  revalidatePath("/subjects");
}
