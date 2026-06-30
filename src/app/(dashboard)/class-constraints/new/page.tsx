import { getClasses } from "@/lib/db/classes";
import { getSchoolId } from "@/lib/school";
import { ClassConstraintForm } from "../_components/class-constraint-form";
export const dynamic = "force-dynamic";

export default async function NewClassConstraintPage() {
  const schoolId = getSchoolId();
  const classes = await getClasses(schoolId);
  return <ClassConstraintForm classes={classes} />;
}
