import { getTeacherConstraintById } from "@/lib/db/teacher-constraints";
import { getTeachers } from "@/lib/db/teachers";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { TeacherConstraintForm } from "../../_components/teacher-constraint-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditTeacherConstraintPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const [item, teachers] = await Promise.all([getTeacherConstraintById(id, schoolId), getTeachers(schoolId)]);
  if (!item) notFound();
  return <TeacherConstraintForm teachers={teachers} item={item} />;
}
