"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createAcademicYear, updateAcademicYear } from "@/lib/actions/academic-year";
import type { AcademicYear } from "@/generated/prisma/client";

interface Props {
  item?: AcademicYear;
}

export function AcademicYearForm({ item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateAcademicYear(item.id, formData);
        } else {
          await createAcademicYear(formData);
        }
        router.push("/academic-years");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper
      title={item ? "Edit Academic Year" : "New Academic Year"}
      description="Define the school year period"
      action={formAction}
      isPending={isPending}
    >
      {state?.error && (
        <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>
      )}
      <FormField label="Name" required error="">
        <Input
          name="name"
          defaultValue={item?.name ?? ""}
          placeholder="e.g. 2025-2026"
          required
        />
      </FormField>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Start Date" required error="">
          <Input
            name="startDate"
            type="date"
            defaultValue={item?.startDate ? new Date(item.startDate).toISOString().split("T")[0] : ""}
            required
          />
        </FormField>
        <FormField label="End Date" required error="">
          <Input
            name="endDate"
            type="date"
            defaultValue={item?.endDate ? new Date(item.endDate).toISOString().split("T")[0] : ""}
            required
          />
        </FormField>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="isActive"
          value="true"
          defaultChecked={item?.isActive ?? false}
          className="rounded border-zinc-300"
        />
        Set as active year
      </label>
    </FormWrapper>
  );
}
