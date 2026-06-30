"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createLevel, updateLevel } from "@/lib/actions/level";
import type { Level } from "@/generated/prisma/client";

interface Props {
  item?: Level;
}

export function LevelForm({ item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateLevel(item.id, formData);
        } else {
          await createLevel(formData);
        }
        router.push("/levels");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper
      title={item ? "Edit Level" : "New Level"}
      description="Add or edit a school level"
      action={formAction}
      isPending={isPending}
    >
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Name" required>
        <Input name="name" defaultValue={item?.name ?? ""} placeholder="e.g. 1AM" required />
      </FormField>
      <FormField label="Order" required>
        <Input name="order" type="number" min={1} defaultValue={item?.order ?? 1} placeholder="e.g. 1" required />
      </FormField>
    </FormWrapper>
  );
}
