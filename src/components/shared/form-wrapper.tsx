"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface FormWrapperProps {
  title: string;
  description?: string;
  children: ReactNode;
  action: (formData: FormData) => void;
  isPending?: boolean;
  submitLabel?: string;
}

export function FormWrapper({
  title,
  description,
  children,
  action,
  isPending = false,
  submitLabel = "Save",
}: FormWrapperProps) {
  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-6">
          {children}
          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="mr-1 h-4 w-4 animate-spin" />}
              {isPending ? "Saving..." : submitLabel}
            </Button>
            <Button type="button" variant="outline" onClick={() => window.history.back()}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
