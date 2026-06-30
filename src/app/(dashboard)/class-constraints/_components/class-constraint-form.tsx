"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createClassConstraint, updateClassConstraint } from "@/lib/actions/class-constraint";
import type { Class, ClassConstraint } from "@/generated/prisma/client";

interface Props {
  classes: Class[];
  item?: ClassConstraint;
}

const types = ["MAX_LESSONS_PER_DAY", "MORNING_ONLY", "AFTERNOON_ONLY", "FIXED_SUBJECT", "NO_LAST_PERIOD"];

export function ClassConstraintForm({ classes, item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateClassConstraint(item.id, formData);
        } else {
          await createClassConstraint(formData);
        }
        router.push("/class-constraints");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper title={item ? "Edit Constraint" : "New Constraint"} action={formAction} isPending={isPending}>
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Class" required>
        <select name="classId" defaultValue={item?.classId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select class...</option>
          {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </FormField>
      <FormField label="Type" required>
        <select name="type" defaultValue={item?.type ?? "MAX_LESSONS_PER_DAY"} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          {types.map((t) => <option key={t} value={t}>{t.replace(/_/g, " ")}</option>)}
        </select>
      </FormField>
      <FormField label="Value" required>
        <Input name="value" defaultValue={item?.value ?? ""} placeholder="e.g. 6 or subject_id" required />
      </FormField>
      <FormField label="Priority">
        <select name="priority" defaultValue={item?.priority ?? "HARD"} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="HARD">Hard</option>
          <option value="SOFT">Soft</option>
        </select>
      </FormField>
    </FormWrapper>
  );
}
