import { getLevels } from "@/lib/db/levels";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteLevel } from "@/lib/actions/level";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function LevelsPage() {
  const schoolId = getSchoolId();
  const items = await getLevels(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Levels"
        description="School levels (1AM, 2AM, 3AM, 4AM)"
        actionLabel="New Level"
        actionHref="/levels/new"
      />
      <DataTable
        columns={[
          { key: "name", header: "Name", render: (item) => <span className="font-medium">{String(item.name)}</span>, sortable: true },
          { key: "order", header: "Order", render: (item) => String(item.order), sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/levels/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteLevel(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search levels..."
      />
    </div>
  );
}
