import { getAcademicYears } from "@/lib/db/academic-years";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteAcademicYear } from "@/lib/actions/academic-year";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AcademicYearsPage() {
  const schoolId = getSchoolId();
  const items = await getAcademicYears(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Academic Years"
        description="Manage school academic years"
        actionLabel="New Academic Year"
        actionHref="/academic-years/new"
      />
      <DataTable
        columns={[
          { key: "name", header: "Name", render: (item) => <span className="font-medium">{String(item.name)}</span>, sortable: true },
          { key: "startDate", header: "Start Date", render: (item) => formatDate(item.startDate as string), sortable: true },
          { key: "endDate", header: "End Date", render: (item) => formatDate(item.endDate as string), sortable: true },
          { key: "isActive", header: "Status", render: (item) => item.isActive ? <Badge>Active</Badge> : <Badge variant="secondary">Inactive</Badge>, sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          startDate: item.startDate.toISOString(),
          endDate: item.endDate.toISOString(),
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/academic-years/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteAcademicYear(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search academic years..."
      />
    </div>
  );
}
