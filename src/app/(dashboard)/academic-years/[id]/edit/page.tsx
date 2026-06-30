import { getAcademicYearById } from "@/lib/db/academic-years";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { AcademicYearForm } from "../../_components/academic-year-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditAcademicYearPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getAcademicYearById(id, schoolId);
  if (!item) notFound();
  return <AcademicYearForm item={item} />;
}
