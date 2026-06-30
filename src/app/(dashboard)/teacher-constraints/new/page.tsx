import { getTeachers } from "@/lib/db/teachers";
import { getSchoolId } from "@/lib/school";
import { TeacherConstraintForm } from "../_components/teacher-constraint-form";
export const dynamic = "force-dynamic";

export default async function NewTeacherConstraintPage() {
  const schoolId = getSchoolId();
  const teachers = await getTeachers(schoolId);
  return <TeacherConstraintForm teachers={teachers} />;
}
