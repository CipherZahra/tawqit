"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface DeleteButtonProps {
  action: () => Promise<void>;
  label?: string;
}

export function DeleteButton({ action, label = "Delete" }: DeleteButtonProps) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm("Are you sure you want to delete this item?")) return;
    startTransition(async () => {
      await action();
    });
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      disabled={pending}
      onClick={handleClick}
      className="text-red-600 hover:text-red-700 hover:bg-red-50"
    >
      <Trash2 className="mr-1 h-3.5 w-3.5" />
      {pending ? "Deleting..." : label}
    </Button>
  );
}
