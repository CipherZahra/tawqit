"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createTimeSlot, updateTimeSlot } from "@/lib/actions/time-slot";
import type { TimeSlot } from "@/generated/prisma/client";

interface Props {
  item?: TimeSlot;
}

export function TimeSlotForm({ item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateTimeSlot(item.id, formData);
        } else {
          await createTimeSlot(formData);
        }
        router.push("/time-slots");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];

  return (
    <FormWrapper
      title={item ? "Edit Time Slot" : "New Time Slot"}
      action={formAction}
      isPending={isPending}
    >
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Day of Week" required>
        <select
          name="dayOfWeek"
          defaultValue={item?.dayOfWeek ?? "SUNDAY"}
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          {days.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Period Number" required>
        <Input name="periodNumber" type="number" min={1} max={10} defaultValue={item?.periodNumber ?? 1} required />
      </FormField>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Start Time" required>
          <Input name="startTime" type="time" defaultValue={item?.startTime ?? "08:00"} required />
        </FormField>
        <FormField label="End Time" required>
          <Input name="endTime" type="time" defaultValue={item?.endTime ?? "09:00"} required />
        </FormField>
      </div>
    </FormWrapper>
  );
}
