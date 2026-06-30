"use server";

import { revalidatePath } from "next/cache";
import { levelSchema } from "@/lib/validations/level";
import * as db from "@/lib/db/levels";
import { getSchoolId } from "@/lib/school";

export async function createLevel(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = levelSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createLevel({ ...parsed.data, schoolId });
  revalidatePath("/levels");
}

export async function updateLevel(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = levelSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateLevel(id, schoolId, parsed.data);
  revalidatePath("/levels");
}

export async function deleteLevel(id: string) {
  const schoolId = getSchoolId();
  await db.deleteLevel(id, schoolId);
  revalidatePath("/levels");
}
