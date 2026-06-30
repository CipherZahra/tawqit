import { getTeachers } from "@/lib/db/teachers";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteTeacher } from "@/lib/actions/teacher";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

const typeColors: Record<string, "default" | "secondary" | "outline"> = {
  PERMANENT: "default",
  TEMPORARY: "secondary",
  PART_TIME: "outline",
};

export default async function TeachersPage() {
  const schoolId = getSchoolId();
  const items = await getTeachers(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teachers"
        description="Manage teaching staff"
        actionLabel="New Teacher"
        actionHref="/teachers/new"
      />
      <DataTable
        columns={[
          { key: "lastName", header: "Name", render: (item) => <span className="font-medium">{String(item.lastName)} {String(item.firstName)}</span>, sortable: true },
          { key: "email", header: "Email", render: (item) => String(item.email), sortable: true },
          { key: "phone", header: "Phone", render: (item) => item.phone ? String(item.phone) : <span className="text-zinc-300">&mdash;</span> },
          { key: "employmentType", header: "Type", render: (item) => <Badge variant={typeColors[String(item.employmentType)] ?? "outline"}>{String(item.employmentType)}</Badge>, sortable: true },
          { key: "speciality", header: "Speciality", render: (item) => item.speciality ? String(item.speciality) : <span className="text-zinc-300">&mdash;</span> },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/teachers/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteTeacher(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search teachers..."
      />
    </div>
  );
}
