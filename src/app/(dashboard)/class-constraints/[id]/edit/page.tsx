import { getClassConstraintById } from "@/lib/db/class-constraints";
import { getClasses } from "@/lib/db/classes";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { ClassConstraintForm } from "../../_components/class-constraint-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditClassConstraintPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const [item, classes] = await Promise.all([getClassConstraintById(id, schoolId), getClasses(schoolId)]);
  if (!item) notFound();
  return <ClassConstraintForm classes={classes} item={item} />;
}
