import { getTeacherById } from "@/lib/db/teachers";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { TeacherForm } from "../../_components/teacher-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditTeacherPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getTeacherById(id, schoolId);
  if (!item) notFound();
  return <TeacherForm item={item} />;
}
