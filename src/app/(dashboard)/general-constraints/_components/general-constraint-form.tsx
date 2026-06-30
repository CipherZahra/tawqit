"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createGeneralConstraint, updateGeneralConstraint } from "@/lib/actions/general-constraint";
import type { GeneralSchoolConstraint } from "@/generated/prisma/client";

interface Props {
  item?: GeneralSchoolConstraint;
}

const types = ["MAX_LESSONS_PER_DAY", "MAX_LESSONS_PER_WEEK", "LUNCH_BREAK", "NO_CLASSES_ON_DAY", "SAME_SUBJECT_LIMIT"];

export function GeneralConstraintForm({ item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateGeneralConstraint(item.id, formData);
        } else {
          await createGeneralConstraint(formData);
        }
        router.push("/general-constraints");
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
      <FormField label="Type" required>
        <select name="type" defaultValue={item?.type ?? "MAX_LESSONS_PER_DAY"} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          {types.map((t) => <option key={t} value={t}>{t.replace(/_/g, " ")}</option>)}
        </select>
      </FormField>
      <FormField label="Value" required>
        <Input name="value" defaultValue={item?.value ?? ""} placeholder="e.g. 6 or FRIDAY,SATURDAY" required />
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
