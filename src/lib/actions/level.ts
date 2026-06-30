"use server";

import { revalidatePath } from "next/cache";
import { levelSchema } from "@/lib/validations/level";
import * as db from "@/lib/db/levels";

export async function createLevel(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = levelSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.createLevel(parsed.data);
  revalidatePath("/levels");
}

export async function updateLevel(id: string, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = levelSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.updateLevel(id, parsed.data);
  revalidatePath("/levels");
}

export async function deleteLevel(id: string) {
  await db.deleteLevel(id);
  revalidatePath("/levels");
}
