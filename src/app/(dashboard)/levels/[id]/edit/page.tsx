import { getLevelById } from "@/lib/db/levels";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { LevelForm } from "../../_components/level-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditLevelPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getLevelById(id, schoolId);
  if (!item) notFound();
  return <LevelForm item={item} />;
}
