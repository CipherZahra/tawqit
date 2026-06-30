"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createSubject, updateSubject } from "@/lib/actions/subject";
import type { Subject } from "@/generated/prisma/client";

interface Props {
  item?: Subject;
}

export function SubjectForm({ item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateSubject(item.id, formData);
        } else {
          await createSubject(formData);
        }
        router.push("/subjects");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper
      title={item ? "Edit Subject" : "New Subject"}
      action={formAction}
      isPending={isPending}
    >
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Name" required>
        <Input name="name" defaultValue={item?.name ?? ""} placeholder="e.g. Mathematics" required />
      </FormField>
      <FormField label="Short Name" required>
        <Input name="shortName" defaultValue={item?.shortName ?? ""} placeholder="e.g. Math" required maxLength={10} />
      </FormField>
      <FormField label="Color">
        <Input name="color" type="color" defaultValue={item?.color ?? "#6366f1"} className="h-9 w-20 p-1" />
      </FormField>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="requiresSpecialRoom"
          value="true"
          defaultChecked={item?.requiresSpecialRoom ?? false}
          className="rounded border-zinc-300"
        />
        Requires a special room (lab, gym, etc.)
      </label>
    </FormWrapper>
  );
}
