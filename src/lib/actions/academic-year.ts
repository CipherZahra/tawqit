"use server";

import { revalidatePath } from "next/cache";
import { academicYearSchema } from "@/lib/validations/academic-year";
import * as db from "@/lib/db/academic-years";

export async function createAcademicYear(formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = academicYearSchema.safeParse({ ...raw, isActive: raw.isActive === "true" });
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.createAcademicYear(parsed.data);
  revalidatePath("/academic-years");
}

export async function updateAcademicYear(id: string, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const parsed = academicYearSchema.safeParse({ ...raw, isActive: raw.isActive === "true" });
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  await db.updateAcademicYear(id, parsed.data);
  revalidatePath("/academic-years");
}

export async function deleteAcademicYear(id: string) {
  await db.deleteAcademicYear(id);
  revalidatePath("/academic-years");
}
