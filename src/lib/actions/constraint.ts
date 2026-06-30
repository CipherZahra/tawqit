"use server";

import { revalidatePath } from "next/cache";
import { constraintSchema } from "@/lib/validations/constraint";
import * as db from "@/lib/db/constraints";
import { getSchoolId } from "@/lib/school";

export async function createConstraint(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = constraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createConstraint({ ...parsed.data, schoolId });
  revalidatePath("/constraints");
}

export async function updateConstraint(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = constraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateConstraint(id, schoolId, parsed.data);
  revalidatePath("/constraints");
}

export async function deleteConstraint(id: string) {
  const schoolId = getSchoolId();
  await db.deleteConstraint(id, schoolId);
  revalidatePath("/constraints");
}
