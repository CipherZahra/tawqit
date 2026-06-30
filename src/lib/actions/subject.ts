"use server";

import { revalidatePath } from "next/cache";
import { subjectSchema } from "@/lib/validations/subject";
import * as db from "@/lib/db/subjects";

export async function createSubject(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = subjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.createSubject(parsed.data);
  revalidatePath("/subjects");
}

export async function updateSubject(id: string, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = subjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.updateSubject(id, parsed.data);
  revalidatePath("/subjects");
}

export async function deleteSubject(id: string) {
  await db.deleteSubject(id);
  revalidatePath("/subjects");
}
