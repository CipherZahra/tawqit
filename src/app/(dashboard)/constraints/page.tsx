import { getConstraints } from "@/lib/db/constraints";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteConstraint } from "@/lib/actions/constraint";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

const priorityColors: Record<string, "default" | "secondary" | "destructive"> = {
  HARD: "destructive",
  SOFT: "secondary",
};

export default async function ConstraintsPage() {
  const schoolId = getSchoolId();
  const items = await getConstraints(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Constraints"
        description="Manage scheduling constraints"
        actionLabel="New Constraint"
        actionHref="/constraints/new"
      />
      <DataTable
        columns={[
          { key: "type", header: "Type", render: (item) => <span className="font-medium">{String(item.type).replace(/_/g, " ")}</span>, sortable: true },
          { key: "priority", header: "Priority", render: (item) => <Badge variant={priorityColors[String(item.priority)] ?? "secondary"}>{String(item.priority)}</Badge>, sortable: true },
          { key: "payload", header: "Payload", render: (item) => {
            const c = item as unknown as { payload: Record<string, unknown> };
            const text = JSON.stringify(c.payload);
            return text.length > 60 ? text.slice(0, 60) + "..." : text;
          } },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/constraints/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteConstraint(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search constraints..."
      />
    </div>
  );
}
