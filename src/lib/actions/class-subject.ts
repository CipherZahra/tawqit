"use server";

import { revalidatePath } from "next/cache";
import { classSubjectSchema } from "@/lib/validations/class-subject";
import * as db from "@/lib/db/class-subjects";

export async function createClassSubject(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = classSubjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.createClassSubject(parsed.data);
  revalidatePath("/class-subjects");
}

export async function updateClassSubject(id: string, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = classSubjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.updateClassSubject(id, parsed.data);
  revalidatePath("/class-subjects");
}

export async function deleteClassSubject(id: string) {
  await db.deleteClassSubject(id);
  revalidatePath("/class-subjects");
}
