import { getTimetables } from "@/lib/db/timetables";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteTimetable } from "@/lib/actions/timetable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil, Play, Eye } from "lucide-react";

export const dynamic = "force-dynamic";

const statusColors: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  DRAFT: "secondary",
  GENERATED: "default",
  PUBLISHED: "outline",
};

export default async function TimetablesPage() {
  const schoolId = getSchoolId();
  const items = await getTimetables(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Timetables"
        description="Manage generated timetables"
        actionLabel="New Timetable"
        actionHref="/timetables/new"
      />
      <DataTable
        columns={[
          { key: "academicYear", header: "Academic Year", render: (item) => {
            const t = item as unknown as { academicYear: { name: string } };
            return <span className="font-medium">{t.academicYear.name}</span>;
          }, sortable: true },
          { key: "version", header: "Version", render: (item) => `v${String(item.version)}`, sortable: true },
          { key: "status", header: "Status", render: (item) => <Badge variant={statusColors[String(item.status)] ?? "outline"}>{String(item.status)}</Badge>, sortable: true },
          { key: "entries", header: "Entries", render: (item) => {
            const t = item as unknown as { _count: { entries: number } };
            return String(t._count.entries);
          } },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/timetables/${item.id}`}>
                  <Eye className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/timetables/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteTimetable(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search timetables..."
      />
    </div>
  );
}
