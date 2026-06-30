"use server";

import { revalidatePath } from "next/cache";
import { teacherSchema } from "@/lib/validations/teacher";
import * as db from "@/lib/db/teachers";

export async function createTeacher(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = teacherSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.createTeacher(parsed.data);
  revalidatePath("/teachers");
}

export async function updateTeacher(id: string, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = teacherSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.updateTeacher(id, parsed.data);
  revalidatePath("/teachers");
}

export async function deleteTeacher(id: string) {
  await db.deleteTeacher(id);
  revalidatePath("/teachers");
}
