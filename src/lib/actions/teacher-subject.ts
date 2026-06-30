"use server";

import { revalidatePath } from "next/cache";
import { teacherSubjectSchema } from "@/lib/validations/teacher-subject";
import * as db from "@/lib/db/teacher-subjects";
import { getSchoolId } from "@/lib/school";

export async function createTeacherSubject(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = teacherSubjectSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createTeacherSubject({ ...parsed.data, schoolId });
  revalidatePath("/teacher-subjects");
}

export async function deleteTeacherSubject(id: string) {
  const schoolId = getSchoolId();
  await db.deleteTeacherSubject(id, schoolId);
  revalidatePath("/teacher-subjects");
}
