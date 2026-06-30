"use server";

import { revalidatePath } from "next/cache";
import { classSubjectSchema } from "@/lib/validations/class-subject";
import * as db from "@/lib/db/class-subjects";
import { getSchoolId } from "@/lib/school";

export async function createClassSubject(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = classSubjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createClassSubject({ ...parsed.data, schoolId });
  revalidatePath("/class-subjects");
}

export async function updateClassSubject(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = classSubjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateClassSubject(id, schoolId, parsed.data);
  revalidatePath("/class-subjects");
}

export async function deleteClassSubject(id: string) {
  const schoolId = getSchoolId();
  await db.deleteClassSubject(id, schoolId);
  revalidatePath("/class-subjects");
}
