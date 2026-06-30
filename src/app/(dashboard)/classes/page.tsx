import { getClasses } from "@/lib/db/classes";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteClass } from "@/lib/actions/class";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

const shiftColors: Record<string, "default" | "secondary" | "outline"> = {
  MORNING: "default",
  AFTERNOON: "secondary",
  FULL_DAY: "outline",
};

export default async function ClassesPage() {
  const schoolId = getSchoolId();
  const items = await getClasses(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Classes"
        description="Manage class groups"
        actionLabel="New Class"
        actionHref="/classes/new"
      />
      <DataTable
        columns={[
          { key: "name", header: "Name", render: (item) => <span className="font-medium">{String(item.name)}</span>, sortable: true },
          { key: "level", header: "Level", render: (item) => (item as { level: { name: string } }).level.name, sortable: true },
          { key: "studentCount", header: "Students", render: (item) => String(item.studentCount), sortable: true },
          { key: "shift", header: "Shift", render: (item) => <Badge variant={shiftColors[String(item.shift)] ?? "outline"}>{String(item.shift)}</Badge>, sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/classes/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteClass(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search classes..."
      />
    </div>
  );
}
