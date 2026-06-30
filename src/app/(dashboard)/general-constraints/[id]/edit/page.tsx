import { getGeneralConstraintById } from "@/lib/db/general-constraints";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { GeneralConstraintForm } from "../../_components/general-constraint-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditGeneralConstraintPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getGeneralConstraintById(id, schoolId);
  if (!item) notFound();
  return <GeneralConstraintForm item={item} />;
}
