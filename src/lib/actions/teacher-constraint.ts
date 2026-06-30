"use server";

import { revalidatePath } from "next/cache";
import { teacherConstraintSchema } from "@/lib/validations/teacher-constraint";
import * as db from "@/lib/db/teacher-constraints";
import { getSchoolId } from "@/lib/school";

export async function createTeacherConstraint(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = teacherConstraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createTeacherConstraint({ ...parsed.data, schoolId });
  revalidatePath("/teacher-constraints");
}

export async function updateTeacherConstraint(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = teacherConstraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateTeacherConstraint(id, schoolId, parsed.data);
  revalidatePath("/teacher-constraints");
}

export async function deleteTeacherConstraint(id: string) {
  const schoolId = getSchoolId();
  await db.deleteTeacherConstraint(id, schoolId);
  revalidatePath("/teacher-constraints");
}
