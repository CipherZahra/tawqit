"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createClass, updateClass } from "@/lib/actions/class";
import type { Class, Level } from "@/generated/prisma/client";

interface Props {
  item?: Class & { level?: Level };
  levels?: Level[];
}

export function ClassForm({ item, levels = [] }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateClass(item.id, formData);
        } else {
          await createClass(formData);
        }
        router.push("/classes");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper
      title={item ? "Edit Class" : "New Class"}
      description={item ? "Update class details" : "Add a new class"}
      action={formAction}
      isPending={isPending}
    >
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Name" required>
        <Input name="name" defaultValue={item?.name ?? ""} placeholder="e.g. 1AM1" required />
      </FormField>
      <FormField label="Level" required>
        <select
          name="levelId"
          defaultValue={item?.levelId ?? ""}
          required
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          <option value="">Select level...</option>
          {levels.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Student Count">
        <Input name="studentCount" type="number" min={0} defaultValue={item?.studentCount ?? 0} />
      </FormField>
      <FormField label="Shift">
        <select
          name="shift"
          defaultValue={item?.shift ?? "FULL_DAY"}
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          <option value="FULL_DAY">Full Day</option>
          <option value="MORNING">Morning</option>
          <option value="AFTERNOON">Afternoon</option>
        </select>
      </FormField>
    </FormWrapper>
  );
}
