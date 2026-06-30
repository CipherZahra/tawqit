"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createConstraint, updateConstraint } from "@/lib/actions/constraint";
import type { Constraint } from "@/generated/prisma/client";

interface Props {
  item?: Constraint;
}

const CONSTRAINT_TYPES = [
  "TEACHER_UNAVAILABLE",
  "MAX_LESSONS_PER_DAY",
  "MAX_CONSECUTIVE_LESSONS",
  "AVOID_GAPS",
  "MORNING_ONLY",
  "AFTERNOON_ONLY",
  "FIXED_LESSON",
  "PREFERRED_ROOM",
  "NO_LAST_PERIOD",
  "CONSECUTIVE_PERIODS",
] as const;

export function ConstraintForm({ item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateConstraint(item.id, formData);
        } else {
          await createConstraint(formData);
        }
        router.push("/constraints");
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
        <select name="type" defaultValue={item?.type ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select type...</option>
          {CONSTRAINT_TYPES.map((t) => <option key={t} value={t}>{t.replace(/_/g, " ")}</option>)}
        </select>
      </FormField>
      <FormField label="Priority">
        <select name="priority" defaultValue={item?.priority ?? "HARD"} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="HARD">Hard</option>
          <option value="SOFT">Soft</option>
        </select>
      </FormField>
      <FormField label="Payload (JSON)">
        <textarea
          name="payload"
          defaultValue={item ? JSON.stringify((item as unknown as { payload: Record<string, unknown> }).payload, null, 2) : "{}"}
          rows={6}
          className="flex w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm font-mono"
        />
      </FormField>
    </FormWrapper>
  );
}
