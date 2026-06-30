import { getConstraintById } from "@/lib/db/constraints";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { ConstraintForm } from "../../_components/constraint-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditConstraintPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getConstraintById(id, schoolId);
  if (!item) notFound();
  return <ConstraintForm item={item} />;
}
