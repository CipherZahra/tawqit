"use server";

import { revalidatePath } from "next/cache";
import { classSchema } from "@/lib/validations/class";
import * as db from "@/lib/db/classes";

export async function createClass(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = classSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.createClass(parsed.data);
  revalidatePath("/classes");
}

export async function updateClass(id: string, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = classSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.updateClass(id, parsed.data);
  revalidatePath("/classes");
}

export async function deleteClass(id: string) {
  await db.deleteClass(id);
  revalidatePath("/classes");
}
