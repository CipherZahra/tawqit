import { getGeneralConstraints } from "@/lib/db/general-constraints";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteGeneralConstraint } from "@/lib/actions/general-constraint";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function GeneralConstraintsPage() {
  const schoolId = getSchoolId();
  const items = await getGeneralConstraints(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="General School Constraints"
        description="School-wide scheduling rules"
        actionLabel="New Constraint"
        actionHref="/general-constraints/new"
      />
      <DataTable
        columns={[
          { key: "type", header: "Type", render: (item) => <Badge>{String(item.type).replace(/_/g, " ")}</Badge>, sortable: true },
          { key: "value", header: "Value", render: (item) => String(item.value), sortable: true },
          { key: "priority", header: "Priority", render: (item) => <Badge variant={String(item.priority) === "HARD" ? "default" : "secondary"}>{String(item.priority)}</Badge>, sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/general-constraints/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteGeneralConstraint(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search constraints..."
      />
    </div>
  );
}
