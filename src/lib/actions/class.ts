"use server";

import { revalidatePath } from "next/cache";
import { classSchema } from "@/lib/validations/class";
import * as db from "@/lib/db/classes";
import { getSchoolId } from "@/lib/school";

export async function createClass(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = classSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createClass({ ...parsed.data, schoolId });
  revalidatePath("/classes");
}

export async function updateClass(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = classSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateClass(id, schoolId, parsed.data);
  revalidatePath("/classes");
}

export async function deleteClass(id: string) {
  const schoolId = getSchoolId();
  await db.deleteClass(id, schoolId);
  revalidatePath("/classes");
}
