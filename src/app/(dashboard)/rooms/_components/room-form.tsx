"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createRoom, updateRoom } from "@/lib/actions/room";
import type { Room } from "@/generated/prisma/client";

interface Props {
  item?: Room;
}

export function RoomForm({ item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateRoom(item.id, formData);
        } else {
          await createRoom(formData);
        }
        router.push("/rooms");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper
      title={item ? "Edit Room" : "New Room"}
      action={formAction}
      isPending={isPending}
    >
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Name" required>
        <Input name="name" defaultValue={item?.name ?? ""} placeholder="e.g. Room 12" required />
      </FormField>
      <FormField label="Type">
        <select
          name="type"
          defaultValue={item?.type ?? "CLASSROOM"}
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          <option value="CLASSROOM">Classroom</option>
          <option value="SCIENCE_LAB">Science Lab</option>
          <option value="COMPUTER_LAB">Computer Lab</option>
          <option value="GYM">Gym</option>
          <option value="LIBRARY">Library</option>
          <option value="OTHER">Other</option>
        </select>
      </FormField>
      <FormField label="Capacity">
        <Input name="capacity" type="number" min={1} defaultValue={item?.capacity ?? 30} />
      </FormField>
    </FormWrapper>
  );
}
