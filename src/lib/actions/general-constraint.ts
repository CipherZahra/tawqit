"use server";

import { revalidatePath } from "next/cache";
import { generalConstraintSchema } from "@/lib/validations/general-constraint";
import * as db from "@/lib/db/general-constraints";
import { getSchoolId } from "@/lib/school";

export async function createGeneralConstraint(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = generalConstraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createGeneralConstraint({ ...parsed.data, schoolId });
  revalidatePath("/general-constraints");
}

export async function updateGeneralConstraint(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = generalConstraintSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateGeneralConstraint(id, schoolId, parsed.data);
  revalidatePath("/general-constraints");
}

export async function deleteGeneralConstraint(id: string) {
  const schoolId = getSchoolId();
  await db.deleteGeneralConstraint(id, schoolId);
  revalidatePath("/general-constraints");
}
