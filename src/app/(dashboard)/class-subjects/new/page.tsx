import { getClasses } from "@/lib/db/classes";
import { getSubjects } from "@/lib/db/subjects";
import { getTeachers } from "@/lib/db/teachers";
import { getSchoolId } from "@/lib/school";
import { ClassSubjectForm } from "../_components/class-subject-form";
export const dynamic = "force-dynamic";

export default async function NewClassSubjectPage() {
  const schoolId = getSchoolId();
  const [classes, subjects, teachers] = await Promise.all([
    getClasses(schoolId),
    getSubjects(schoolId),
    getTeachers(schoolId),
  ]);
  return <ClassSubjectForm classes={classes} subjects={subjects} teachers={teachers} />;
}
