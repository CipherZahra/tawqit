import { getClassSubjectById } from "@/lib/db/class-subjects";
import { getClasses } from "@/lib/db/classes";
import { getSubjects } from "@/lib/db/subjects";
import { getTeachers } from "@/lib/db/teachers";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { ClassSubjectForm } from "../../_components/class-subject-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditClassSubjectPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const [item, classes, subjects, teachers] = await Promise.all([
    getClassSubjectById(id, schoolId),
    getClasses(schoolId),
    getSubjects(schoolId),
    getTeachers(schoolId),
  ]);
  if (!item) notFound();
  return <ClassSubjectForm item={item} classes={classes} subjects={subjects} teachers={teachers} />;
}
