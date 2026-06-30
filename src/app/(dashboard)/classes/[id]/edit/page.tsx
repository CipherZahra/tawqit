import { getClassById } from "@/lib/db/classes";
import { getLevels } from "@/lib/db/levels";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { ClassForm } from "../../_components/class-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditClassPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const [item, levels] = await Promise.all([getClassById(id, schoolId), getLevels(schoolId)]);
  if (!item) notFound();
  return <ClassForm item={item} levels={levels} />;
}
