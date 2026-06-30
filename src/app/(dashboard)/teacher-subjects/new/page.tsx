import { getTeachers } from "@/lib/db/teachers";
import { getSubjects } from "@/lib/db/subjects";
import { getSchoolId } from "@/lib/school";
import { TeacherSubjectForm } from "../_components/teacher-subject-form";
export const dynamic = "force-dynamic";

export default async function NewTeacherSubjectPage() {
  const schoolId = getSchoolId();
  const [teachers, subjects] = await Promise.all([getTeachers(schoolId), getSubjects(schoolId)]);
  return <TeacherSubjectForm teachers={teachers} subjects={subjects} />;
}
