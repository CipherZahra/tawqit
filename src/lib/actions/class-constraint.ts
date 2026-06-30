"use server";

import { revalidatePath } from "next/cache";
import { classConstraintSchema } from "@/lib/validations/class-constraint";
import * as db from "@/lib/db/class-constraints";
import { getSchoolId } from "@/lib/school";

export async function createClassConstraint(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = classConstraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createClassConstraint({ ...parsed.data, schoolId });
  revalidatePath("/class-constraints");
}

export async function updateClassConstraint(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = classConstraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateClassConstraint(id, schoolId, parsed.data);
  revalidatePath("/class-constraints");
}

export async function deleteClassConstraint(id: string) {
  const schoolId = getSchoolId();
  await db.deleteClassConstraint(id, schoolId);
  revalidatePath("/class-constraints");
}
