import { getSubjectById } from "@/lib/db/subjects";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { SubjectForm } from "../../_components/subject-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditSubjectPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getSubjectById(id, schoolId);
  if (!item) notFound();
  return <SubjectForm item={item} />;
}
