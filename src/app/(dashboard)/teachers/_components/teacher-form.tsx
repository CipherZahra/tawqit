"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createTeacher, updateTeacher } from "@/lib/actions/teacher";
import type { Teacher } from "@/generated/prisma/client";

interface Props {
  item?: Teacher;
}

export function TeacherForm({ item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateTeacher(item.id, formData);
        } else {
          await createTeacher(formData);
        }
        router.push("/teachers");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper
      title={item ? "Edit Teacher" : "New Teacher"}
      action={formAction}
      isPending={isPending}
    >
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="First Name" required>
          <Input name="firstName" defaultValue={item?.firstName ?? ""} required />
        </FormField>
        <FormField label="Last Name" required>
          <Input name="lastName" defaultValue={item?.lastName ?? ""} required />
        </FormField>
      </div>
      <FormField label="Email" required>
        <Input name="email" type="email" defaultValue={item?.email ?? ""} required />
      </FormField>
      <FormField label="Phone">
        <Input name="phone" defaultValue={item?.phone ?? ""} placeholder="e.g. 0555 12 34 56" />
      </FormField>
      <FormField label="Employment Type">
        <select
          name="employmentType"
          defaultValue={item?.employmentType ?? "PERMANENT"}
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          <option value="PERMANENT">Permanent</option>
          <option value="TEMPORARY">Temporary</option>
          <option value="PART_TIME">Part Time</option>
        </select>
      </FormField>
      <FormField label="Speciality">
        <Input name="speciality" defaultValue={item?.speciality ?? ""} placeholder="e.g. Mathematics" />
      </FormField>
      <FormField label="Color">
        <Input name="color" type="color" defaultValue={item?.color ?? "#3b82f6"} className="h-9 w-20 p-1" />
      </FormField>
    </FormWrapper>
  );
}
