"use server";

import { revalidatePath } from "next/cache";
import { academicYearSchema } from "@/lib/validations/academic-year";
import * as db from "@/lib/db/academic-years";
import { getSchoolId } from "@/lib/school";

export async function createAcademicYear(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = academicYearSchema.safeParse({ ...raw, isActive: raw.isActive === "true" });
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createAcademicYear({ ...parsed.data, schoolId });
  revalidatePath("/academic-years");
}

export async function updateAcademicYear(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = academicYearSchema.safeParse({ ...raw, isActive: raw.isActive === "true" });
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateAcademicYear(id, schoolId, parsed.data);
  revalidatePath("/academic-years");
}

export async function deleteAcademicYear(id: string) {
  const schoolId = getSchoolId();
  await db.deleteAcademicYear(id, schoolId);
  revalidatePath("/academic-years");
}
